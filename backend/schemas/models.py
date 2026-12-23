from pydantic import BaseModel
from typing import List, Dict, Any, Optional

class ChatRequest(BaseModel):
    query: str

class ChatResponse(BaseModel):
    answer: str
    context: List[Dict[str, Any]]
    processing_time: float

class UploadResponse(BaseModel):
    message: str
    documents_indexed: int

class DocumentListResponse(BaseModel):
    documents: List[str]
