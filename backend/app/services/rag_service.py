
"""
rag_service.py
Retrieves relevant transcript context and prepares RAG prompts.
"""

from app.services.vector_store import search_video_chunks


def retrieve_context(
    video_id: str,
    question: str,
    top_k: int = 5
) -> dict:
    """Retrieve relevant chunks for a user's question."""

    chunks = search_video_chunks(
        video_id=video_id,
        query=question,
        top_k=top_k
    )

    if not chunks:
        return {
            "context": "",
            "sources": [],
            "found": False
        }

    context_parts = []
    sources = []

    for chunk in chunks:
        metadata = chunk["metadata"]

        context_parts.append(
            f"[Timestamp: {metadata['start']:.2f}s - "
            f"{metadata['end']:.2f}s]\n{chunk['text']}"
        )

        sources.append({
            "start": metadata["start"],
            "end": metadata["end"],
            "text": chunk["text"],
            "distance": chunk["distance"]
        })

    return {
        "context": "\n\n".join(context_parts),
        "sources": sources,
        "found": True
    }


def build_rag_prompt(question: str, context: str) -> str:
    """Build a grounded prompt for the language model."""

    return f"""
You are CreatorIQ, an AI assistant that analyzes YouTube videos.

Answer the user's question using only the provided video transcript context.

Rules:
1. Give clear and relevant answers.
2. Do not invent information that is not present in the context.
3. If the context does not contain the answer, say that the video
   does not provide enough information.
4. Use timestamps when they help identify relevant parts of the video.
5. Keep the answer focused on the user's question.

VIDEO TRANSCRIPT CONTEXT:
{context}

USER QUESTION:
{question}

ANSWER:
""".strip()
