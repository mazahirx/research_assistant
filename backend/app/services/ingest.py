import os
from pypdf import PdfReader
from app.utils.text_splitter import chunk_text
from app.services.embeddings import embed_chunks
from app.db.vector_store import store_embeddings

UPLOAD_DIR = "docs"
os.makedirs(UPLOAD_DIR, exist_ok=True)

async def process_document(file):
    file_path = os.path.join(UPLOAD_DIR, file.filename)

    with open(file_path, "wb") as f:
        f.write(await file.read())

    text = extract_text(file_path)
    chunks = chunk_text(text)

    embeddings = embed_chunks(chunks)
    store_embeddings(embeddings, chunks)

    return {"message": f"{len(chunks)} chunks stored"}

def extract_text(file_path):
    reader = PdfReader(file_path)
    text = ""

    for page in reader.pages:
        text += page.extract_text() or ""

    return text