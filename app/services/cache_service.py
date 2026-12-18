
import time
from datetime import datetime, timedelta, timezone

from app.services.embedding import generate_embedding
from app.services.vector_store import VectorStore
from app.services.llm_service import generate_response

from app.database.db import SessionLocal, CachedResponse, RequestLog


# Configuration
SIMILARITY_THRESHOLD = 0.75
CACHE_TTL_HOURS = 24


# Initialize FAISS
vector_db = VectorStore()
vector_db.load_index()


def log_request(db, question, cache_hit, similarity, matched_id, latency_ms):
    log = RequestLog(
        question=question,
        cache_hit=cache_hit,
        similarity=similarity,
        matched_id=matched_id,
        latency_ms=latency_ms
    )

    db.add(log)
    db.commit()


def process_query(question: str):

    start_time = time.perf_counter()
    db = SessionLocal()

    try:
        # STEP 1: Generate embedding
        embedding = generate_embedding(question)

        # STEP 2: Search FAISS
        results = vector_db.search(embedding, top_k=1)

        # STEP 3: Check for cache HIT
        if results:

            best_match = results[0]

            similarity = best_match["similarity"]
            matched_id = best_match["id"]

            if similarity >= SIMILARITY_THRESHOLD:

                # Fetch answer from SQLite
                cached_record = db.query(CachedResponse).filter(
                    CachedResponse.id == matched_id
                ).first()

                if cached_record:

                    # Check expiration
                    now = datetime.now(timezone.utc)
                    expires_at = cached_record.expires_at

                    # SQLite may return a naive datetime
                    if expires_at and expires_at.tzinfo is None:
                        expires_at = expires_at.replace(
                            tzinfo=timezone.utc
                        )

                    if expires_at is None or expires_at > now:

                        latency = round(
                            (time.perf_counter() - start_time) * 1000,
                            2
                        )

                        # Log cache HIT
                        log_request(
                            db,
                            question,
                            True,
                            similarity,
                            matched_id,
                            latency
                        )

                        return {
                            "question": question,
                            "answer": cached_record.answer,
                            "cache_hit": True,
                            "similarity": similarity,
                            "matched_id": matched_id,
                            "latency_ms": latency
                        }

        # STEP 4: Cache MISS - Call Groq
        answer = generate_response(question)

        # STEP 5: Store response in SQLite
        new_record = CachedResponse(
            question=question,
            answer=answer,
            model="Groq",
            expires_at=datetime.now(timezone.utc)
            + timedelta(hours=CACHE_TTL_HOURS)
        )

        db.add(new_record)
        db.commit()
        db.refresh(new_record)

        # STEP 6: Store embedding in FAISS
        vector_db.add_vector(
            embedding,
            new_record.id
        )

        # Persist FAISS index
        vector_db.save_index()

        # Calculate latency
        latency = round(
            (time.perf_counter() - start_time) * 1000,
            2
        )

        # Log cache MISS
        log_request(
            db,
            question,
            False,
            None,
            None,
            latency
        )

        return {
            "question": question,
            "answer": answer,
            "cache_hit": False,
            "similarity": None,
            "matched_id": None,
            "latency_ms": latency
        }

    except Exception:
        db.rollback()
        raise

    finally:
        db.close()
