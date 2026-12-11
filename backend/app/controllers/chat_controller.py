
from sqlalchemy.orm import Session

from app.schemas.chat import ChatRequest
from app.services.chat_service import handle_chat, get_chat_history


async def process_chat_request(
    request: ChatRequest,
    user_id: int,
    db: Session
):
    return await handle_chat(
        video_id=request.video_id,
        user_id=user_id,
        message=request.message,
        db=db
    )


def get_chat_history_request(
    video_id: str,
    user_id: int,
    db: Session
):
    return get_chat_history(
        video_id=video_id,
        user_id=user_id,
        db=db
    )
