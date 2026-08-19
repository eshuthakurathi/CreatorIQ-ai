"""
chat.py - Chat endpoints.
Receives chat requests from frontend and delegates to chat_service.
"""

from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from app.schemas.chat import ChatRequest
from app.services.chat_service import handle_chat
from app.db.session import get_db
from app.utils.response import success_response

router = APIRouter()

@router.post("/chat")
async def chat(request: ChatRequest, db: Session = Depends(get_db)):
  result = await handle_chat(
    video_id=request.video_id,
    user_id=request.user_id,
    message=request.message,
    db=db
  )
  return success_response(result)