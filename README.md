<p align="center">
  <a href="https://kronvex.org">
    <picture>
      <source media="(prefers-color-scheme: dark)" srcset="./assets/hero-dark.svg" />
      <source media="(prefers-color-scheme: light)" srcset="./assets/hero-light.svg" />
      <img alt="KRONVEX AI For Beginners — Interactive 6-Track AI Engineering Academy" src="./assets/hero-dark.svg" width="100%" />
    </picture>
  </a>
</p>

<p align="center">
  <a href="https://github.com/KRONVEX/kronvex-ai-for-beginners/actions/workflows/ci.yml">
    <img src="https://img.shields.io/badge/CI-Typecheck%20%C2%B7%20Vitest%20%C2%B7%20Py3.15-22E53A?style=for-the-badge&logo=githubactions&logoColor=070B14" alt="CI Status" />
  </a>
  <img src="https://img.shields.io/badge/Curriculum-6%20Tracks%20%C2%B7%2024%20Modules-00D4FF?style=for-the-badge&labelColor=0A1424" alt="6 Tracks 24 Modules" />
  <img src="https://img.shields.io/badge/Live%20Labs-6%20Interactive%20%240-188AFF?style=for-the-badge&labelColor=0A1424" alt="6 Live $0 Labs" />
  <img src="https://img.shields.io/badge/Polyglot-Python%203.15%20%C2%B7%20TS%20%C2%B7%20C%23%20%C2%B7%20Java-FFE024?style=for-the-badge&labelColor=0A1424" alt="Polyglot Labs" />
  <img src="https://img.shields.io/badge/Languages-6%20%2B%20Native%20Arabic%20RTL-00B8A9?style=for-the-badge&labelColor=0A1424" alt="6 Languages + Arabic RTL" />
  <a href="LICENSE">
    <img src="https://img.shields.io/badge/License-Apache%202.0-FF2E4C?style=for-the-badge&labelColor=0A1424" alt="Apache-2.0 License" />
  </a>
</p>

<p align="center">
  <a href="#why-this-academy-exists"><b>Why KRONVEX</b></a> &nbsp;·&nbsp;
  <a href="#6-track-24-module-syllabus"><b>24-Module Syllabus</b></a> &nbsp;·&nbsp;
  <a href="#6-live-interactive-browser-labs-0-api-keys"><b>6 Live Labs</b></a> &nbsp;·&nbsp;
  <a href="#polyglot-production-code-one-pattern-4-languages"><b>Polyglot Labs</b></a> &nbsp;·&nbsp;
  <a href="#quick-start--30-seconds-0-cost"><b>Quick Start</b></a> &nbsp;·&nbsp;
  <a href="#quality-gates--architecture"><b>Quality Gates</b></a> &nbsp;·&nbsp;
  <a href="./SKILL.md"><b>SKILL.md</b></a> &nbsp;·&nbsp;
  <a href="./public/llms.txt"><b>llms.txt</b></a>
</p>

---

## Why This Academy Exists

Most beginner AI curricula were designed before modern agentic systems, local SLMs, and Model Context Protocol (MCP) existed—leaving learners stuck across disconnected repositories, paid cloud gates, and static Markdown text.

**`kronvex-ai-for-beginners`** is a clean-room, **Apache-2.0** interactive academy and standalone curriculum that takes you from **Perceptrons & Backpropagation** all the way to **Hybrid RAG, Code-Mode MCP (-98.4% tokens), Sovereign Edge SLMs, and 4-Layer AI Security**—running **100% locally at \$0** with zero credit cards or cloud lock-in.

| Dimension | Typical Static AI Courses | **KRONVEX AI For Beginners** |
| :--- | :--- | :--- |
| **Structure** | Split across 6–8 disconnected repos | **1 unified 6-track, 24-module mastery path** |
| **Cloud Lock-In** | Requires paid Azure/OpenAI keys on Lesson 2 | **100% vendor-neutral (`\$0` Ollama local + Gemini/Claude/OpenAI)** |
| **Learning Experience** | Static Markdown + outdated notebooks | **6 live 60fps in-browser interactive labs + quizzes + XP + SVG certificates** |
| **Modern 2026–2027 Stack** | Missing Code-Mode MCP, context engineering & Golden Evals | **Full Code-Mode MCP (-98.4% tokens), 4-layer AI firewall, Golden Eval CI & `pgvector` HNSW** |
| **Language Coverage** | Separate repos per language | **Side-by-side Python 3.15 (0 deps), TypeScript, C#/.NET 9 & Java 21 Spring AI** |
| **Arabic & Global UX** | Machine-translated RTL glitches | **First-class native Arabic RTL + EN, FR, ES, DE, ZH + Dark/Light optical UI** |
| **Bundle & Speed** | Heavy multi-MB frameworks | **34.9 kB gzip JS + 2.1 kB gzip CSS — instant static deploy on Cloudflare Pages** |

---

## 6-Track, 24-Module Syllabus

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="./assets/roadmap-dark.svg" />
    <source media="(prefers-color-scheme: light)" srcset="./assets/roadmap-light.svg" />
    <img alt="KRONVEX AI For Beginners 6-Track Learning Roadmap" src="./assets/roadmap-dark.svg" width="100%" />
  </picture>
</p>

| Track | Focus Area | Modules | GitHub Study Guide | Runnable Local Lab |
| :---: | :--- | :---: | :--- | :--- |
| **01** | **AI & Deep Learning Foundations** | `01 – 04` | [lessons/01-foundations.md](./lessons/01-foundations.md) | [01_neural_net_from_scratch.py](./labs/python/01_neural_net_from_scratch.py) |
| **02** | **Generative AI, Prompting & Hybrid RAG** | `05 – 08` | [lessons/02-genai-hybrid-rag.md](./lessons/02-genai-hybrid-rag.md) | [02_hybrid_rag_rrf.py](./labs/python/02_hybrid_rag_rrf.py) |
| **03** | **AI Agents, Context Engineering & Code-Mode MCP** | `09 – 12` | [lessons/03-agents-context-mcp.md](./lessons/03-agents-context-mcp.md) | [03_agent_guardrails_mcp.py](./labs/python/03_agent_guardrails_mcp.py) |
| **04** | **Edge AI, SLMs & \$0 Sovereign Local AI** | `13 – 16` | [lessons/04-edge-slm-local.md](./lessons/04-edge-slm-local.md) | [04_edge_quantization_calc.py](./labs/python/04_edge_quantization_calc.py) |
| **05** | **Polyglot Production Engineering** | `17 – 20` | [lessons/05-polyglot-engineering.md](./lessons/05-polyglot-engineering.md) | [TS](./labs/typescript/agent-quickstart.ts) · [C#](./labs/csharp/AgentQuickstart.cs) · [Java](./labs/java/SpringAiAgentQuickstart.java) |
| **06** | **AI Security, Golden Evals & FinOps** | `21 – 24` | [lessons/06-security-evals-finops.md](./lessons/06-security-evals-finops.md) | [test_python_labs.py](./labs/python/tests/test_python_labs.py) |

<details>
<summary><b>Click to expand the complete 24-Module Breakdown (EN &amp; AR · Duration · Interactive Lab)</b></summary>

| # | Track | Module Title | Interactive Lab | Est. Time |
| :-: | :--- | :--- | :---: | :---: |
| **01** | Foundations | Symbolic AI vs Neural Perceptrons | `Neural Net Trainer` | 15m |
| **02** | Foundations | Loss Functions, Gradients & Backpropagation | `Neural Net Trainer` | 20m |
| **03** | Foundations | Computer Vision: CNNs, ViTs & Multimodal Encoders | `Neural Net Trainer` | 20m |
| **04** | Foundations | Self-Attention & The Transformer Architecture | `Tokenizer & Cost` | 25m |
| **05** | GenAI & RAG | Subword Tokenization, Temperature & Decoding | `Tokenizer & Cost` | 15m |
| **06** | GenAI & RAG | Structured Prompting, JSON Schemas & Reasoning Effort | `Tokenizer & Cost` | 20m |
| **07** | GenAI & RAG | Vector Embeddings & Cosine Similarity | `Hybrid RAG (RRF)` | 20m |
| **08** | GenAI & RAG | Hybrid RAG (BM25 + Vector RRF) vs Fine-Tuning / LoRA | `Hybrid RAG (RRF)` | 25m |
| **09** | Agents & MCP | Tool Calling, ReAct Loops & Multi-Agent DAGs | `Code-Mode MCP` | 20m |
| **10** | Agents & MCP | Context Engineering & 3-Tier Agent Memory | `Tokenizer & Cost` | 20m |
| **11** | Agents & MCP | Model Context Protocol (MCP) & Code Mode (-98.4% Tokens) | `Code-Mode MCP` | 25m |
| **12** | Agents & MCP | Multi-Agent Orchestration, Browser Use & A2A Discovery | `Code-Mode MCP` | 20m |
| **13** | Edge SLMs | Small Language Models (SLMs): 1B to 32B Sweet Spot | `Edge Quant & VRAM` | 15m |
| **14** | Edge SLMs | Quantization Deep Dive: FP16 → Q8 → Q4 (GGUF & ONNX) | `Edge Quant & VRAM` | 20m |
| **15** | Edge SLMs | Sovereign Local AI: Ollama & In-Browser WebGPU | `Edge Quant & VRAM` | 20m |
| **16** | Edge SLMs | SLMOps: Hardware Tiering, Distillation & Benchmarks | `Edge Quant & VRAM` | 15m |
| **17** | Polyglot | Python 3.15 AI Engineering: Zero-Dep Patterns & Typing | `Hybrid RAG (RRF)` | 20m |
| **18** | Polyglot | TypeScript & Edge SSE Streaming (Hono / Next.js) | `Code-Mode MCP` | 20m |
| **19** | Polyglot | C# & .NET 9 AI Engineering (Vendor-Neutral `IChatClient`) | `Code-Mode MCP` | 15m |
| **20** | Polyglot | Java 21 & Spring AI: `ChatClient`, Advisors & MCP | `Hybrid RAG (RRF)` | 15m |
| **21** | Security & Evals | 4-Layer AI Firewall: Prompt Injection & PII Redaction | `Red-Team Firewall` | 20m |
| **22** | Security & Evals | Automated Golden Eval Suites & CI Regression Gates | `Red-Team Firewall` | 20m |
| **23** | Security & Evals | AI FinOps & ZeroBurn 3-Band Effort Routing | `Tokenizer & Cost` | 15m |
| **24** | Security & Evals | Shipping Sovereign AI: Docker, `pgvector` & Low-Code Bridges | `Edge Quant & VRAM` | 20m |

</details>

---

## 6 Live Interactive Browser Labs (\$0 API Keys)

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="./assets/labs-showcase-dark.svg" />
    <source media="(prefers-color-scheme: light)" srcset="./assets/labs-showcase-light.svg" />
    <img alt="KRONVEX AI For Beginners 6 Live Interactive Browser Labs" src="./assets/labs-showcase-dark.svg" width="100%" />
  </picture>
</p>

Every lab runs deterministically inside the browser using pure TypeScript (`src/engines/labs.ts`) with **zero external API keys, zero GPU, and instant feedback**:

1. **Subword Tokenizer & Cost Lab (`EN + AR`)** — Inspect subword chunks and compare USD cost per 1,000 calls across `gemini-2.5-flash-lite`, `gemini-2.5-flash`, `gpt-4o-mini`, `claude-3.7-sonnet`, and **Local Ollama (`\$0.0000`)**.
2. **Interactive 2D Neural Perceptron Trainer** — Step 1 or +25 gradient-descent epochs, slide learning rate live, and watch the dashed cyan decision boundary separate points while BCE loss drops toward zero.
3. **Hybrid RAG Sandbox (BM25 + 64-Dim Vector RRF)** — Ingest your own custom documents live and compare sparse `BM25`, dense `Cosine`, and fused `RRF (k=60)` scores side by side.
4. **Code-Mode MCP Economics Simulator** — Slide connected tools from `5` to `300` and see real token & monthly USD savings collapsing classic JSON schemas into 2 tools (`~650` tokens).
5. **4-Layer Red-Team Prompt-Injection & PII Arena** — Launch 1-click prompt-injection, tool-smuggling, and secret-leak payloads (`sk_live_...`, credit cards, emails) and inspect Layer-2 redaction + Layer-3 random-UUID `<untrusted-data-...>` sandboxing.
6. **Edge AI Quantization & Hardware Tier Estimator** — Configure model size (`1B–70B`), precision (`FP16`, `Q8_0`, `Q4_K_M`), and context window (`2K–128K`) to compute exact weight GB, KV-cache GB, device tier, and estimated `tokens/sec`.
7. **Verified SVG Completion Certificate** — Complete module quizzes to earn XP (`2,400 XP` max, persisted locally) and download a crisp dark-optical SVG certificate bearing your name and deterministic verification ID (`KVX-AI-...`).

---

## Polyglot Production Code: One Pattern, 4 Languages

All examples target standard local **Ollama (`http://127.0.0.1:11434`, \$0)** and swap cleanly to Gemini, Claude, or OpenAI without vendor lock-in:

<table>
  <tr>
    <td width="50%" valign="top">
      <b>Python 3.15 (Zero Dependencies)</b>
      <pre lang="python">import json, urllib.request

payload = json.dumps({
    "model": "llama3.2:8b",
    "messages": [{"role": "user", "content": "Explain RRF RAG."}],
    "temperature": 0.2,
}).encode()

req = urllib.request.Request(
    "http://127.0.0.1:11434/v1/chat/completions",
    data=payload,
    headers={"Content-Type": "application/json"},
)
with urllib.request.urlopen(req, timeout=15) as r:
    print(json.loads(r.read())["choices"][0]["message"]["content"])</pre>
    </td>
    <td width="50%" valign="top">
      <b>TypeScript (Node 22+ / Edge)</b>
      <pre lang="ts">const res = await fetch('http://127.0.0.1:11434/v1/chat/completions', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    model: 'llama3.2:8b',
    temperature: 0.2,
    messages: [{ role: 'user', content: 'Explain RRF RAG.' }],
  }),
});
const data = await res.json();
console.log(data.choices[0]?.message.content);</pre>
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <b>C# / .NET 9 (<code>Microsoft.Extensions.AI</code>)</b>
      <pre lang="csharp">using Microsoft.Extensions.AI;

IChatClient client = new OllamaChatClient(
    new Uri("http://127.0.0.1:11434"), "llama3.2:8b");

var reply = await client.GetResponseAsync("Explain RRF RAG.");
Console.WriteLine(reply.Text);</pre>
    </td>
    <td width="50%" valign="top">
      <b>Java 21 / Spring AI (<code>ChatClient</code>)</b>
      <pre lang="java">ChatClient chatClient = ChatClient.builder(ollamaModel).build();
String answer = chatClient.prompt()
    .user("Explain RRF RAG.")
    .call()
    .content();
System.out.println(answer);</pre>
    </td>
  </tr>
</table>

---

## Quick Start (< 30 Seconds, \$0 Cost)

### 1. Launch the Interactive Web Academy
```bash
git clone https://github.com/KRONVEX/kronvex-ai-for-beginners.git
cd kronvex-ai-for-beginners
pnpm install
pnpm dev
```
Open **`http://localhost:5177/`** (switch between `EN`, `العربية RTL`, `FR`, `ES`, `DE`, `ZH`, and Dark/Light themes).

### 2. Run Standalone Python 3.15 Zero-Dependency Labs (No `pip install` Needed!)
```bash
python labs/python/01_neural_net_from_scratch.py
python labs/python/02_hybrid_rag_rrf.py
python labs/python/03_agent_guardrails_mcp.py
python labs/python/04_edge_quantization_calc.py
python -m unittest discover -s labs/python/tests -v
```

### 3. Deploy Free Static Hosting (Cloudflare Pages / GitHub Pages)
```bash
pnpm build   # Outputs ultra-fast 34.9 kB gzip static bundle into dist/
```
Point Cloudflare Pages / Netlify / Vercel to `dist/` with build command `pnpm build` — zero backend servers required.

---

## Quality Gates & Architecture

```text
kronvex-ai-for-beginners/
├── lessons/                 # 6 GitHub-readable Markdown track study guides
├── labs/
│   ├── python/              # 4 standalone Python 3.15 zero-dep labs + unittest suite
│   ├── typescript/          # Vendor-neutral TypeScript OpenAI-compatible client
│   ├── csharp/              # Vendor-neutral .NET 9 IChatClient example
│   └── java/                # Vendor-neutral Java 21 Spring AI example
├── src/
│   ├── data/                # 24 bilingual EN/AR modules + 6-language UI i18n
│   ├── engines/labs.ts      # Deterministic engines for all 6 live browser labs
│   ├── certificate.ts       # XML-safe KRONVEX SVG completion certificate generator
│   ├── styles.css           # OptixZero optical theme + CSS linear() spring physics
│   └── main.ts              # Zero-framework 60fps interactive web academy
├── public/llms.txt          # Machine-readable LLM curriculum index
├── SKILL.md                 # AI coding agent skill descriptor
├── tests/academy.test.ts    # Vitest suite covering all 24 modules & 6 lab engines
└── .github/workflows/ci.yml # Pinned-SHA CI running TS, Vitest, Python & Vite build
```

| Quality Gate | Command | Verified Result |
| :--- | :--- | :--- |
| **Strict TypeScript** | `pnpm typecheck` | `0` errors (`strict`, `noUncheckedIndexedAccess`) |
| **TypeScript Unit Suite** | `pnpm test` | `7 / 7 PASS` (all 24 modules, 6 labs, 6 languages, SVG cert) |
| **Python 3.15 Lab Suite** | `pnpm test:py` | `4 / 4 PASS` (`0` external pip deps, `45ms`) |
| **Production Build** | `pnpm build` | `34.93 kB` gzip JS + `2.13 kB` gzip CSS (`171ms`) |
| **InfraPulse CI Audit** | `infrapulse scan` | **`100 / 100 Grade A`** (pinned SHAs, least-privilege permissions) |
| **Secret Leak Audit** | `kronvex scan` | **`0` findings** across all files |

---

## KRONVEX Open-Source Ecosystem & Sponsorship

Maintained by **[Khalid Naami (@khalid-naami)](https://github.com/khalid-naami)** and **[KRONVEX](https://kronvex.org)** under the **Apache-2.0 License**.

- **Core Developer Tools:** [`kronvex-cli`](https://github.com/KRONVEX/kronvex-cli) · [`kronvex-mcp`](https://github.com/KRONVEX/kronvex-mcp) (`https://mcp.kronvex.org/mcp`) · [`kronvex-api`](https://github.com/KRONVEX/kronvex-api)
- **7 Production Templates:** [github.com/KRONVEX](https://github.com/KRONVEX) (`saas`, `web`, `desktop`, `mobile`, `cloud`, `ai`, `ui`)
- **Support Independent Open Source:** [Sponsor KRONVEX on GitHub](https://github.com/sponsors/KRONVEX) · [research@kronvex.org](mailto:research@kronvex.org)
