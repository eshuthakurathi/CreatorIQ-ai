"""
videos.py - Video endpoints.
Receives video URL from frontend and sends to AI module for processing.
"""

from fastapi import APIRouter
from pydantic import BaseModel
from app.services.video_service import process_video
from app.utils.response import success_response

router = APIRouter()

class VideoRequest(BaseModel):
  url: str

@router.post("/videos/ingest")
async def ingest_video(request: VideoRequest):
  result = await process_video(request.url)
  return success_response(result, "Video ingested successfully")