# Context IQ

A full-stack **Retrieval-Augmented Generation (RAG)** web application for uploading documents, indexing them incrementally into a local FAISS vector store, and querying them with an LLM to get grounded answers with source citations.

---

## Features

- **Multi-Format Document Ingestion:** Supports `.pdf`, `.txt`, `.csv`, `.xlsx`, `.docx`, and `.json`.
- **Incremental Vector Indexing:** Appends embeddings for newly uploaded files directly to the existing FAISS index (`faiss_store/`) without rebuilding from scratch.
- **Grounded Q&A with Citations:** Retrieves the top matching chunks (`top_k=5`) via FAISS similarity search and generates answers using Groq (`openai/gpt-oss-20b`) alongside source citations (document name and page, line, row, or sequence number).
- **Interactive Web UI:** Chat workspace (`/chat`, default landing page) with a document sidebar, citation display, and response timing, plus a drag-and-drop multi-file upload page (`/upload`).

---

## Architecture

```
Upload Files (React UI) ──▶ FastAPI (/upload)
                                 │
                                 ▼
                    Load & Chunk (1000 chars, 200 overlap)
                                 │
                                 ▼
                    Embed (all-MiniLM-L6-v2, 384-dim)
                                 │
                                 ▼
                    FAISS Index (faiss_store/) + data/

User Question (/chat) ────▶ FastAPI (/chat)
                                 │
                                 ▼
                    Embed Query ──▶ FAISS Top-K Retrieval
                                         │
                                         ▼
                    Prompt + Context ──▶ Groq (openai/gpt-oss-20b)
                                         │
                                         ▼
                    Answer + Source Citations + Processing Time
```

---

## Tech Stack

| Layer | Technologies |
|---|---|
| **Frontend** | React 19, Vite 6, Tailwind CSS 4, React Router 7, Framer Motion |
| **Backend** | FastAPI, Uvicorn, Pydantic |
| **RAG & AI** | LangChain, Sentence Transformers (`all-MiniLM-L6-v2`), FAISS (`faiss-cpu`), Groq (`openai/gpt-oss-20b`) |
| **Document Loaders** | PyPDF, Docx2txt, Unstructured Excel, CSVLoader, TextLoader, JSONLoader |

---

## Project Structure

```
Context IQ/
├── backend/
│   ├── core/                  # Document loading, chunking, embeddings, FAISS store, RAG search
│   ├── schemas/               # Pydantic request/response models
│   ├── main.py                # FastAPI application & endpoints
│   ├── requirements.txt       # Python dependencies
│   └── BACKEND_NOTES.md       # Backend architecture notes
├── frontend/
│   ├── src/
│   │   ├── api/               # Backend API client
│   │   ├── components/        # Navbar, Hero, UploadZone, ChatLayout, Sidebar, ChatMessages, etc.
│   │   ├── pages/             # Chat (/chat, default landing) and Upload (/upload) views
│   │   └── animations/        # Framer Motion transitions
│   ├── package.json
│   └── vite.config.js         # Proxies /api to http://127.0.0.1:8000
├── data/                      # Stored source documents
├── faiss_store/               # Persisted FAISS index and chunk metadata
├── original_logic/            # Initial CLI RAG prototype
├── notes.md                   # Complete study notes & original pipeline guide
├── DEEP_NOTES.md              # Detailed technical notes
└── WORKFLOW.md                # Pipeline workflow reference
```

---

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| `GET` | `/` | Health check |
| `POST` | `/upload` | Upload one or more documents and incrementally index them into FAISS |
| `GET` | `/documents` | List all indexed document filenames in `data/` |
| `POST` | `/chat` | Query the vector store and return `{ answer, context, processing_time }` |

---

## Getting Started

### Prerequisites

- Python 3.9+
- Node.js 18+
- A [Groq API key](https://console.groq.com/)

### 1. Environment Setup

Create a `.env` file in the project root (or `backend/.env`):

```env
GROQ_API_KEY=your_groq_api_key_here
```

### 2. Run the Backend

```bash
cd backend
python -m venv .venv
source .venv/bin/activate        # Windows: .venv\Scripts\activate
pip install -r requirements.txt
uvicorn main:app --reload --port 8000
```

### 3. Run the Frontend

```bash
cd frontend
npm install
npm run dev
```

Open `http://localhost:5173` in your browser. Vite proxies `/api/*` requests to `http://127.0.0.1:8000`.

---

## Documentation

- [notes.md](./notes.md) — Complete RAG pipeline notes, configuration, and troubleshooting
- [backend/BACKEND_NOTES.md](./backend/BACKEND_NOTES.md) — Backend decoupling and incremental indexing design
- [DEEP_NOTES.md](./DEEP_NOTES.md) — In-depth technical breakdown
- [WORKFLOW.md](./WORKFLOW.md) — End-to-end workflow reference
