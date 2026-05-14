from fastapi import APIRouter, HTTPException, status
from sqlalchemy import select

from app.converters import user_public
from app.deps import CurrentUser, DbSession
from app.models.user import User, UserRole
from app.schemas.common import AuthResponse, LoginBody, RegisterBody, UserPublic
from app.security import create_access_token, hash_password, verify_password

router = APIRouter(prefix="/auth", tags=["auth"])


@router.post("/register", response_model=AuthResponse)
async def register(db: DbSession, body: RegisterBody) -> AuthResponse:
    email = body.email.strip().lower()
    existing = await db.scalar(select(User).where(User.email == email))
    if existing:
        raise HTTPException(
            status_code=status.HTTP_409_CONFLICT,
            detail="User with this email already exists",
        )
    role = UserRole.CLIENT if body.role == "client" else UserRole.MASTER
    user = User(
        email=email,
        hashed_password=hash_password(body.password),
        name=body.name.strip(),
        role=role,
        avatar_url=body.avatar_url,
    )
    db.add(user)
    await db.flush()
    await db.refresh(user)
    token = create_access_token(str(user.id))
    return AuthResponse(user=user_public(user), access_token=token)


@router.post("/login", response_model=AuthResponse)
async def login(db: DbSession, body: LoginBody) -> AuthResponse:
    email = body.email.strip().lower()
    user = await db.scalar(select(User).where(User.email == email))
    if user is None or not verify_password(body.password, user.hashed_password):
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Incorrect email or password",
        )
    token = create_access_token(str(user.id))
    return AuthResponse(user=user_public(user), access_token=token)


@router.get("/me", response_model=UserPublic)
async def me(user: CurrentUser, db: DbSession) -> UserPublic:
    await db.refresh(user)
    return user_public(user)
