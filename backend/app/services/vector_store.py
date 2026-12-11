
"""
vector_store.py
Stores and retrieves transcript embeddings using persistent ChromaDB.
"""

import chromadb
from pathlib import Path

from app.services.embedding_service import (
    generate_embeddings,
    generate_query_embedding
)

DB_PATH = Path("chroma_db")
COLLECTION_NAME = "creatoriq_videos"

client = chromadb.PersistentClient(path=str(DB_PATH))

collection = client.get_or_create_collection(
    name=COLLECTION_NAME,
    metadata={"hnsw:space": "cosine"}
)


def store_video_chunks(video_id: str, chunks: list[dict]) -> int:
    """Store transcript chunks and their embeddings for a video."""

    if not video_id:
        raise ValueError("video_id is required.")

    if not chunks:
        return 0

    # Replace existing chunks when a video is processed again.
    existing = collection.get(where={"video_id": video_id})

    if existing["ids"]:
        collection.delete(ids=existing["ids"])

    texts = [chunk["text"] for chunk in chunks]
    embeddings = generate_embeddings(texts)

    ids = [
        f"{video_id}_{chunk['chunk_index']}"
        for chunk in chunks
    ]

    metadatas = [
        {
            "video_id": video_id,
            "chunk_index": chunk["chunk_index"],
            "start": float(chunk["start"]),
            "end": float(chunk["end"]),
            "word_count": chunk["word_count"]
        }
        for chunk in chunks
    ]

    collection.add(
        ids=ids,
        embeddings=embeddings,
        documents=texts,
        metadatas=metadatas
    )

    return len(ids)


def search_video_chunks(
    video_id: str,
    query: str,
    top_k: int = 5
) -> list[dict]:
    """Retrieve the most relevant transcript chunks for a query."""

    if not video_id:
        raise ValueError("video_id is required.")

    if not query.strip():
        raise ValueError("Query cannot be empty.")

    if top_k <= 0:
        return []

    query_embedding = generate_query_embedding(query)

    results = collection.query(
        query_embeddings=[query_embedding],
        n_results=top_k,
        where={"video_id": video_id},
        include=["documents", "metadatas", "distances"]
    )

    retrieved_chunks = []

    for i, document in enumerate(results["documents"][0]):
        retrieved_chunks.append({
            "text": document,
            "metadata": results["metadatas"][0][i],
            "distance": results["distances"][0][i]
        })

    return retrieved_chunks


def delete_video_chunks(video_id: str) -> None:
    """Delete all stored chunks belonging to a video."""

    if not video_id:
        raise ValueError("video_id is required.")

    existing = collection.get(where={"video_id": video_id})

    if existing["ids"]:
        collection.delete(ids=existing["ids"])
