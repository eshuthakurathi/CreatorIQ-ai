
import json
import os
from pathlib import Path

from dotenv import load_dotenv
from groq import Groq

load_dotenv(Path(__file__).resolve().parents[2] / ".env")


def generate_video_insights(transcript: str) -> dict:
    if not transcript or not transcript.strip():
        raise ValueError("Transcript cannot be empty.")

    api_key = os.getenv("GROQ_API_KEY")

    if not api_key:
        raise ValueError("GROQ_API_KEY is missing from backend/.env.")

    client = Groq(api_key=api_key)

    response = client.chat.completions.create(
        model=os.getenv("GROQ_MODEL", "llama-3.3-70b-versatile"),
        messages=[
            {
                "role": "system",
                "content": (
                    "You are CreatorIQ, a YouTube video analysis assistant. "
                    "Analyze only the supplied transcript. Do not invent facts. "
                    "Return valid JSON with these keys: "
                    "summary (string), key_topics (array of strings), "
                    "key_takeaways (array of strings), "
                    "target_audience (string), "
                    "content_type (string)."
                )
            },
            {
                "role": "user",
                "content": f"Analyze this video transcript:\n\n{transcript}"
            }
        ],
        temperature=0.3,
        response_format={"type": "json_object"}
    )

    result = response.choices[0].message.content

    try:
        return json.loads(result)
    except (json.JSONDecodeError, TypeError):
        raise ValueError("Groq returned an invalid insights response.")
