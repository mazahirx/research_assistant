# ResearchMate

> AI-Powered Research Assistant for Understanding, Searching, and Interacting with Research Papers using RAG (Retrieval-Augmented Generation).

![ResearchMate Banner](./docs/banner.png)

## Overview

ResearchMate is an AI-powered platform that helps researchers, students, and academics interact with research papers through natural language conversations.

Instead of reading hundreds of pages manually, users can upload research papers and ask questions in plain English. ResearchMate retrieves relevant information from the documents and generates accurate answers with citations.

The platform combines:

- Retrieval-Augmented Generation (RAG)
- Semantic Search
- Document Understanding
- Citation-backed Responses
- Research Paper Analysis

---

## Features

### Document Upload

Upload research papers and documents in PDF format.

### AI-Powered Q&A

Ask questions about uploaded papers and receive contextual answers.

### Citation-Based Responses

Every answer is backed by retrieved document chunks for transparency and verification.

### Semantic Retrieval

Uses vector embeddings and similarity search to retrieve the most relevant sections from documents.

### Firebase Authentication

Secure user authentication with:

- Email & Password Login
- User Sessions
- Protected Routes

### Modern Dashboard

Clean and intuitive interface inspired by modern AI SaaS products.

### Research Assistant

Helps users:

- Understand methodologies
- Analyze results
- Summarize papers
- Extract key insights
- Find important references

---

## Tech Stack

### Frontend

- React
- Vite
- TailwindCSS
- React Router
- Firebase Authentication
- Axios
- Framer Motion
- Lucide React

### Backend

- FastAPI
- Python
- FAISS
- Sentence Transformers
- PyPDF

### AI Layer

- Google Gemini 1.5 Flash
- RAG Pipeline
- Semantic Embeddings

### Authentication

- Firebase Authentication

---

## Project Structure

```txt
ResearchMate/
│
├── backend/
│   ├── app/
│   │   ├── api/
│   │   ├── core/
│   │   ├── db/
│   │   ├── schemas/
│   │   ├── services/
│   │   ├── utils/
│   │   └── main.py
│   │
│   ├── docs/
│   └── requirements.txt
│
├── frontend/
│   ├── src/
│   │   ├── assets/
│   │   ├── components/
│   │   ├── context/
│   │   ├── firebase/
│   │   ├── layouts/
│   │   ├── pages/
│   │   ├── routes/
│   │   ├── services/
│   │   └── App.jsx
│   │
│   ├── public/
│   └── package.json
│
├── docs/
│
└── README.md
```

---

## System Architecture

```txt
User
 │
 ▼
React Frontend
 │
 ▼
Firebase Authentication
 │
 ▼
FastAPI Backend
 │
 ├── PDF Processing
 ├── Text Chunking
 ├── Embedding Generation
 └── Vector Search
 │
 ▼
FAISS Vector Database
 │
 ▼
Retrieved Context
 │
 ▼
Google Gemini
 │
 ▼
Citation-Based Answer
```

---

## Installation

### Clone Repository

```bash
git clone https://github.com/mazahirx/research_assistant.git

cd researchmate
```

---

## Backend Setup

Navigate to backend:

```bash
cd backend
```

Create virtual environment:

```bash
python -m venv venv
```

Activate environment:

### Windows

```bash
venv\Scripts\activate
```

### Linux / Mac

```bash
source venv/bin/activate
```

Install dependencies:

```bash
pip install -r requirements.txt
```

---

## Environment Variables

Create a `.env` file:

```env
GEMINI_API_KEY=YOUR_GEMINI_API_KEY
```

---

## Run Backend

```bash
uvicorn app.main:app --reload
```

Backend runs at:

```txt
http://localhost:8000
```

---

## Frontend Setup

Navigate to frontend:

```bash
cd frontend
```

Install dependencies:

```bash
npm install
```

Create `.env`:

```env
VITE_API_URL=http://localhost:8000

VITE_FIREBASE_API_KEY=
VITE_FIREBASE_AUTH_DOMAIN=
VITE_FIREBASE_PROJECT_ID=
VITE_FIREBASE_STORAGE_BUCKET=
VITE_FIREBASE_MESSAGING_SENDER_ID=
VITE_FIREBASE_APP_ID=
```

---

## Run Frontend

```bash
npm run dev
```

Frontend runs at:

```txt
http://localhost:5173
```

---

## API Endpoints

### Health Check

```http
GET /
```

Response:

```json
{
  "message": "API Running"
}
```

---

### Upload Document

```http
POST /upload
```

Form Data:

```txt
file: PDF
```

Response:

```json
{
  "message": "120 chunks stored"
}
```

---

### Query Document

```http
POST /query
```

Request:

```json
{
  "query": "What methodology was used?"
}
```

Response:

```json
{
  "answer": "The paper proposes a retrieval augmented architecture...",
  "sources": [
    "chunk 1",
    "chunk 2"
  ]
}
```

---

## Future Roadmap

### Version 2

- Multi-document support
- Persistent vector database
- ChromaDB integration
- Research collections
- Team collaboration
- PDF highlighting
- Streaming AI responses
- Citation navigation
- Research note-taking

### Version 3

- AI Research Paper Writer
- Automatic Literature Review Generation
- Research Gap Detection
- Citation Recommendation Engine
- Multi-Agent Research Workflow

---

## Target Users

- Undergraduate Students
- Graduate Researchers
- Professors
- Academic Institutions
- Research Labs
- Corporate Research Teams

---

## Screenshots

### Landing Page

Modern SaaS landing page inspired by leading AI tools.

### Dashboard

Document upload and management.

### Chat Interface

Conversation-based research assistant with citations.

---

## Research Contribution

ResearchMate aims to reduce the time researchers spend reading and searching through large volumes of academic literature by providing:

- Faster information retrieval
- Improved document understanding
- Transparent citation-backed answers
- AI-assisted research workflows

---

## License

MIT License

Copyright (c) 2026 ResearchMate

Permission is hereby granted, free of charge, to any person obtaining a copy of this software and associated documentation files to deal in the Software without restriction.

---

## Author

**Mazahir Mehdi**

Computer Science Student  
AI Engineer & Full-Stack Developer

Building AI-powered products focused on education, research, and productivity.

---

⭐ If you find this project useful, consider giving it a star.

Contributions are open for beginners too.