"""
chat_service.py - Business logic for chat.
Handles pre and post AI logic: limit checks, saving history, formatting.
"""

from sqlalchemy.orm import Session
from app.models.chat import ChatHistory
from app.services.ai_service import get_ai_response
from app.utils.response import error_response

async def handle_chat(video_id: str, user_id: int, message: str, db: Session):
  # PRE-AI: Check user message limit
  message_count = db.query(ChatHistory).filter(
    ChatHistory.user_id == user_id
  ).count()

  if message_count >= 50:
    return error_response("Message limit reached. Upgrade to premium.", 403)

  # Call AI module
  ai_response = await get_ai_response(video_id, message)

  # POST-AI: Save user message
  user_msg = ChatHistory(
    user_id=user_id,
    video_id=video_id,
    role="user",
    message=message
  )
  db.add(user_msg)

  # POST-AI: Save AI response
  ai_msg = ChatHistory(
    user_id=user_id,
    video_id=video_id,
    role="assistant",
    message=ai_response
  )
  db.add(ai_msg)
  db.commit()

  return {"role": "assistant", "message": ai_response}