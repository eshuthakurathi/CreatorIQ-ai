
from datetime import datetime
from typing import Any

from pydantic import BaseModel, ConfigDict


class VideoRequest(BaseModel):
    url: str


class VideoResponse(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    id: int
    user_id: int
    youtube_video_id: str
    url: str
    title: str
    channel: str | None = None
    duration: int | None = None
    thumbnail: str | None = None
    insights: dict[str, Any] | None = None
    status: str
    created_at: datetime | None = None
