from app.models.message import Message as MessageORM
from app.models.order import Order as OrderORM
from app.models.order import OrderResponse as OrderResponseORM
from app.models.user import User as UserORM
from app.schemas.common import MessagePublic, OrderPublic, OrderResponseItem, UserPublic


def user_public(u: UserORM) -> UserPublic:
    return UserPublic(
        id=str(u.id),
        email=u.email,
        name=u.name,
        role=u.role.value,
        avatar_url=u.avatar_url,
    )


def order_response_item(r: OrderResponseORM) -> OrderResponseItem:
    return OrderResponseItem(
        master_id=str(r.master_id),
        message=r.message,
        at=r.created_at.isoformat(),
    )


def order_public(o: OrderORM) -> OrderPublic:
    responses = sorted(o.responses, key=lambda x: x.created_at)
    return OrderPublic(
        id=str(o.id),
        client_id=str(o.client_id),
        service_type=o.service_type.value,
        title=o.title,
        description=o.description,
        budget=float(o.budget),
        status=o.status.value,
        assigned_master_id=str(o.assigned_master_id) if o.assigned_master_id else None,
        responses=[order_response_item(r) for r in responses],
        created_at=o.created_at,
        updated_at=o.updated_at,
    )


def message_public(m: MessageORM) -> MessagePublic:
    return MessagePublic(
        id=str(m.id),
        order_id=str(m.order_id),
        sender_id=str(m.sender_id),
        text=m.text,
        created_at=m.created_at,
    )
