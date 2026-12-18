
from fastapi import APIRouter, HTTPException, Query

from app.database.db import SessionLocal, CachedResponse
from app.services.cache_service import vector_db

router = APIRouter()


# GET /api/cache
@router.get("/cache")
def get_cached_records(
    limit: int = Query(default=100, ge=1, le=500),
    offset: int = Query(default=0, ge=0)
):
    db = SessionLocal()

    try:
        total_records = db.query(CachedResponse).count()

        records = (
            db.query(CachedResponse)
            .order_by(CachedResponse.created_at.desc())
            .offset(offset)
            .limit(limit)
            .all()
        )

        return {
            "total_records": total_records,
            "limit": limit,
            "offset": offset,
            "records": [
                {
                    "id": record.id,
                    "question": record.question,
                    "answer": record.answer,
                    "model": record.model,
                    "created_at": record.created_at,
                    "expires_at": record.expires_at
                }
                for record in records
            ]
        }

    finally:
        db.close()


# DELETE /api/cache
@router.delete("/cache")
def clear_cache():
    db = SessionLocal()

    try:
        # Delete cached answers from SQLite
        db.query(CachedResponse).delete(
            synchronize_session=False
        )
        db.commit()

        # Reset FAISS vector index
        vector_db.reset()

        # Save the empty index to disk
        vector_db.save_index()

        return {
            "message": "Cache cleared successfully",
            "cache_records_deleted": True,
            "faiss_index_reset": True
        }

    except Exception:
        db.rollback()
        raise HTTPException(
            status_code=500,
            detail="Failed to clear cache"
        )

    finally:
        db.close()
