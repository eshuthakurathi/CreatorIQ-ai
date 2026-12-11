
from sqlalchemy.orm import Session

from app.schemas.video import VideoRequest
from app.services.video_service import (
    process_video,
    get_user_videos,
    get_video_details,
    delete_user_video
)


async def process_video_request(
    request: VideoRequest,
    user_id: int,
    db: Session
):
    return await process_video(
        url=request.url,
        user_id=user_id,
        db=db
    )


def get_videos_request(user_id: int, db: Session):
    return get_user_videos(user_id, db)


def get_video_details_request(
    video_id: str,
    user_id: int,
    db: Session
):
    return get_video_details(video_id, user_id, db)


def delete_video_request(
    video_id: str,
    user_id: int,
    db: Session
):
    return delete_user_video(
        video_id=video_id,
        user_id=user_id,
        db=db
    )
