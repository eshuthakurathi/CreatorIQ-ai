"""
chat.py - Chat endpoints.
Receives chat requests from frontend and delegates to chat_controller.
"""

from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from app.schemas.chat import ChatRequest
from app.controllers.chat_controller import process_chat_request
from app.db.session import get_db
from app.utils.response import success_response

router = APIRouter()

@router.post("/chat")
async def chat(request: ChatRequest, db: Session = Depends(get_db)):
  result = await process_chat_request(request, db)
  return success_response(result)