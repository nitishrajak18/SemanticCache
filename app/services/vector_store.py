
import faiss
import numpy as np
import os


class VectorStore:

    def __init__(self, dimension=384):

        self.dimension = dimension

        # Inner product on normalized vectors = cosine similarity
        base_index = faiss.IndexFlatIP(dimension)

        # Allows us to store our own IDs
        self.index = faiss.IndexIDMap2(base_index)

    def add_vector(self, vector, vector_id):

        # Convert embedding into NumPy float32
        vector = np.array(
            [vector],
            dtype=np.float32
        )

        # Add vector with its unique ID
        ids = np.array([vector_id], dtype=np.int64)

        self.index.add_with_ids(vector, ids)

    def search(self, vector, top_k=1):


        if self.index.ntotal == 0:
            return None

        vector = np.array(
            [vector],
            dtype=np.float32
        )

        scores, ids = self.index.search(vector, top_k)

        results = []

        for score, vector_id in zip(scores[0], ids[0]):

            if vector_id == -1:
                continue

            results.append({
                "id": int(vector_id),
                "similarity": float(score)
            })

        return results
   
    def reset(self):
      """Remove all vectors and create an empty FAISS index."""
      base_index = faiss.IndexFlatIP(self.dimension)
      self.index = faiss.IndexIDMap2(base_index)

    def save_index(self, path="storage/faiss_index.bin"):

        os.makedirs(os.path.dirname(path), exist_ok=True)

        faiss.write_index(self.index, path)

    def load_index(self, path="storage/faiss_index.bin"):

        if os.path.exists(path):
            self.index = faiss.read_index(path)
