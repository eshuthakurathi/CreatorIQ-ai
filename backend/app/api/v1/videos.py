
from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from app.db.session import get_db
from app.core.dependencies import get_current_user
from app.models.user import User
from app.schemas.video import VideoRequest
from app.controllers.video_controller import (
    process_video_request,
    get_videos_request,
    get_video_details_request,
    delete_video_request
)
from app.utils.response import success_response

router = APIRouter()


@router.post("/videos/ingest")
async def ingest_video(
    request: VideoRequest,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    result = await process_video_request(
        request=request,
        user_id=current_user.id,
        db=db
    )

    return success_response(
        result,
        "Video processed successfully"
    )


@router.get("/videos")
def get_videos(
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    result = get_videos_request(
        user_id=current_user.id,
        db=db
    )

    return success_response(
        result,
        "Videos retrieved successfully"
    )


@router.get("/videos/{video_id}")
def get_video(
    video_id: str,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    result = get_video_details_request(
        video_id=video_id,
        user_id=current_user.id,
        db=db
    )

    return success_response(
        result,
        "Video details retrieved successfully"
    )


@router.delete("/videos/{video_id}")
def delete_video(
    video_id: str,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    result = delete_video_request(
        video_id=video_id,
        user_id=current_user.id,
        db=db
    )

    return success_response(
        result,
        "Video deleted successfully"
    )
