import numpy as np
from app.services.embeddings import embed_query
from app.db.vector_store import get_index, get_chunks

def retrieve_chunks(query, top_k=5):
    index = get_index()
    chunks = get_chunks()

    if index is None:
        return []

    query_embedding = embed_query(query)
    D, I = index.search(np.array(query_embedding), top_k)

    results = [chunks[i] for i in I[0]]
    return results