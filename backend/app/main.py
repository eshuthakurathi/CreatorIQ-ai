"""
main.py - FastAPI app entry point.
Registers all routers and starts the application.
"""

from fastapi import FastAPI
from app.core.config import settings
from app.api.v1 import chat, videos, users
from app.db.base import Base
from app.db.session import engine
from app.core.exception_handlers import register_exception_handlers

# Import models so SQLAlchemy knows about all tables before creating them
from app.models import user, chat as chat_model

# Create all tables
Base.metadata.create_all(bind=engine)

app = FastAPI(title=settings.APP_NAME, debug=settings.DEBUG)
register_exception_handlers(app)

# Register routers
app.include_router(chat.router, prefix="/api/v1", tags=["Chat"])
app.include_router(videos.router, prefix="/api/v1", tags=["Videos"])
app.include_router(users.router, prefix="/api/v1", tags=["Users"])

@app.get("/")
def root():
  return {"message": f"{settings.APP_NAME} is running!"}