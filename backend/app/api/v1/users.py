
from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from app.db.session import get_db
from app.schemas.user import UserRegister, UserLogin, TokenResponse
from app.controllers.user_controller import register_user, login_user

router = APIRouter()


@router.post("/users/register", response_model=TokenResponse)
async def register(request: UserRegister, db: Session = Depends(get_db)):
    return register_user(request, db)


@router.post("/users/login", response_model=TokenResponse)
async def login(request: UserLogin, db: Session = Depends(get_db)):
    return login_user(request, db)


@router.get("/users/health")
async def users_health():
    return {"status": "users router working"}
