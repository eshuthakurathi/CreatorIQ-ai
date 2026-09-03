from pydantic_settings import BaseSettings, SettingsConfigDict


class Settings(BaseSettings):
  APP_NAME: str = "CreatorIQ Backend"
  DEBUG: bool = False

  DATABASE_URL: str
  AI_SERVICE_URL: str = "http://localhost:8001"

  JWT_SECRET_KEY: str
  JWT_ALGORITHM: str = "HS256"
  ACCESS_TOKEN_EXPIRE_MINUTES: int = 60

  CORS_ORIGINS: str = "http://localhost:3000"

  model_config = SettingsConfigDict(
    env_file=".env",
    env_file_encoding="utf-8",
    extra="ignore",
  )


settings = Settings()