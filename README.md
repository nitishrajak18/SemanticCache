
# SemanticCache 🚀

### Intelligent Semantic Caching Engine for LLM Applications

SemanticCache is a full-stack semantic caching system designed to reduce unnecessary Large Language Model (LLM) API calls, improve response times, and optimize API usage.

Instead of generating a new response for every incoming question, SemanticCache converts queries into vector embeddings and searches for semantically similar questions in its cache. If a sufficiently similar question already exists, the system returns the previously stored response without calling the LLM again.

## ✨ Features

- **Semantic Search:** Identifies similar questions using Sentence Transformers embeddings.
- **Vector Similarity Search:** Uses FAISS for fast and efficient similarity matching.
- **LLM Integration:** Generates responses using the Groq API when no suitable cache entry is found.
- **Intelligent Cache Retrieval:** Returns existing responses when similarity exceeds the configured threshold.
- **Cache Expiration:** Supports TTL (Time To Live) to expire old cached responses.
- **Persistent Storage:** Stores cached questions, answers, and request logs using SQLite.
- **Performance Analytics:** Tracks cache hits, misses, hit rate, and response latency.
- **Cache Management:** View, search, and delete stored cache records.
- **Interactive Dashboard:** Visualizes caching performance through a React dashboard.

## 🛠️ Tech Stack

| Category | Technologies |
|---|---|
| Frontend | React.js, Vite, Tailwind CSS |
| Backend | Python, FastAPI |
| Embeddings | Sentence Transformers |
| Embedding Model | all-MiniLM-L6-v2 |
| Vector Search | FAISS |
| Database | SQLite, SQLAlchemy |
| LLM Provider | Groq API |
| Charts | Recharts |
| HTTP Client | Axios |

## 🏗️ System Architecture

```text
                 User Query
                     |
                     v
              React Frontend
                     |
                     v
                FastAPI API
                     |
                     v
             Generate Embedding
                     |
                     v
                FAISS Search
                     |
             Similarity Matching
                     |
               +-----+-----+
               |           |
          Cache Hit     Cache Miss
               |           |
               v           v
         SQLite Fetch   Groq LLM API
               |           |
               |           v
               |      Generate Answer
               |           |
               |           v
               |      Store in SQLite
               |           |
               |       Store Vector
               |           |
               +-----+-----+
                     |
                     v
               Return Response
                     |
                     v
              React Frontend
```

## 📂 Project Structure

```text
SemanticCache/
│
├── app/
│   ├── database/
│   │   └── db.py
│   │
│   ├── routes/
│   │   ├── query.py
│   │   ├── metrics.py
│   │   └── cache.py
│   │
│   ├── services/
│   │   ├── embedding.py
│   │   ├── vector_store.py
│   │   ├── cache_service.py
│   │   └── llm_service.py
│   │
│   └── main.py
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── services/
│   │   ├── App.jsx
│   │   └── main.jsx
│   │
│   └── package.json
│
├── storage/
├── .env.example
├── .gitignore
├── requirements.txt
└── README.md
```

## ⚙️ Installation and Setup

### 1. Clone the Repository

```bash
git clone https://github.com/nitishrajak18/SemanticCache.git
cd SemanticCache
```

### 2. Backend Setup

Create a virtual environment:

**Windows:**

```powershell
python -m venv venv
venv\Scripts\activate
```

Install dependencies:

```bash
pip install -r requirements.txt
```

### 3. Configure Environment Variables

Create a `.env` file in the root directory:

```env
GROQ_API_KEY=your_groq_api_key
GROQ_MODEL=your_groq_model
```

Replace the placeholders with your actual Groq API credentials and an available model name.


## 🔗 API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/` | Welcome endpoint |
| GET | `/health` | Backend health check |
| POST | `/api/query` | Process a user query |
| GET | `/api/metrics` | Retrieve caching statistics |
| GET | `/api/cache` | Retrieve cached records |
| DELETE | `/api/cache` | Clear cached records |


## 📊 How Semantic Caching Works

1. The user submits a question through the frontend.
2. FastAPI receives the request.
3. Sentence Transformers converts the question into a 384-dimensional embedding.
4. FAISS searches for the most similar stored vector.
5. The system compares the similarity score against a configurable threshold.
6. If a suitable match is found, the stored answer is returned.
7. Otherwise, the Groq API generates a new response.
8. The new question, answer, and vector are stored for future requests.
9. Request statistics are recorded for analytics.

## 🎯 Key Benefits

- Reduces repeated LLM API calls.
- Improves response time for semantically similar queries.
- Helps optimize LLM API usage and costs.
- Provides measurable cache performance.
- Makes LLM applications more efficient.


⭐ If you find this project interesting, consider giving it a star!
