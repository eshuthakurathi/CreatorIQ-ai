
from sqlalchemy import Column, Integer, String, Text, DateTime, ForeignKey, JSON, UniqueConstraint
from sqlalchemy.sql import func

from app.db.base import Base


class Video(Base):
    __tablename__ = "videos"

    __table_args__ = (
        UniqueConstraint("user_id", "youtube_video_id"),
    )

    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id"), nullable=False)
    youtube_video_id = Column(String, nullable=False, index=True)
    url = Column(Text, nullable=False)
    title = Column(String, nullable=False)
    channel = Column(String, nullable=True)
    duration = Column(Integer, nullable=True)
    thumbnail = Column(Text, nullable=True)
    transcript = Column(Text, nullable=True)
    insights = Column(JSON, nullable=True)
    status = Column(String, default="processing", nullable=False)
    created_at = Column(DateTime(timezone=True), server_default=func.now())
