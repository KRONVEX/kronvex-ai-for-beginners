"""Track 2 Lab — Hybrid BM25 + 64-Dim Vector Cosine + Reciprocal Rank Fusion RAG (Pure Python 3.15)."""
from __future__ import annotations

import math
import re
from dataclasses import dataclass

VECTOR_DIM = 64

DOCS: list[tuple[str, str, str]] = [
    ("doc-transformer", "Transformers & Self-Attention", "Self-attention uses Query, Key, and Value matrices for parallel token context."),
    ("doc-hybrid-rag", "Hybrid RAG with RRF", "Combining BM25 lexical scores with vector cosine similarity via Reciprocal Rank Fusion k=60."),
    ("doc-mcp-codemode", "Code-Mode MCP", "Code Mode collapses 50 MCP tool schemas into 2 read-only tools saving 98.4 percent prompt tokens."),
    ("doc-edge-quant", "Edge AI Quantization", "Q4 GGUF quantization compresses an 8B model from 16 GB FP16 down to 4.8 GB for local Ollama."),
]


def tokenize(text: str) -> list[str]:
    return [t for t in re.findall(r"[\w-]+", text.lower()) if len(t) > 1]


def deterministic_embed(text: str) -> list[float]:
    vec = [0.0] * VECTOR_DIM
    for tok in tokenize(text):
        feats = [tok] + [tok[i : i + 3] for i in range(max(0, len(tok) - 2))]
        for feat in feats:
            h = 2166136261
            for ch in feat:
                h ^= ord(ch)
                h = (h * 16777619) & 0xFFFFFFFF
            idx = h % VECTOR_DIM
            vec[idx] += 1.0 if (h & 1) == 0 else -1.0
    norm = math.sqrt(sum(v * v for v in vec)) or 1.0
    return [v / norm for v in vec]


@dataclass
class Hit:
    doc_id: str
    title: str
    bm25: float
    cosine: float
    rrf: float


def hybrid_search(query: str, top_k: int = 3) -> list[Hit]:
    q_toks = tokenize(query)
    q_vec = deterministic_embed(query)
    n = len(DOCS)
    doc_toks = [tokenize(f"{title} {body}") for _, title, body in DOCS]
    avg_len = sum(len(t) for t in doc_toks) / max(1, n)

    df = {qt: sum(1 for dt in doc_toks if qt in dt) for qt in set(q_toks)}

    scored: list[tuple[str, str, float, float]] = []
    for (doc_id, title, body), toks in zip(DOCS, doc_toks):
        bm25 = 0.0
        for qt in q_toks:
            tf = toks.count(qt)
            if tf == 0:
                continue
            idf = math.log(1.0 + (n - df[qt] + 0.5) / (df[qt] + 0.5))
            bm25 += idf * ((tf * 2.5) / (tf + 1.5 * (0.25 + 0.75 * (len(toks) / avg_len))))
        d_vec = deterministic_embed(f"{title} {body}")
        cos = max(0.0, sum(a * b for a, b in zip(q_vec, d_vec)))
        scored.append((doc_id, title, bm25, cos))

    bm_rank = {d[0]: i + 1 for i, d in enumerate(sorted(scored, key=lambda x: x[2], reverse=True))}
    vec_rank = {d[0]: i + 1 for i, d in enumerate(sorted(scored, key=lambda x: x[3], reverse=True))}

    fused = [
        Hit(
            doc_id=d[0],
            title=d[1],
            bm25=round(d[2], 3),
            cosine=round(d[3], 3),
            rrf=round(1.0 / (60 + bm_rank[d[0]]) + 1.0 / (60 + vec_rank[d[0]]), 4),
        )
        for d in scored
    ]
    fused.sort(key=lambda h: h.rrf, reverse=True)
    return fused[:top_k]


if __name__ == "__main__":
    hits = hybrid_search("How does Code-Mode MCP save prompt tokens?")
    for idx, hit in enumerate(hits, start=1):
        print(f"[{idx}] {hit.doc_id} ({hit.title}) | BM25={hit.bm25} Cos={hit.cosine} RRF={hit.rrf}")
