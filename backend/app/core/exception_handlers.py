"""
exception_handlers.py - Global exception handlers.
Ensures unhandled errors return clean JSON instead of leaking
raw tracebacks (file paths, library internals) to the client.
"""

import logging
import httpx
from fastapi import FastAPI, Request
from fastapi.responses import JSONResponse

logger = logging.getLogger("app")


def register_exception_handlers(app: FastAPI) -> None:

  @app.exception_handler(httpx.ConnectError)
  async def httpx_connect_error_handler(request: Request, exc: httpx.ConnectError):
    logger.error(f"Upstream service unreachable: {exc}")
    return JSONResponse(
      status_code=503,
      content={
        "status": "error",
        "message": "AI service is currently unreachable. Please try again later.",
        "code": 503
      }
    )

  @app.exception_handler(httpx.HTTPStatusError)
  async def httpx_status_error_handler(request: Request, exc: httpx.HTTPStatusError):
    logger.error(f"Upstream service returned an error: {exc}")
    return JSONResponse(
      status_code=502,
      content={
        "status": "error",
        "message": "AI service returned an unexpected error.",
        "code": 502
      }
    )

  @app.exception_handler(Exception)
  async def unhandled_exception_handler(request: Request, exc: Exception):
    logger.exception(f"Unhandled error on {request.method} {request.url.path}")
    return JSONResponse(
      status_code=500,
      content={
        "status": "error",
        "message": "Something went wrong on our end. Please try again.",
        "code": 500
      }
    )