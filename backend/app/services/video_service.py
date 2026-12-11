
from fastapi import HTTPException
from sqlalchemy.orm import Session

from app.models.video import Video
from app.models.chat import ChatMessage
from app.services.transcript_service import (
    extract_video_transcript,
    TranscriptExtractionError
)
from app.services.chunking_service import chunk_transcript
from app.services.vector_store import (
    store_video_chunks,
    delete_video_chunks
)
from app.services.insights_service import generate_video_insights


async def process_video(url: str, user_id: int, db: Session) -> dict:
    try:
        result = await extract_video_transcript(url)

        metadata = result["metadata"]
        youtube_video_id = metadata["video_id"]
        transcript = result["transcript"]
        segments = result["segments"]

        if not transcript.strip():
            raise HTTPException(
                status_code=422,
                detail="No transcript could be extracted from this video."
            )

        chunks = chunk_transcript(segments)

        if not chunks:
            raise HTTPException(
                status_code=422,
                detail="Transcript could not be divided into chunks."
            )

        existing_video = db.query(Video).filter(
            Video.user_id == user_id,
            Video.youtube_video_id == youtube_video_id
        ).first()

        video = existing_video or Video(
            user_id=user_id,
            youtube_video_id=youtube_video_id,
            url=url
        )

        video.title = metadata.get("title") or "Untitled Video"
        video.channel = metadata.get("channel")
        video.duration = metadata.get("duration")
        video.thumbnail = metadata.get("thumbnail")
        video.transcript = transcript
        video.status = "processing"

        if not existing_video:
            db.add(video)

        db.flush()

        store_video_chunks(youtube_video_id, chunks)

        insights = generate_video_insights(transcript[:30000])

        video.insights = insights
        video.status = "completed"

        db.commit()
        db.refresh(video)

        return {
            "id": video.id,
            "video_id": youtube_video_id,
            "title": video.title,
            "channel": video.channel,
            "duration": video.duration,
            "thumbnail": video.thumbnail,
            "language": result.get("language"),
            "caption_source": result.get("caption_source"),
            "transcript": transcript,
            "chunk_count": len(chunks),
            "insights": insights,
            "status": video.status
        }

    except TranscriptExtractionError as error:
        db.rollback()
        raise HTTPException(status_code=422, detail=str(error))

    except HTTPException:
        db.rollback()
        raise

    except Exception as error:
        db.rollback()
        raise HTTPException(
            status_code=500,
            detail=f"Video processing failed: {str(error)}"
        )


def get_user_videos(user_id: int, db: Session) -> list[dict]:
    videos = (
        db.query(Video)
        .filter(Video.user_id == user_id)
        .order_by(Video.created_at.desc())
        .all()
    )

    return [
        {
            "id": video.id,
            "video_id": video.youtube_video_id,
            "url": video.url,
            "title": video.title,
            "channel": video.channel,
            "duration": video.duration,
            "thumbnail": video.thumbnail,
            "insights": video.insights,
            "status": video.status,
            "created_at": video.created_at
        }
        for video in videos
    ]


def get_video_details(
    video_id: str,
    user_id: int,
    db: Session
) -> dict:
    video = db.query(Video).filter(
        Video.youtube_video_id == video_id,
        Video.user_id == user_id
    ).first()

    if not video:
        raise HTTPException(
            status_code=404,
            detail="Video not found or access denied."
        )

    return {
        "id": video.id,
        "video_id": video.youtube_video_id,
        "url": video.url,
        "title": video.title,
        "channel": video.channel,
        "duration": video.duration,
        "thumbnail": video.thumbnail,
        "transcript": video.transcript,
        "insights": video.insights,
        "status": video.status,
        "created_at": video.created_at
    }


def delete_user_video(
    video_id: str,
    user_id: int,
    db: Session
) -> dict:
    video = db.query(Video).filter(
        Video.youtube_video_id == video_id,
        Video.user_id == user_id
    ).first()

    if not video:
        raise HTTPException(
            status_code=404,
            detail="Video not found or access denied."
        )

    try:
        delete_video_chunks(video_id)

        db.query(ChatMessage).filter(
            ChatMessage.video_id == video_id,
            ChatMessage.user_id == user_id
        ).delete(synchronize_session=False)

        db.delete(video)
        db.commit()

        return {
            "video_id": video_id,
            "message": "Video and associated chat history deleted successfully."
        }

    except Exception:
        db.rollback()
        raise HTTPException(
            status_code=500,
            detail="Failed to delete video."
        )
