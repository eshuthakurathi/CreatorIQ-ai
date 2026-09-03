"""
users.py - User endpoints.
Delegates to user_controller. Placeholder for future authentication and user management.
"""

from fastapi import APIRouter
from app.controllers.user_controller import check_users_health

router = APIRouter()

@router.get("/users/health")
async def users_health():
  return await check_users_health()