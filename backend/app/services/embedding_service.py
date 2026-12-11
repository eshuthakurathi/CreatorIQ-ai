
"""
embedding_service.py
Generates text embeddings using a local Sentence Transformers model.
"""

from sentence_transformers import SentenceTransformer

MODEL_NAME = "all-MiniLM-L6-v2"

_model = None


def get_embedding_model():
    """Load the embedding model once and reuse it."""
    global _model

    if _model is None:
        _model = SentenceTransformer(MODEL_NAME)

    return _model


def generate_embeddings(texts: list[str]) -> list[list[float]]:
    """Generate embeddings for multiple text strings."""

    if not texts:
        return []

    cleaned_texts = [
        text.strip() for text in texts
        if isinstance(text, str) and text.strip()
    ]

    if not cleaned_texts:
        return []

    model = get_embedding_model()

    embeddings = model.encode(
        cleaned_texts,
        convert_to_numpy=True,
        normalize_embeddings=True
    )

    return embeddings.tolist()


def generate_query_embedding(text: str) -> list[float]:
    """Generate an embedding for a single user query."""

    if not isinstance(text, str) or not text.strip():
        raise ValueError("Query text cannot be empty.")

    model = get_embedding_model()

    embedding = model.encode(
        text.strip(),
        convert_to_numpy=True,
        normalize_embeddings=True
    )

    return embedding.tolist()
