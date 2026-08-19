"""
chat.py - Pydantic schemas for chat request and response validation.
"""

from pydantic import BaseModel
from datetime import datetime

class ChatRequest(BaseModel):
  video_id: str
  user_id: int
  message: str

class ChatResponse(BaseModel):
  video_id: str
  user_id: int
  role: str
  message: str
  created_at: datetime

  class Config:
    from_attributes = True