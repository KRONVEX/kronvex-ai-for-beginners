<picture>
  <source media="(prefers-color-scheme: dark)" srcset="./assets/hero-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="./assets/hero-light.svg" />
  <img alt="KRONVEX AI For Beginners" src="./assets/hero-dark.svg" width="100%" />
</picture>

<p align="center">
  <strong>Apache-2.0 Interactive AI Engineering Academy &amp; Open-Source Curriculum</strong><br/>
  6 Unified Tracks · 24 Modules · 6 Live Zero-API-Key Browser Labs · Polyglot Python 3.15 / TypeScript / C# / Java · 6 Languages + Native Arabic RTL
</p>

---

## Why KRONVEX AI For Beginners?

Traditional beginner AI curricula suffer from three chronic friction points: they are scattered across 6–8 disconnected repositories, they require paid cloud billing keys on Lesson 2, and they only offer static walls of Markdown text.

**`kronvex-ai-for-beginners`** fixes all three in one clean-room **Apache-2.0** repository that runs **100% locally at \$0**:

- **One Unified Mastery Path (6 Tracks · 24 Modules):** From Perceptrons & Transformers to Hybrid BM25+Vector RAG, Autonomous Agents, **Code-Mode MCP (-98.4% schema tokens)**, Edge SLMs, Polyglot Production Code, 4-Layer AI Security, and Golden Evals.
- **6 Live Interactive Browser Labs (\$0 API Cost, Zero GPU):**
  1. **Subword Tokenizer & Multi-Provider Cost Lab** (English + Arabic UTF-8 tokens & USD pricing vs Local Ollama).
  2. **Interactive 2D Neural Perceptron Trainer** (live SVG decision boundary, BCE loss, gradient-descent stepping).
  3. **Hybrid RAG Sandbox (BM25 + 64-Dim Vector RRF)** with live custom document ingestion.
  4. **Code-Mode MCP Economics Simulator** (compare 5–300 classic schemas vs 2 Code-Mode tools).
  5. **4-Layer Red-Team Prompt-Injection & PII Arena** (live attack presets, secret redaction, random-UUID sandboxing).
  6. **Edge AI Quantization & VRAM Estimator** (`FP16`, `Q8_0`, `Q4_K_M` memory & hardware tiering).
- **Vendor-Neutral Polyglot Labs:** Same clean architecture in **Python 3.15** (0 external deps!), **TypeScript**, **C# (.NET 9)**, and **Java 21 (Spring AI)** — runs against local Ollama (`\$0`) or swaps to Gemini, Claude, or OpenAI.
- **First-Class 6-Language UI (`EN`, `العربية RTL`, `FR`, `ES`, `DE`, `ZH`)** + Interactive Quizzes + XP Progress Tracker + Downloadable Verified SVG Completion Certificate.

---

## 6-Track Learning Roadmap

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="./assets/roadmap-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="./assets/roadmap-light.svg" />
  <img alt="KRONVEX AI For Beginners 6-Track Roadmap" src="./assets/roadmap-dark.svg" width="100%" />
</picture>

| Track | Modules | GitHub Study Guide | Standalone Python 3.15 Lab |
| :---: | :--- | :--- | :--- |
| **01** | AI & Deep Learning Foundations (01–04) | [lessons/01-foundations.md](./lessons/01-foundations.md) | [01_neural_net_from_scratch.py](./labs/python/01_neural_net_from_scratch.py) |
| **02** | Generative AI, Prompting & Hybrid RAG (05–08) | [lessons/02-genai-hybrid-rag.md](./lessons/02-genai-hybrid-rag.md) | [02_hybrid_rag_rrf.py](./labs/python/02_hybrid_rag_rrf.py) |
| **03** | AI Agents, Context & Code-Mode MCP (09–12) | [lessons/03-agents-context-mcp.md](./lessons/03-agents-context-mcp.md) | [03_agent_guardrails_mcp.py](./labs/python/03_agent_guardrails_mcp.py) |
| **04** | Edge AI, SLMs & \$0 Sovereign Local AI (13–16) | [lessons/04-edge-slm-local.md](./lessons/04-edge-slm-local.md) | [04_edge_quantization_calc.py](./labs/python/04_edge_quantization_calc.py) |
| **05** | Polyglot Engineering: Python / TS / C# / Java (17–20) | [lessons/05-polyglot-engineering.md](./lessons/05-polyglot-engineering.md) | [labs/typescript](./labs/typescript/agent-quickstart.ts) · [labs/csharp](./labs/csharp/AgentQuickstart.cs) · [labs/java](./labs/java/SpringAiAgentQuickstart.java) |
| **06** | AI Security, Golden Evals & FinOps (21–24) | [lessons/06-security-evals-finops.md](./lessons/06-security-evals-finops.md) | [labs/python/tests/test_python_labs.py](./labs/python/tests/test_python_labs.py) |

---

## Quick Start (< 30 Seconds, \$0 API Keys)

### Launch the Interactive Web Academy
```bash
pnpm install
pnpm dev
```
Open **`http://localhost:5177/`** (also builds cleanly into `dist/` for free static hosting on Cloudflare Pages / GitHub Pages).

### Run Standalone Python 3.15 Labs (Zero `pip` Installs!)
```bash
python labs/python/01_neural_net_from_scratch.py
python labs/python/02_hybrid_rag_rrf.py
python labs/python/03_agent_guardrails_mcp.py
python labs/python/04_edge_quantization_calc.py
python -m unittest discover -s labs/python/tests -v
```

### Verify All Quality Gates
```bash
pnpm typecheck
pnpm test
pnpm test:py
pnpm build
```

---

## License & Ecosystem

Released under **Apache-2.0** by **Khalid Naami / [KRONVEX](https://kronvex.org)**.
Explore our open-source developer tools ([`kronvex-cli`](https://github.com/KRONVEX/kronvex-cli), [`kronvex-mcp`](https://github.com/KRONVEX/kronvex-mcp), [`kronvex-api`](https://github.com/KRONVEX/kronvex-api)) and 7 Apache-2.0 production templates on [github.com/KRONVEX](https://github.com/KRONVEX).
