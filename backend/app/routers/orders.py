from datetime import datetime, timezone
from decimal import Decimal
from typing import Optional
from uuid import UUID

from fastapi import APIRouter, HTTPException, status
from sqlalchemy import select
from sqlalchemy.orm import selectinload

from app.converters import message_public, order_public
from app.deps import CurrentUser, DbSession
from app.models.message import Message as MessageORM
from app.models.order import Order, OrderResponse, OrderStatus, ServiceType
from app.models.user import UserRole
from app.schemas.common import MessageCreateBody, MessagePublic, OrderCreateBody, OrderPublic, RespondBody

router = APIRouter(prefix="/orders", tags=["orders"])


async def _load_order(db: DbSession, order_id: UUID) -> Optional[Order]:
    stmt = (
        select(Order)
        .where(Order.id == order_id)
        .options(selectinload(Order.responses))
    )
    return await db.scalar(stmt)


def _ensure_order_access(order: Order, user) -> None:
    if user.role == UserRole.CLIENT and order.client_id != user.id:
        raise HTTPException(status_code=status.HTTP_403_FORBIDDEN, detail="Forbidden")


def _can_chat(order: Order, user) -> bool:
    if order.assigned_master_id is None:
        return False
    if user.id == order.client_id:
        return True
    if user.id == order.assigned_master_id:
        return True
    return False


@router.get("", response_model=list[OrderPublic])
async def list_orders(db: DbSession, user: CurrentUser) -> list[OrderPublic]:
    stmt = select(Order).options(selectinload(Order.responses)).order_by(Order.updated_at.desc())
    if user.role == UserRole.CLIENT:
        stmt = stmt.where(Order.client_id == user.id)
    rows = await db.scalars(stmt)
    return [order_public(o) for o in rows.all()]


@router.post("", response_model=OrderPublic, status_code=status.HTTP_201_CREATED)
async def create_order(
    db: DbSession,
    user: CurrentUser,
    body: OrderCreateBody,
) -> OrderPublic:
    if user.role != UserRole.CLIENT:
        raise HTTPException(status_code=status.HTTP_403_FORBIDDEN, detail="Only clients create orders")
    try:
        st = ServiceType(body.service_type)
    except ValueError:
        raise HTTPException(status_code=400, detail="Invalid service type") from None
    now = datetime.now(timezone.utc)
    order = Order(
        client_id=user.id,
        service_type=st,
        title=body.title.strip(),
        description=body.description.strip(),
        budget=Decimal(str(body.budget)),
        status=OrderStatus.OPEN,
        created_at=now,
        updated_at=now,
    )
    db.add(order)
    await db.flush()
    full = await _load_order(db, order.id)
    if full is None:
        raise HTTPException(status_code=500, detail="Failed to load order")
    return order_public(full)


@router.get("/{order_id}", response_model=OrderPublic)
async def get_order(db: DbSession, user: CurrentUser, order_id: UUID) -> OrderPublic:
    order = await _load_order(db, order_id)
    if order is None:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Order not found")
    _ensure_order_access(order, user)
    return order_public(order)


@router.post("/{order_id}/respond", response_model=OrderPublic)
async def respond(
    db: DbSession,
    user: CurrentUser,
    order_id: UUID,
    body: RespondBody,
) -> OrderPublic:
    if user.role != UserRole.MASTER:
        raise HTTPException(status_code=status.HTTP_403_FORBIDDEN, detail="Only masters can respond")
    order = await _load_order(db, order_id)
    if order is None:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Order not found")
    if order.status != OrderStatus.OPEN:
        raise HTTPException(status_code=400, detail="Order is not open for responses")
    resp = OrderResponse(
        order_id=order.id,
        master_id=user.id,
        message=body.message.strip(),
    )
    db.add(resp)
    order.updated_at = datetime.now(timezone.utc)
    await db.flush()
    full = await _load_order(db, order.id)
    if full is None:
        raise HTTPException(status_code=500, detail="Failed to load order")
    return order_public(full)


@router.post("/{order_id}/take", response_model=OrderPublic)
async def take_order(db: DbSession, user: CurrentUser, order_id: UUID) -> OrderPublic:
    if user.role != UserRole.MASTER:
        raise HTTPException(status_code=status.HTTP_403_FORBIDDEN, detail="Only masters can take orders")
    order = await _load_order(db, order_id)
    if order is None:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Order not found")
    if order.status != OrderStatus.OPEN or order.assigned_master_id is not None:
        raise HTTPException(status_code=400, detail="Order cannot be taken")
    order.assigned_master_id = user.id
    order.status = OrderStatus.IN_PROGRESS
    order.updated_at = datetime.now(timezone.utc)
    await db.flush()
    full = await _load_order(db, order.id)
    if full is None:
        raise HTTPException(status_code=500, detail="Failed to load order")
    return order_public(full)


@router.post("/{order_id}/complete", response_model=OrderPublic)
async def complete_order(db: DbSession, user: CurrentUser, order_id: UUID) -> OrderPublic:
    if user.role != UserRole.MASTER:
        raise HTTPException(status_code=status.HTTP_403_FORBIDDEN, detail="Only masters can complete")
    order = await _load_order(db, order_id)
    if order is None:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Order not found")
    if order.assigned_master_id != user.id:
        raise HTTPException(status_code=403, detail="Not assigned to this order")
    if order.status != OrderStatus.IN_PROGRESS:
        raise HTTPException(status_code=400, detail="Order is not in progress")
    order.status = OrderStatus.COMPLETED
    order.updated_at = datetime.now(timezone.utc)
    await db.flush()
    full = await _load_order(db, order.id)
    if full is None:
        raise HTTPException(status_code=500, detail="Failed to load order")
    return order_public(full)


@router.get("/{order_id}/messages", response_model=list[MessagePublic])
async def list_messages(db: DbSession, user: CurrentUser, order_id: UUID) -> list[MessagePublic]:
    order = await _load_order(db, order_id)
    if order is None:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Order not found")
    _ensure_order_access(order, user)
    if not _can_chat(order, user):
        raise HTTPException(status_code=403, detail="Chat is not available for this order")
    stmt = (
        select(MessageORM)
        .where(MessageORM.order_id == order_id)
        .order_by(MessageORM.created_at.asc())
    )
    rows = await db.scalars(stmt)
    return [message_public(m) for m in rows.all()]


@router.post("/{order_id}/messages", response_model=MessagePublic, status_code=status.HTTP_201_CREATED)
async def create_message(
    db: DbSession,
    user: CurrentUser,
    order_id: UUID,
    body: MessageCreateBody,
) -> MessagePublic:
    order = await _load_order(db, order_id)
    if order is None:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Order not found")
    _ensure_order_access(order, user)
    if not _can_chat(order, user):
        raise HTTPException(status_code=403, detail="Chat is not available for this order")
    msg = MessageORM(
        order_id=order.id,
        sender_id=user.id,
        text=body.text.strip(),
    )
    db.add(msg)
    order.updated_at = datetime.now(timezone.utc)
    await db.flush()
    await db.refresh(msg)
    return message_public(msg)
