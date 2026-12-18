from fastapi import APIRouter
from sqlalchemy import func

from app.database.db import SessionLocal, RequestLog

router = APIRouter()


@router.get("/metrics")
def get_metrics():

    db = SessionLocal()

    try:
        total_requests = db.query(RequestLog).count()

        total_hits = db.query(RequestLog).filter(
            RequestLog.cache_hit == True
        ).count()

        total_misses = total_requests - total_hits

        hit_rate = (
            (total_hits / total_requests) * 100
            if total_requests > 0 else 0
        )

        miss_rate = (
            (total_misses / total_requests) * 100
            if total_requests > 0 else 0
        )

        avg_latency = db.query(
            func.avg(RequestLog.latency_ms)
        ).scalar() or 0

        avg_hit_latency = db.query(
            func.avg(RequestLog.latency_ms)
        ).filter(
            RequestLog.cache_hit == True
        ).scalar() or 0

        avg_miss_latency = db.query(
            func.avg(RequestLog.latency_ms)
        ).filter(
            RequestLog.cache_hit == False
        ).scalar() or 0

        return {
            "total_requests": total_requests,
            "cache_hits": total_hits,
            "cache_misses": total_misses,
            "cache_hit_rate": round(hit_rate, 2),
            "cache_miss_rate": round(miss_rate, 2),
            "average_latency_ms": round(avg_latency, 2),
            "average_hit_latency_ms": round(avg_hit_latency, 2),
            "average_miss_latency_ms": round(avg_miss_latency, 2),
            "llm_calls_avoided": total_hits
        }

    finally:
        db.close()