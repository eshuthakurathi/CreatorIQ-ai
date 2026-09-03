"""
video.py - Pydantic schemas for video ingestion request/response validation.
"""

from pydantic import BaseModel


class VideoRequest(BaseModel):
  url: str