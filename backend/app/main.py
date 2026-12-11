
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.core.config import settings
from app.core.exception_handlers import register_exception_handlers
from app.db.base import Base
from app.db.session import engine

from app.models.user import User
from app.models.video import Video
from app.models.chat import ChatMessage

from app.api.v1 import chat, videos, users

Base.metadata.create_all(bind=engine)

app = FastAPI(
    title=settings.APP_NAME,
    debug=settings.DEBUG
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        origin.strip()
        for origin in settings.CORS_ORIGINS.split(",")
        if origin.strip()
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

register_exception_handlers(app)

app.include_router(chat.router, prefix="/api/v1", tags=["Chat"])
app.include_router(videos.router, prefix="/api/v1", tags=["Videos"])
app.include_router(users.router, prefix="/api/v1", tags=["Users"])


@app.get("/")
def root():
    return {"message": f"{settings.APP_NAME} is running!"}
