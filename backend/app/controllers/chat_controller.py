"""
chat_controller.py - Orchestrates chat requests.
Sits between the route (HTTP layer) and the service (business logic).
The route stays thin; this decides what to call and how.
"""

from sqlalchemy.orm import Session
from app.schemas.chat import ChatRequest
from app.services.chat_service import handle_chat


async def process_chat_request(request: ChatRequest, db: Session):
  """
  Receives the already-validated ChatRequest from the route,
  delegates to the service layer, and returns the result.
  """
  result = await handle_chat(
    video_id=request.video_id,
    user_id=request.user_id,
    message=request.message,
    db=db
  )
  return result