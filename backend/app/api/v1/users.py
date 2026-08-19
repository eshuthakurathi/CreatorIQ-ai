"""
users.py - User endpoints.
Placeholder for future authentication and user management.
"""

from fastapi import APIRouter

router = APIRouter()

@router.get("/users/health")
def users_health():
  return {"status": "users router working"}