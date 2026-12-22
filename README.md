# SARKAR SAHAYAK

AI-powered multilingual government scheme navigator with preliminary eligibility assessment and a grounded RAG assistant for Andhra Pradesh schemes.

## Architecture

- `frontend/`: React 19 + Vite single-page application.
- `backend/`: FastAPI application with MongoDB Atlas access, eligibility routes, and Groq-backed RAG chatbot.
- `dataset/`: reserved for future imports; current scheme records are stored in MongoDB.

The frontend proxies `/api` requests to the backend at `http://127.0.0.1:8000` during development.

## Technologies

React, Vite, JavaScript, FastAPI, Pydantic, Uvicorn, PyMongo, MongoDB Atlas, Groq API, and Python dotenv configuration.

## Setup

### Backend

From `backend/`, create or activate a Python virtual environment and install the required packages used by the project:

```powershell
cd backend
python -m venv venv
.\venv\Scripts\Activate.ps1
pip install fastapi uvicorn pymongo python-dotenv groq
```

Create `backend/.env` locally. Never commit it. Required variable names are:

```text
MONGODB_URI=<MongoDB connection string>
DATABASE_NAME=sarkar_sahayak
GROQ_API_KEY=<Groq API key>
GROQ_MODEL=<Groq model name>
```

Start the API from the `backend/` directory:

```powershell
uvicorn app.main:app --reload --host 127.0.0.1 --port 8000
```

### Scheme records

The idempotent synchronization script upserts the three current scheme records by stable `scheme_id` and does not create duplicate IDs:

```powershell
python sync_verified_schemes.py
```

This operation requires a working MongoDB connection. Scheme information is preliminary and must not be treated as an official eligibility decision.

### Frontend

From `frontend/`:

```powershell
npm install
npm run dev
```

Open `http://localhost:5173`.

## API endpoints

- `GET /` — API welcome response.
- `GET /api/health` — backend health response.
- `GET /api/info` — project metadata and supported languages.
- `GET /api/database` — MongoDB connection status.
- `GET /api/schemes?q=<text>` — scheme listing and text search.
- `POST /api/eligibility/assess-selected` — preliminary scheme-specific assessment.
- `POST /api/chat/` — grounded chatbot response with sources and schemes used.

Eligibility responses are preliminary. They do not guarantee eligibility, approval, payment, or application acceptance.

## Testing

Frontend checks:

```powershell
cd frontend
npm run lint
npm run build
```

Backend syntax and route checks can be run from the project root with the local virtual environment:

```powershell
.\backend\venv\Scripts\python.exe -m compileall -q backend\app
```

Manual browser testing should cover search, eligibility, chatbot languages, Document Assistance, empty/invalid inputs, backend outages, and desktop/mobile layouts.

## Security and repository hygiene

Secrets belong only in the local, ignored `backend/.env`. Do not paste API keys, MongoDB URIs, passwords, or provider responses containing sensitive values into source control. The root `.gitignore` excludes environment files, virtual environments, caches, `node_modules`, and Vite build output.
