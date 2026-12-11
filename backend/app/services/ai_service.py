"""
ai_service.py - Communicates with the AI/RAG module.
Backend simply calls the AI service and returns the result.
"""

import httpx
from app.core.config import settings

async def get_ai_response(video_id: str, message: str) -> str:
  async with httpx.AsyncClient() as client:
    response = await client.post(
      f"{settings.AI_SERVICE_URL}/analyze",
      json={
        "video_id": video_id,
        "message": message
      },
      timeout=30.0
    )

    response.raise_for_status()
    data = response.json()
    return data["response"]