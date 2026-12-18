
from fastapi import FastAPI
from contextlib import asynccontextmanager

from app.database.db import init_db
from app.routes.metrics import router as metrics_router
from app.routes.cache import router as cache_router
from app.routes.query import router as query_router

from fastapi.middleware.cors import CORSMiddleware


@asynccontextmanager
async def lifespan(app: FastAPI):

    # Initialize SQLite database
    init_db()

    yield

    # Application shutdown logic can go here


app = FastAPI(
    title="SemanticCache API",
    description="Intelligent semantic caching engine for LLM applications",
    version="1.0.0",
    lifespan=lifespan
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


# Register query routes
app.include_router(
    query_router,
    prefix="/api",
    tags=["Semantic Cache"]
)
app.include_router(
    metrics_router,
    prefix="/api",
    tags=["Metrics"]
)
app.include_router(
    cache_router,
    prefix="/api",
    tags=["Cache Management"]
)


@app.get("/")
def home():
    return {
        "message": "Welcome to SemanticCache API",
        "status": "running"
    }


@app.get("/health")
def health():
    return {
        "status": "healthy"
    }
