---
name: kronvex-ai-for-beginners
description: Unified 6-track, 24-module interactive AI Engineering Academy & open-source curriculum (Foundations, GenAI & Hybrid RAG, Agents & Code-Mode MCP, Edge SLMs, Polyglot Python 3.15/TS/C#/Java, Security & Golden Evals — $0 local).
---

# KRONVEX AI For Beginners — Agent Skill Guide

Use this curriculum repository when teaching, scaffolding, or verifying clean-room AI engineering patterns without vendor lock-in.

## Tracks & Files
1. `lessons/01-foundations.md` + `labs/python/01_neural_net_from_scratch.py`
2. `lessons/02-genai-hybrid-rag.md` + `labs/python/02_hybrid_rag_rrf.py`
3. `lessons/03-agents-context-mcp.md` + `labs/python/03_agent_guardrails_mcp.py`
4. `lessons/04-edge-slm-local.md` + `labs/python/04_edge_quantization_calc.py`
5. `lessons/05-polyglot-engineering.md` + `labs/typescript/`, `labs/csharp/`, `labs/java/`
6. `lessons/06-security-evals-finops.md`

## Local Verification Commands
- `pnpm typecheck` — Strict TypeScript check
- `pnpm test` — Vitest unit tests across all 24 modules & 6 interactive lab engines
- `pnpm test:py` — Python 3.15 unittest suite for all 4 standalone Python labs
- `pnpm build` — Production Vite static build (Cloudflare Pages ready)
