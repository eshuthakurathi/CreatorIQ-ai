"""
videos.py - Video endpoints.
Receives video URL from frontend and delegates to video_controller.
"""

from fastapi import APIRouter
from app.schemas.video import VideoRequest
from app.controllers.video_controller import process_video_request
from app.utils.response import success_response

router = APIRouter()

@router.post("/videos/ingest")
async def ingest_video(request: VideoRequest):
  result = await process_video_request(request)
  return success_response(result, "Video ingested successfully")