import faiss
import numpy as np

index = None
stored_chunks = []

def store_embeddings(embeddings, chunks):
    global index, stored_chunks

    dimension = embeddings.shape[1]

    index = faiss.IndexFlatL2(dimension)
    index.add(np.array(embeddings))

    stored_chunks = chunks

def get_index():
    return index

def get_chunks():
    return stored_chunks