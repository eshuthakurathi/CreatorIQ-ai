
"""
transcript_service.py

YouTube transcript and metadata extraction for CreatorIQ.
Supports manually uploaded and automatically generated captions.
Preserves timestamps for downstream RAG processing.
"""

import asyncio
import html
import os
import re
import tempfile
import urllib.error
import urllib.request

from pathlib import Path
from urllib.parse import urlparse

import yt_dlp
from fastapi.concurrency import run_in_threadpool


class TranscriptExtractionError(Exception):
    """Raised when transcript extraction fails."""


class YTDLPLogger:
    """Suppress yt-dlp console output."""

    def debug(self, message):
        pass

    def info(self, message):
        pass

    def warning(self, message):
        pass

    def error(self, message):
        pass


def validate_youtube_url(url: str):
    """Validate YouTube URL."""

    parsed = urlparse(url.strip())

    allowed_hosts = {
        "youtube.com",
        "www.youtube.com",
        "m.youtube.com",
        "music.youtube.com",
        "youtu.be",
        "www.youtube-nocookie.com",
    }

    if (
        parsed.scheme not in ("http", "https")
        or parsed.hostname not in allowed_hosts
    ):
        raise TranscriptExtractionError(
            "Please provide a valid YouTube video URL."
        )


def parse_timestamp(value: str) -> float:
    """Convert VTT timestamp to seconds."""

    parts = value.strip().replace(",", ".").split(":")

    try:
        if len(parts) == 3:
            hours, minutes, seconds = parts
        elif len(parts) == 2:
            hours = 0
            minutes, seconds = parts
        else:
            return 0.0

        return (
            int(hours) * 3600
            + int(minutes) * 60
            + float(seconds)
        )

    except (ValueError, TypeError):
        return 0.0


def clean_caption_text(text: str) -> str:
    """Clean subtitle formatting and HTML entities."""

    text = re.sub(r"<[^>]+>", "", text)
    text = html.unescape(text)
    text = re.sub(r"\s+", " ", text)
    return text.strip()


def normalize_caption(text: str) -> str:
    """Normalize text for duplicate detection."""

    return re.sub(r"\s+", " ", text).strip().casefold()


def merge_cumulative_text(previous: str, current: str) -> str:
    """
    Merge consecutive cumulative subtitle cues.

    Example:
    Previous: hello how are
    Current:  hello how are you

    Result: hello how are you
    """

    previous_words = previous.split()
    current_words = current.split()

    if not previous_words or not current_words:
        return current

    max_overlap = min(
        len(previous_words),
        len(current_words)
    )

    for size in range(max_overlap, 0, -1):
        previous_part = " ".join(previous_words[-size:])
        current_part = " ".join(current_words[:size])

        if normalize_caption(previous_part) == normalize_caption(
            current_part
        ):
            return " ".join(
                previous_words + current_words[size:]
            )

    return current


def remove_cumulative_caption(previous: str, current: str) -> str:
    """
    Removes text already present in the previous cumulative caption.
    YouTube automatic captions sometimes repeat the complete previous
    caption and append only a few new words.
    """
    previous = " ".join(previous.split())
    current = " ".join(current.split())

    if not current:
        return ""

    if not previous:
        return current

    if current == previous or previous.startswith(current):
        return ""

    if current.startswith(previous):
        return current[len(previous):].strip()

    return current


def parse_vtt(vtt_content: str) -> list[dict]:
    timestamp_pattern = re.compile(
        r"((?:\d{2}:)?\d{2}:\d{2}[.,]\d{3})\s*-->\s*"
        r"((?:\d{2}:)?\d{2}:\d{2}[.,]\d{3})"
    )

    segments = []
    previous_text = ""

    for block in re.split(r"\n\s*\n", vtt_content.strip()):
        lines = block.strip().splitlines()

        timestamp_index = next(
            (i for i, line in enumerate(lines)
             if timestamp_pattern.search(line)),
            None
        )

        if timestamp_index is None:
            continue

        match = timestamp_pattern.search(lines[timestamp_index])

        start = parse_timestamp(match.group(1))
        end = parse_timestamp(match.group(2))

        raw_text = " ".join(lines[timestamp_index + 1:])
        cleaned_text = clean_caption_text(raw_text)

        if not cleaned_text:
            continue

        new_text = remove_cumulative_caption(
            previous_text,
            cleaned_text
        )

        previous_text = cleaned_text

        if not new_text:
            continue

        segments.append({
            "start": start,
            "end": end,
            "text": new_text
        })

    return segments


def fetch_caption_url(url: str) -> str:
    """Download caption track directly."""

    request = urllib.request.Request(
        url,
        headers={"User-Agent": "Mozilla/5.0"}
    )

    with urllib.request.urlopen(request, timeout=20) as response:
        return response.read().decode("utf-8")


def extract_video_sync(
    url: str,
    preferred_languages: list = None
) -> dict:
    """Synchronous YouTube extraction."""

    validate_youtube_url(url)

    languages = preferred_languages or ["hi", "en"]

    with tempfile.TemporaryDirectory(
        prefix="creatoriq_"
    ) as temp_dir:

        output_template = os.path.join(
            temp_dir,
            "%(id)s.%(language)s.%(ext)s"
        )

        ydl_options = {
            "skip_download": True,
            "writesubtitles": True,
            "writeautomaticsubtitles": True,
            "subtitleslangs": languages,
            "subtitlesformat": "vtt",
            "outtmpl": output_template,
            "quiet": True,
            "no_warnings": True,
            "logger": YTDLPLogger(),
            "noplaylist": True,
            "socket_timeout": 20,
            "retries": 2,
            "fragment_retries": 2,
        }

        try:
            with yt_dlp.YoutubeDL(ydl_options) as ydl:
                info = ydl.extract_info(url, download=True)

            if not info:
                raise TranscriptExtractionError(
                    "YouTube returned no video information."
                )

        except TranscriptExtractionError:
            raise

        except Exception as error:
            raise TranscriptExtractionError(
                f"YouTube extraction failed: {str(error)}"
            ) from error

        video_id = info.get("id")

        manual_subtitles = info.get("subtitles") or {}
        automatic_subtitles = info.get("automatic_captions") or {}
        requested_subtitles = info.get("requested_subtitles") or {}

        selected_track = None
        caption_source = None
        selected_language = None

        # Prefer manual captions.
        for source_name, tracks in [
            ("manual", manual_subtitles),
            ("automatic", automatic_subtitles),
        ]:

            for language in languages:
                if language in tracks:
                    selected_track = tracks[language]
                    caption_source = source_name
                    selected_language = language
                    break

            if selected_track:
                break

        if not selected_track:
            raise TranscriptExtractionError(
                "No captions available in the requested languages."
            )

        subtitle_text = None

        requested = requested_subtitles.get(selected_language)

        if requested:

            if requested.get("data"):
                subtitle_text = requested["data"]

            elif requested.get("filepath"):
                subtitle_path = Path(requested["filepath"])

                if subtitle_path.exists():
                    subtitle_text = subtitle_path.read_text(
                        encoding="utf-8"
                    )

        # Check downloaded VTT files.
        if not subtitle_text:

            for file_path in Path(temp_dir).glob(
                f"{video_id}.*.vtt"
            ):

                if f".{selected_language}." in file_path.name:
                    subtitle_text = file_path.read_text(
                        encoding="utf-8"
                    )
                    break

        # Direct caption URL fallback.
        if not subtitle_text:

            for track in selected_track:

                if track.get("ext") != "vtt":
                    continue

                track_url = track.get("url")

                if not track_url:
                    continue

                try:
                    subtitle_text = fetch_caption_url(track_url)
                    break

                except urllib.error.HTTPError as error:

                    if error.code == 429:
                        raise TranscriptExtractionError(
                            "YouTube rate limit reached. Retry later."
                        ) from error

                    raise TranscriptExtractionError(
                        f"Caption download failed: HTTP {error.code}"
                    ) from error

                except Exception as error:
                    raise TranscriptExtractionError(
                        f"Caption download failed: {str(error)}"
                    ) from error

        if not subtitle_text:
            raise TranscriptExtractionError(
                "Caption track detected but content could not be downloaded."
            )

        segments = parse_vtt(subtitle_text)

        if not segments:
            raise TranscriptExtractionError(
                "No readable transcript segments found."
            )

        transcript = " ".join(
            segment["text"] for segment in segments
        )

        metadata = {
            "video_id": video_id,
            "title": info.get("title"),
            "channel": info.get("channel"),
            "channel_id": info.get("channel_id"),
            "channel_url": info.get("channel_url"),
            "view_count": info.get("view_count"),
            "like_count": info.get("like_count"),
            "duration": info.get("duration"),
            "upload_date": info.get("upload_date"),
            "thumbnail": info.get("thumbnail"),
            "original_url": url,
        }

        return {
            "success": True,
            "metadata": metadata,
            "language": selected_language,
            "caption_source": caption_source,
            "transcript": transcript,
            "segments": segments,
            "segment_count": len(segments),
        }


async def extract_video_transcript(
    url: str,
    preferred_languages: list = None
) -> dict:
    """Async entry point for FastAPI."""

    return await run_in_threadpool(
        extract_video_sync,
        url,
        preferred_languages
    )
