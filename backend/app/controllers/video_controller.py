"""
video_controller.py - Orchestrates video ingestion requests.
"""

from app.schemas.video import VideoRequest
from app.services.video_service import process_video


async def process_video_request(request: VideoRequest):
  """
  Receives the validated VideoRequest from the route and
  delegates ingestion to the service layer.
  """
  result = await process_video(request.url)
  return result