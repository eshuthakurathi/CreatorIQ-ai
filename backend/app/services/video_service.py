"""
video_service.py - Business logic for video operations.
Handles sending video URL to AI module for processing.
"""

import httpx
from app.core.config import settings

async def process_video(url: str) -> dict:
  # Send video URL to AI module for ingestion
  async with httpx.AsyncClient() as client:
    response = await client.post(
      f"{settings.AI_SERVICE_URL}/ingest",
      json={"url": url},
      timeout=60.0
    )

    response.raise_for_status()
    data = response.json()
    return data