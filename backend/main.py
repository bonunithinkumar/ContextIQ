import os
import shutil
import time
import numpy as np
from typing import List
from fastapi import FastAPI, UploadFile, File, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pathlib import Path

# Import our copied core logic
from core.data_loader import load_all_documents
from core.vectorstore import FaissVectorStore
from core.embedding import EmbeddingPipeline
from core.search import RAGSearch

from schemas.models import ChatRequest, ChatResponse, UploadResponse, DocumentListResponse

app = FastAPI(title="RAG ContextIQ API")

# Setup CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Constants
DATA_DIR = Path("../data")
TEMP_UPLOAD_DIR = Path("temp_uploads")
FAISS_STORE_DIR = "../faiss_store"

# Ensure directories exist
DATA_DIR.mkdir(parents=True, exist_ok=True)
TEMP_UPLOAD_DIR.mkdir(parents=True, exist_ok=True)

# Initialize Search instance lazily
_rag_search = None
_vector_store = None

def get_vector_store():
    global _vector_store
    if _vector_store is None:
        _vector_store = FaissVectorStore(persist_dir=FAISS_STORE_DIR)
        if os.path.exists(os.path.join(FAISS_STORE_DIR, "faiss.index")):
            _vector_store.load()
    return _vector_store

def get_rag_search():
    global _rag_search
    if _rag_search is None:
        _rag_search = RAGSearch(persist_dir=FAISS_STORE_DIR)
    return _rag_search


@app.get("/")
def read_root():
    return {"message": "Welcome to RAG ContextIQ API."}


@app.post("/upload", response_model=UploadResponse)
async def upload_documents(files: List[UploadFile] = File(...)):
    if not files:
        raise HTTPException(status_code=400, detail="No files uploaded")

    # Clear temp directory
    for item in TEMP_UPLOAD_DIR.iterdir():
        if item.is_file():
            item.unlink()

    saved_files = []
    # Save uploaded files to temp directory
    for file in files:
        temp_path = TEMP_UPLOAD_DIR / file.filename
        with open(temp_path, "wb") as buffer:
            shutil.copyfileobj(file.file, buffer)
        saved_files.append(temp_path)

    # Load only the newly uploaded files from the temp directory
    try:
        new_docs = load_all_documents(str(TEMP_UPLOAD_DIR))
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Failed to load documents: {str(e)}")
    
    docs_indexed = 0
    if new_docs:
        store = get_vector_store()
        
        # We need to chunk and embed them manually, similar to build_from_documents but without wiping index
        # We use the EmbeddingPipeline from vectorstore parameters
        emb_pipe = EmbeddingPipeline(
            model_name=store.embedding_model, 
            chunk_size=store.chunk_size, 
            chunk_overlap=store.chunk_overlap
        )
        chunks = emb_pipe.chunk_documents(new_docs)
        embeddings = emb_pipe.embed_chunks(chunks)
        metadatas = [{"text": chunk.page_content, **(chunk.metadata or {})} for chunk in chunks]
        
        # Use add_embeddings for incremental indexing
        store.add_embeddings(np.array(embeddings).astype('float32'), metadatas)
        store.save()
        
        # After successfully adding, we need to reload the RAG search to use the updated vector store
        global _rag_search
        _rag_search = RAGSearch(persist_dir=FAISS_STORE_DIR)
        
        docs_indexed = len(new_docs)

    # Move successfully indexed files to the main data directory
    for temp_path in saved_files:
        main_path = DATA_DIR / temp_path.name
        # If it exists, overwrite it
        if main_path.exists():
            main_path.unlink()
        shutil.move(str(temp_path), str(main_path))

    return UploadResponse(
        message=f"Successfully uploaded and indexed {len(files)} files incrementally.",
        documents_indexed=docs_indexed
    )

@app.get("/documents", response_model=DocumentListResponse)
async def list_documents():
    docs = []
    if DATA_DIR.exists():
        for item in DATA_DIR.iterdir():
            if item.is_file():
                docs.append(item.name)
    return DocumentListResponse(documents=docs)

@app.post("/chat", response_model=ChatResponse)
async def chat(request: ChatRequest):
    if not request.query:
        raise HTTPException(status_code=400, detail="Query cannot be empty")
    
    start_time = time.time()
    
    # Ensure vector store exists
    if not os.path.exists(os.path.join(FAISS_STORE_DIR, "faiss.index")):
        raise HTTPException(status_code=400, detail="Vector store is empty. Please upload documents first.")
        
    rag = get_rag_search()
    
    try:
        # Use existing search method in src/core/search.py
        result = rag.search_and_summarize(request.query)
        
        # Calculate processing time
        proc_time = round(time.time() - start_time, 2)
        
        # Ensure context format is consistent with what frontend expects
        context_list = []
        for ctx in result.get('citations', []):
            if isinstance(ctx, dict):
                context_list.append(ctx)
            else:
                context_list.append({"text": str(ctx)})
                
        return ChatResponse(
            answer=result.get('summary', "No answer found"),
            context=context_list,
            processing_time=proc_time
        )
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Error during search: {str(e)}")
