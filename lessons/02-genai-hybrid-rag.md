# Track 2 · Generative AI, Prompting & Hybrid RAG (Modules 05–08)

> Part of **KRONVEX AI For Beginners** (Apache-2.0 · Zero API Keys Required)

## Modules Covered
5. **Subword Tokenization, Temperature & Decoding** — BPE token IDs, multilingual/Arabic token efficiency, and low-temperature determinism (`0.0–0.2`).
6. **Structured Prompting & Reasoning Effort** — Separating system instructions from untrusted user input, JSON Schema / Zod outputs, and 3-band effort routing.
7. **Vector Embeddings & Cosine Similarity** — L2-normalized semantic vectors, 300–600 token overlapping chunks, and `pgvector` HNSW indexes.
8. **Hybrid RAG (BM25 + Vector RRF) vs Fine-Tuning** — Fusing sparse keyword matching (BM25) with dense vector search via Reciprocal Rank Fusion (`k=60`) and inline `[1][2]` citations.

## Hands-On Lab (Python 3.15, Zero Dependencies)
```bash
python labs/python/02_hybrid_rag_rrf.py
```

Or launch the live **Tokenizer & Cost Lab** and **Hybrid RAG Sandbox** in the Web Academy (`http://localhost:5177/`).
