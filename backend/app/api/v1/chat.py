
from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from app.db.session import get_db
from app.core.dependencies import get_current_user
from app.models.user import User
from app.schemas.chat import ChatRequest
from app.controllers.chat_controller import (
    process_chat_request,
    get_chat_history_request
)
from app.utils.response import success_response

router = APIRouter()


@router.post("/chat")
async def chat(
    request: ChatRequest,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    result = await process_chat_request(
        request,
        current_user.id,
        db
    )

    return success_response(result)


@router.get("/chat/history/{video_id}")
def get_video_chat_history(
    video_id: str,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    result = get_chat_history_request(
        video_id=video_id,
        user_id=current_user.id,
        db=db
    )

    return success_response(
        result,
        "Chat history retrieved successfully"
    )
