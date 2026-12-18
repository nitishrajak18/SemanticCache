
from fastapi import APIRouter, HTTPException
from pydantic import BaseModel, Field
from typing import Optional

from app.services.cache_service import process_query

router = APIRouter()


# Request schema
class QueryRequest(BaseModel):
    question: str = Field(
        ...,
        min_length=2,
        max_length=5000,
        description="User question"
    )


# Response schema
class QueryResponse(BaseModel):
    question: str
    answer: str
    cache_hit: bool
    similarity: Optional[float] = None
    matched_id: Optional[int] = None
    latency_ms: float


@router.post("/query", response_model=QueryResponse)
def query_endpoint(request: QueryRequest):

    try:
        result = process_query(request.question)

        return result

    except Exception as e:
        raise HTTPException(
            status_code=500,
            detail=f"Failed to process query: {str(e)}"
        )
