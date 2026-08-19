"""
config.py - Application settings and environment variables
All configuration is loaded from the .env file using pydantic-settings.
"""

from pydantic_settings import BaseSettings

class Settings(BaseSettings):
  # App
  APP_NAME: str = "CreatorIQ Backend"
  DEBUG: bool = False

  # Database
  DATABASE_URL: str

  # AI Module
  AI_SERVICE_URL: str

  class Config:
    env_file = ".env"

settings = Settings()