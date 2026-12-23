# RAG ContextIQ Backend Notes

This document provides a clear explanation of what was implemented in the `backend/` directory and why.

## 1. Complete Decoupling from `src/`
**What was done:** The entire core logic (`vectorstore.py`, `search.py`, `embedding.py`, `data_loader.py`) was copied into a `backend/core/` directory, and all internal imports were updated to refer strictly to `backend.core.*`.
**Why:** The backend needs to be completely self-contained and shippable. By removing all dependencies on the external `src/` directory, you can zip or move the `backend/` folder directly to production or another server, and it will work flawlessly on its own. 

## 2. Pydantic Models & Clean API
**What was done:** Created `backend/schemas/models.py` defining strict data models (`ChatRequest`, `ChatResponse`, `UploadResponse`, etc.).
**Why:** Keeps the `backend/main.py` clean, provides automatic data validation via FastAPI, and ensures responses always have a consistent JSON structure.

## 3. Multiple File Upload Support
**What was done:** The `/upload` endpoint accepts a `List[UploadFile]` allowing users to upload multiple documents in a single request.
**Why:** Greatly improves user experience by supporting batch uploads instead of hitting the endpoint repeatedly.

## 4. Incremental Indexing
**What was done:** Instead of running a full pipeline rebuild, the `main.py` upload logic now:
1. Temporarily stores new files in `backend/temp_uploads/`.
2. Uses the standard `load_all_documents` strictly on the temporary folder.
3. Chunks and creates embeddings exclusively for these new documents.
4. Uses `FaissVectorStore.add_embeddings()` to append the new vectors directly to the existing Faiss index without overwriting.
5. Saves the updated index and moves the files to the permanent `data/` directory.
**Why:** This represents a massive performance boost. If you already have 1,000 files indexed and upload 1 new file, the backend only spends compute time processing 1 file instead of 1,001 files.

## Summary
The backend is now completely rebuilt from scratch, extremely simple, lightning-fast on new uploads thanks to incremental indexing, and fully self-contained.
