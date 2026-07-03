from fastapi import APIRouter, UploadFile, File
from app.services.ingest import process_document
from app.services.retrieval import retrieve_chunks
from app.services.llm import generate_answer
from app.schemas.request import QueryRequest
from app.schemas.response import QueryResponse

router = APIRouter()

@router.get("/")
def root():
    return {"message": "API Running"}

@router.post("/upload")
async def upload_file(file: UploadFile = File(...)):
    result = await process_document(file)
    return result

@router.post("/query", response_model=QueryResponse)
def query(req: QueryRequest):
    chunks = retrieve_chunks(req.query)
    answer = generate_answer(req.query, chunks)

    return {
        "answer": answer,
        "sources": chunks
    }