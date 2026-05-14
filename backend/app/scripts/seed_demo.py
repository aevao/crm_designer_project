"""Seed demo users and sample data. Run from backend/: PYTHONPATH=. python -m app.scripts.seed_demo"""

from __future__ import annotations

import asyncio
from datetime import datetime, timezone
from decimal import Decimal

from sqlalchemy import select

from app.db import AsyncSessionLocal
from app.models.message import Message
from app.models.order import Order, OrderResponse, OrderStatus, ServiceType
from app.models.user import User, UserRole
from app.security import hash_password


async def main() -> None:
    async with AsyncSessionLocal() as session:
        existing = await session.scalar(select(User).where(User.email == "client@studio.app"))
        if existing:
            print("Seed skipped: client@studio.app already exists.")
            return

        client = User(
            email="client@studio.app",
            hashed_password=hash_password("demo123"),
            name="Анна Клиентова",
            role=UserRole.CLIENT,
            avatar_url="https://api.dicebear.com/7.x/avataaars/svg?seed=Anna",
        )
        master = User(
            email="master@studio.app",
            hashed_password=hash_password("demo123"),
            name="Игорь Мастеров",
            role=UserRole.MASTER,
            avatar_url="https://api.dicebear.com/7.x/avataaars/svg?seed=Igor",
        )
        session.add_all([client, master])
        await session.flush()

        now = datetime.now(timezone.utc)
        o1 = Order(
            client_id=client.id,
            service_type=ServiceType.VIDEO,
            title="Рекламный ролик для продукта",
            description="Нужен динамичный монтаж 30–45 сек, субтитры, цветокор.",
            budget=Decimal("85000"),
            status=OrderStatus.IN_PROGRESS,
            assigned_master_id=master.id,
            created_at=now,
            updated_at=now,
        )
        o2 = Order(
            client_id=client.id,
            service_type=ServiceType.DESIGN,
            title="Презентация для инвесторов",
            description="12 слайдов, минимализм.",
            budget=Decimal("45000"),
            status=OrderStatus.COMPLETED,
            assigned_master_id=master.id,
            created_at=now,
            updated_at=now,
        )
        o3 = Order(
            client_id=client.id,
            service_type=ServiceType.MOBIOGRAPHY,
            title="Съёмка мероприятия",
            description="Корпоратив, оператор + хайлайт.",
            budget=Decimal("120000"),
            status=OrderStatus.OPEN,
            created_at=now,
            updated_at=now,
        )
        session.add_all([o1, o2, o3])
        await session.flush()

        session.add(
            OrderResponse(
                order_id=o1.id,
                master_id=master.id,
                message="Готов взять проект, есть опыт в FMCG.",
            )
        )
        session.add_all(
            [
                Message(
                    order_id=o1.id,
                    sender_id=client.id,
                    text="Привет! Когда сможете показать первый каст?",
                ),
                Message(
                    order_id=o1.id,
                    sender_id=master.id,
                    text="Добрый день! Черновик до пятницы, скину ссылку на превью.",
                ),
            ]
        )

        await session.commit()
        print("Demo data created: client@studio.app / master@studio.app (password demo123)")


if __name__ == "__main__":
    asyncio.run(main())
