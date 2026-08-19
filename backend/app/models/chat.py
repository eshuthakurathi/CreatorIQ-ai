"""
chat.py - Chat history model
Stores all conversations between users and the AI.
"""

from sqlalchemy import Column, Integer, String, Text, DateTime, ForeignKey
from sqlalchemy.sql import func
from app.db.base import Base

class ChatHistory(Base):
  __tablename__ = "chat_history"

  id = Column(Integer, primary_key=True, index=True)
  user_id = Column(Integer, ForeignKey("users.id"), nullable=False)
  video_id = Column(String, nullable=False)  # YouTube video ID
  role = Column(String, nullable=False)      # "user" or "assistant"
  message = Column(Text, nullable=False)
  created_at = Column(DateTime(timezone=True), server_default=func.now())