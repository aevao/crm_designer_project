from __future__ import annotations

from datetime import datetime
from typing import Any, Dict, List, Optional, Union

from pydantic import BaseModel, ConfigDict, Field


def to_camel(s: str) -> str:
    parts = s.split("_")
    return parts[0] + "".join(p.title() for p in parts[1:])


class CamelModel(BaseModel):
    model_config = ConfigDict(
        alias_generator=to_camel,
        populate_by_name=True,
        from_attributes=True,
        ser_json_by_alias=True,
    )


class UserPublic(CamelModel):
    id: str
    email: str
    name: str
    role: str
    avatar_url: Optional[str] = Field(None, serialization_alias="avatarUrl")


class OrderResponseItem(CamelModel):
    master_id: str = Field(serialization_alias="masterId")
    message: str
    at: str


class OrderPublic(CamelModel):
    id: str
    client_id: str = Field(serialization_alias="clientId")
    service_type: str = Field(serialization_alias="serviceType")
    title: str
    description: str
    budget: float
    status: str
    assigned_master_id: Optional[str] = Field(None, serialization_alias="assignedMasterId")
    responses: List[OrderResponseItem]
    created_at: datetime = Field(serialization_alias="createdAt")
    updated_at: datetime = Field(serialization_alias="updatedAt")


class MessagePublic(CamelModel):
    id: str
    order_id: str = Field(serialization_alias="orderId")
    sender_id: str = Field(serialization_alias="senderId")
    text: str
    created_at: datetime = Field(serialization_alias="createdAt")


class TokenPair(CamelModel):
    access_token: str = Field(serialization_alias="accessToken")
    token_type: str = Field(default="bearer", serialization_alias="tokenType")


class AuthResponse(CamelModel):
    user: UserPublic
    access_token: str = Field(serialization_alias="accessToken")
    token_type: str = Field(default="bearer", serialization_alias="tokenType")


class RegisterBody(CamelModel):
    email: str = Field(min_length=3, max_length=320)
    password: str = Field(min_length=4, max_length=128)
    name: str = Field(min_length=1, max_length=200)
    role: str = Field(pattern="^(client|master)$")
    avatar_url: Optional[str] = Field(default=None, max_length=2048)


class LoginBody(CamelModel):
    email: str = Field(min_length=3)
    password: str = Field(min_length=1)


class OrderCreateBody(CamelModel):
    service_type: str = Field(
        pattern="^(video|mobiography|design|branding|motion)$",
    )
    title: str = Field(min_length=1, max_length=500)
    description: str = Field(min_length=1)
    budget: float = Field(gt=0, le=999_999_999.99)


class RespondBody(CamelModel):
    message: str = Field(min_length=1, max_length=8000)


class MessageCreateBody(CamelModel):
    text: str = Field(min_length=1, max_length=16000)


class ApiError(CamelModel):
    detail: Union[str, Dict[str, Any]]
