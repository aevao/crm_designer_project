from uuid import UUID

from fastapi import APIRouter, HTTPException, status

from app.converters import user_public
from app.deps import CurrentUser, DbSession
from app.models.user import User
from app.schemas.common import UserPublic

router = APIRouter(prefix="/users", tags=["users"])


@router.get("/{user_id}", response_model=UserPublic)
async def get_user_profile(
    db: DbSession,
    _: CurrentUser,
    user_id: UUID,
) -> UserPublic:
    target = await db.get(User, user_id)
    if target is None:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="User not found")
    return user_public(target)
