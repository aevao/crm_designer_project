from functools import lru_cache
from typing import Literal

from pydantic import field_validator
from pydantic_settings import BaseSettings, SettingsConfigDict


class Settings(BaseSettings):
    model_config = SettingsConfigDict(
        env_file=".env",
        env_file_encoding="utf-8",
        extra="ignore",
    )

    database_url: str = "postgresql://postgres:postgres@localhost:5432/crm_designstudio"
    secret_key: str = "dev-secret-change-me"
    algorithm: Literal["HS256"] = "HS256"
    access_token_expire_minutes: int = 60 * 24 * 7
    cors_origins: str = "http://localhost:5173"

    @field_validator("database_url")
    @classmethod
    def strip_database_url(cls, v: str) -> str:
        return v.strip()

    @property
    def cors_origin_list(self) -> list[str]:
        return [o.strip() for o in self.cors_origins.split(",") if o.strip()]

    @property
    def async_database_url(self) -> str:
        u = self.database_url
        if "+asyncpg" in u:
            return u
        if u.startswith("postgresql://"):
            return u.replace("postgresql://", "postgresql+asyncpg://", 1)
        if u.startswith("postgres://"):
            return u.replace("postgres://", "postgresql+asyncpg://", 1)
        raise ValueError("DATABASE_URL must start with postgresql:// or postgres://")

    @property
    def sync_database_url(self) -> str:
        u = self.database_url.replace("+asyncpg", "")
        if u.startswith("postgresql://"):
            return u.replace("postgresql://", "postgresql+psycopg://", 1)
        if u.startswith("postgres://"):
            return u.replace("postgres://", "postgresql+psycopg://", 1)
        raise ValueError("Invalid DATABASE_URL")


@lru_cache
def get_settings() -> Settings:
    return Settings()
