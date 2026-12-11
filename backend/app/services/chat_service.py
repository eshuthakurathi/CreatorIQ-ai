
import os

from dotenv import load_dotenv
from pathlib import Path
from groq import Groq
from sqlalchemy.orm import Session
from fastapi import HTTPException
from app.models.chat import ChatMessage
from app.models.video import Video
from app.services.rag_service import retrieve_context, build_rag_prompt

load_dotenv(Path(__file__).resolve().parents[2] / ".env")


async def handle_chat(video_id: str, user_id: int, message: str, db: Session):
    video = db.query(Video).filter(
        Video.youtube_video_id == video_id,
        Video.user_id == user_id
    ).first()

    if not video:
        raise HTTPException(status_code=404, detail="Video not found or access denied.")

    retrieval = retrieve_context(video_id, message)

    if not retrieval["found"]:
        context = ""
    else:
        context = retrieval["context"]

    prompt = build_rag_prompt(message, context)

    client = Groq(api_key=os.getenv("GROQ_API_KEY"))

    response = client.chat.completions.create(
        model=os.getenv("GROQ_MODEL", "openai/gpt-oss-20b"),
        messages=[
            {
                "role": "user",
                "content": prompt
            }
        ],
        temperature=0.3
    )

    answer = response.choices[0].message.content

    user_message = ChatMessage(
        user_id=user_id,
        video_id=video_id,
        role="user",
        message=message
    )

    assistant_message = ChatMessage(
        user_id=user_id,
        video_id=video_id,
        role="assistant",
        message=answer
    )

    db.add_all([user_message, assistant_message])
    db.commit()
    db.refresh(assistant_message)

    return {
        "id": assistant_message.id,
        "video_id": video_id,
        "role": "assistant",
        "message": answer,
        "sources": retrieval["sources"]
    }

def get_chat_history(
    video_id: str,
    user_id: int,
    db: Session
) -> list[dict]:
    video = db.query(Video).filter(
        Video.youtube_video_id == video_id,
        Video.user_id == user_id
    ).first()

    if not video:
        raise HTTPException(
            status_code=404,
            detail="Video not found or access denied."
        )

    messages = (
        db.query(ChatMessage)
        .filter(
            ChatMessage.video_id == video_id,
            ChatMessage.user_id == user_id
        )
        .order_by(ChatMessage.created_at.asc(), ChatMessage.id.asc())
        .all()
    )

    return [
        {
            "id": message.id,
            "video_id": message.video_id,
            "role": message.role,
            "message": message.message,
            "created_at": message.created_at
        }
        for message in messages
    ]