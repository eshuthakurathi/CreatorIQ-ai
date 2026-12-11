"""
base.py - SQLAlchemy Base class
All models will inherit from this Base.
"""

from sqlalchemy.orm import DeclarativeBase

class Base(DeclarativeBase):
  pass