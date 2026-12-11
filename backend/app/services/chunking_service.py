
"""
chunking_service.py
Splits transcript segments into overlapping chunks for RAG.
Preserves approximate timestamps for each chunk.
"""


def chunk_transcript(
    segments: list[dict],
    chunk_size: int = 500,
    overlap: int = 80
) -> list[dict]:
    """
    Args:
        segments: List of transcript segments containing start, end, text.
        chunk_size: Maximum words per chunk.
        overlap: Number of words shared between consecutive chunks.

    Returns:
        List of chunks with text and timestamp metadata.
    """

    if chunk_size <= 0:
        raise ValueError("chunk_size must be greater than zero.")

    if overlap < 0 or overlap >= chunk_size:
        raise ValueError("overlap must be between zero and chunk_size.")

    words = []

    for segment in segments:
        text = str(segment.get("text", "")).strip()

        if not text:
            continue

        for word in text.split():
            words.append({
                "word": word,
                "start": segment.get("start", 0),
                "end": segment.get("end", 0)
            })

    if not words:
        return []

    chunks = []
    step = chunk_size - overlap

    for start_index in range(0, len(words), step):
        end_index = min(start_index + chunk_size, len(words))
        current_words = words[start_index:end_index]

        if not current_words:
            break

        chunks.append({
            "chunk_index": len(chunks),
            "start": current_words[0]["start"],
            "end": current_words[-1]["end"],
            "text": " ".join(item["word"] for item in current_words),
            "word_count": len(current_words)
        })

        if end_index == len(words):
            break

    return chunks
