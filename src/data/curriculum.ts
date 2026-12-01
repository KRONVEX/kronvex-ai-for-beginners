export type TrackId = 'foundations' | 'genai-rag' | 'agents-mcp' | 'edge-slm' | 'polyglot' | 'security-evals';
export type LabId = 'tokenizer' | 'neuralnet' | 'rag' | 'mcp' | 'redteam' | 'edge';

export interface TrackMeta {
  id: TrackId;
  order: number;
  badgeColor: string;
  en: string;
  ar: string;
  descEn: string;
  descAr: string;
  lessonFile: string;
}

export interface ModuleLesson {
  id: string;
  number: number;
  trackId: TrackId;
  labId: LabId;
  durationMin: number;
  en: {
    title: string;
    summary: string;
    takeaways: string[];
  };
  ar: {
    title: string;
    summary: string;
    takeaways: string[];
  };
  code: {
    python: string;
    typescript: string;
    csharp: string;
    java: string;
  };
  quiz: {
    questionEn: string;
    questionAr: string;
    optionsEn: string[];
    optionsAr: string[];
    correctIndex: number;
    explanationEn: string;
    explanationAr: string;
  };
}

export const TRACKS: TrackMeta[] = [
  {
    id: 'foundations',
    order: 1,
    badgeColor: '#00D4FF',
    en: 'Track 1 · AI & Deep Learning Foundations',
    ar: 'المسار 1 · أسس الذكاء الاصطناعي والتعلم العميق',
    descEn: 'Perceptrons, backpropagation, computer vision, embeddings & Transformer self-attention.',
    descAr: 'الشبكات العصبية من الصفر، الانتشار العكسي، الرؤية الحاسوبية، وآلية الانتباه Transformers.',
    lessonFile: 'lessons/01-foundations.md',
  },
  {
    id: 'genai-rag',
    order: 2,
    badgeColor: '#188AFF',
    en: 'Track 2 · Generative AI, Prompting & Hybrid RAG',
    ar: 'المسار 2 · الذكاء التوليدي وهندسة الأوامر و Hybrid RAG',
    descEn: 'Tokenization, structured prompting, BM25 + Vector RRF search, citations & LoRA vs RAG.',
    descAr: 'التوكنات، هندسة الأوامر، البحث الهجين BM25+متجهات مع الاستشهادات، ومتى تختار RAG أو Fine-Tuning.',
    lessonFile: 'lessons/02-genai-hybrid-rag.md',
  },
  {
    id: 'agents-mcp',
    order: 3,
    badgeColor: '#22E53A',
    en: 'Track 3 · AI Agents, Context & Code-Mode MCP',
    ar: 'المسار 3 · الوكلاء المستقلون وهندسة السياق و Code-Mode MCP',
    descEn: 'Tool calling, ReAct/DAG planning, memory, Model Context Protocol (-98.4% tokens) & A2A.',
    descAr: 'استدعاء الأدوات، التخطيط المتعدد، الذاكرة، بروتوكول MCP بوضع Code Mode، ووكلاء المتصفح.',
    lessonFile: 'lessons/03-agents-context-mcp.md',
  },
  {
    id: 'edge-slm',
    order: 4,
    badgeColor: '#FFE024',
    en: 'Track 4 · Edge AI, SLMs & $0 Sovereign Local AI',
    ar: 'المسار 4 · Edge AI والنماذج المحلية المجانية ($0)',
    descEn: 'Small Language Models (1B–32B), INT4/GGUF/ONNX quantization, Ollama & WebGPU.',
    descAr: 'النماذج الصغيرة SLMs، التكميم Q4/GGUF/ONNX، والتشغيل المحلي السيادي بـ $0 عبر Ollama و WebGPU.',
    lessonFile: 'lessons/04-edge-slm-local.md',
  },
  {
    id: 'polyglot',
    order: 5,
    badgeColor: '#00B8A9',
    en: 'Track 5 · Polyglot Engineering (Python 3.15 / TS / C# / Java)',
    ar: 'المسار 5 · الهندسة متعددة اللغات (Python 3.15 / TS / C# / Java)',
    descEn: 'One vendor-neutral AI pattern implemented cleanly across 4 production ecosystems.',
    descAr: 'نفس أنماط الإنتاج مطبّقة بلغات Python 3.15 و TypeScript و C#/.NET و Java/Spring AI بلا قيود سحابية.',
    lessonFile: 'lessons/05-polyglot-engineering.md',
  },
  {
    id: 'security-evals',
    order: 6,
    badgeColor: '#FF2E4C',
    en: 'Track 6 · AI Security, Golden Evals & FinOps',
    ar: 'المسار 6 · أمان الذكاء الاصطناعي والتقييم الآلي و FinOps',
    descEn: '4-layer prompt-injection & PII firewall, CI Golden Eval gates, token FinOps & shipping.',
    descAr: 'جدار حماية من 4 طبقات، بوابات التقييم الآلي CI Evals، خفض تكاليف التوكنات، والنشر الإنتاجي.',
    lessonFile: 'lessons/06-security-evals-finops.md',
  },
];

const POLYGLOT_SNIPPET = (topic: string) => ({
  python: `# Python 3.15 — Vendor-neutral ${topic} (works with Ollama $0 / Gemini / OpenAI)
import json, urllib.request

payload = json.dumps({
    "model": "llama3.2:8b",
    "messages": [{"role": "user", "content": "Explain ${topic} in 2 concise sentences."}],
    "temperature": 0.2,
}).encode()

req = urllib.request.Request(
    "http://127.0.0.1:11434/v1/chat/completions",
    data=payload,
    headers={"Content-Type": "application/json"},
)
with urllib.request.urlopen(req, timeout=15) as res:
    print(json.loads(res.read())["choices"][0]["message"]["content"])`,
  typescript: `// TypeScript (Node 22+) — Vendor-neutral ${topic}
const res = await fetch('http://127.0.0.1:11434/v1/chat/completions', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    model: 'llama3.2:8b',
    messages: [{ role: 'user', content: 'Explain ${topic} concisely.' }],
  }),
});
const data = (await res.json()) as { choices: Array<{ message: { content: string } }> };
console.log(data.choices[0]?.message.content);`,
  csharp: `// C# (.NET 9) — Vendor-neutral ${topic} via Microsoft.Extensions.AI
using Microsoft.Extensions.AI;
IChatClient client = new OllamaChatClient(new Uri("http://127.0.0.1:11434"), "llama3.2:8b");
var reply = await client.GetResponseAsync("Explain ${topic} concisely.");
Console.WriteLine(reply.Text);`,
  java: `// Java 21 + Spring AI — Vendor-neutral ${topic}
ChatClient chatClient = ChatClient.builder(ollamaChatModel).build();
String answer = chatClient.prompt()
    .user("Explain ${topic} concisely.")
    .call()
    .content();
System.out.println(answer);`,
});

interface ModuleSeed {
  id: string;
  trackId: TrackId;
  labId: LabId;
  durationMin: number;
  enTitle: string;
  arTitle: string;
  enSummary: string;
  arSummary: string;
  enTakeaways: string[];
  arTakeaways: string[];
  qEn: string;
  qAr: string;
  optsEn: string[];
  optsAr: string[];
  correct: number;
  expEn: string;
  expAr: string;
}

const SEEDS: ModuleSeed[] = [
  // TRACK 1: FOUNDATIONS
  {
    id: 'm01-perceptrons',
    trackId: 'foundations',
    labId: 'neuralnet',
    durationMin: 15,
    enTitle: 'Symbolic AI vs Neural Perceptrons',
    arTitle: 'الذكاء الرمزي مقابل الشبكات العصبية (Perceptron)',
    enSummary: 'How AI evolved from hand-coded logic rules to learnable weighted neurons separating real-world data.',
    arSummary: 'كيف تطوّر الذكاء الاصطناعي من قواعد منطقية يدوية إلى خلايا عصبية تتعلم الأوزان من البيانات.',
    enTakeaways: ['Symbolic systems excel at deterministic rules; neural nets learn fuzzy patterns.', 'A perceptron computes sigmoid(w1*x1 + w2*x2 + b).', 'Decision boundaries rotate and shift as weights update.'],
    arTakeaways: ['الذكاء الرمزي يتقن القواعد الصارمة، بينما تتعلم الشبكات العصبية الأنماط من الأمثلة.', 'الخلية العصبية تحسب sigmoid(w1*x1 + w2*x2 + b).', 'حد القرار يتحرك تدريجياً مع كل تحديث للأوزان.'],
    qEn: 'What does a single binary perceptron learn during training?',
    qAr: 'ما الذي تتعلمه الخلية العصبية الثنائية (Perceptron) أثناء التدريب؟',
    optsEn: ['Weights and bias defining a decision boundary', 'A hardcoded SQL table of answers', 'Only random noise'],
    optsAr: ['الأوزان والانحياز (Weights & Bias) التي تحدد خط الفصل', 'جدول SQL ثابت للإجابات', 'ضوضاء عشوائية فقط'],
    correct: 0,
    expEn: 'Training adjusts weights and bias to minimize classification loss.',
    expAr: 'التدريب يضبط الأوزان والانحياز لتقليل دالة الخسارة ورفع الدقة.',
  },
  {
    id: 'm02-backprop',
    trackId: 'foundations',
    labId: 'neuralnet',
    durationMin: 20,
    enTitle: 'Loss Functions, Gradients & Backpropagation',
    arTitle: 'دوال الخسارة والانحدار التدريجي و Backpropagation',
    enSummary: 'Step through how chain-rule derivatives propagate error backward to update multi-layer networks.',
    arSummary: 'كيف تنتقل إشارة الخطأ للخلف عبر قاعدة السلسلة لتحديث أوزان الطبقات العميقة بدقة.',
    enTakeaways: ['Cross-entropy loss penalizes confident wrong predictions heavily.', 'Learning rate controls step size: too high diverges, too low stalls.', 'Mini-batch SGD balances gradient stability and speed.'],
    arTakeaways: ['دالة Cross-Entropy تعاقب التوقعات الخاطئة ذات الثقة العالية بقوة.', 'معدل التعلم يتحكم بحجم الخطوة: المرتفع جداً يتشتت والمنخفض جداً يبطؤ.', 'التدريب بدفعات صغيرة (Mini-Batch) يوازن بين السرعة والاستقرار.'],
    qEn: 'What happens if the learning rate is set far too high?',
    qAr: 'ماذا يحدث إذا كان معدل التعلم (Learning Rate) مرتفعاً جداً؟',
    optsEn: ['Weights overshoot the minimum and loss diverges', 'Training always converges instantaneously', 'Model parameters shrink to zero bytes'],
    optsAr: ['تتجاوز الأوزان نقطة القاع وتتشتت الخسارة بدلاً من التحسن', 'يصل النموذج للدقة 100% فوراً دائماً', 'يتقلص حجم النموذج لصفر بايت'],
    correct: 0,
    expEn: 'Excessively large gradient steps bounce across the loss valley instead of settling.',
    expAr: 'الخطوات الكبيرة تقفز فوق قاع الخسارة فتتذبذب أو تنفجر.',
  },
  {
    id: 'm03-vision-cnn',
    trackId: 'foundations',
    labId: 'neuralnet',
    durationMin: 20,
    enTitle: 'Computer Vision: CNNs, ViTs & Multimodal Encoders',
    arTitle: 'الرؤية الحاسوبية: CNNs و Vision Transformers',
    enSummary: 'From convolutional edge filters and transfer learning to modern patch-based Vision Transformers.',
    arSummary: 'من مرشحات الحواف الالتفافية والتعلم النقلي إلى نماذج Vision Transformers متعددة الوسائط.',
    enTakeaways: ['Early CNN layers detect edges/textures; deep layers compose objects.', 'Vision Transformers split images into 16x16 patches as tokens.', 'Transfer learning reuses pretrained weights on small datasets.'],
    arTakeaways: ['الطبقات الأولى تلتقط الحواف، والطبقات العميقة تتعرف على الأجسام الكاملة.', 'نماذج ViT تقسم الصورة إلى رقع 16×16 وتعاملها كـ Tokens.', 'التعلم النقلي يوفر 95% من تكلفة التدريب على البيانات الصغيرة.'],
    qEn: 'How does a Vision Transformer (ViT) feed an image into self-attention?',
    qAr: 'كيف يُدخل نموذج Vision Transformer الصورة إلى طبقة الانتباه؟',
    optsEn: ['Splits the image into fixed-size patches embedded as token vectors', 'Converts the image into a single integer', 'Reads only the filename'],
    optsAr: ['يقسم الصورة إلى رقع ثابتة ويحوّل كل رقعة إلى متجه Token', 'يحوّل الصورة لرقم صحيح واحد', 'يقرأ اسم الملف فقط'],
    correct: 0,
    expEn: 'ViT flattens image patches into linear embeddings plus positional encodings.',
    expAr: 'يقسم ViT الصورة إلى رقع متساوية ويضيف لها ترميز الموضع.',
  },
  {
    id: 'm04-transformers',
    trackId: 'foundations',
    labId: 'tokenizer',
    durationMin: 25,
    enTitle: 'Self-Attention & The Transformer Architecture',
    arTitle: 'آلية الانتباه الذاتي ومعمارية Transformer',
    enSummary: 'Understand Query/Key/Value attention, positional encodings (RoPE), and why Transformers replaced RNNs.',
    arSummary: 'فهم مصفوفات Query/Key/Value وترميز المواضع RoPE ولماذا تفوقت Transformers على RNNs.',
    enTakeaways: ['Self-attention processes all tokens in parallel instead of sequentially.', 'Attention(Q,K,V) = softmax(Q·K^T / sqrt(d_k)) · V.', 'KV-cache stores past Keys/Values so generation stays O(N) per token.'],
    arTakeaways: ['الانتباه الذاتي يعالج كل التوكنات بالتوازي مما سرّع التدريب أضعافاً.', 'المعادلة الجوهرية هي softmax(Q·K^T / sqrt(d_k)) · V.', 'ذاكرة KV-Cache تخزن المفاتيح والقيم السابقة لتسريع التوليد.'],
    qEn: 'Why did Transformers overtake RNNs for large language models?',
    qAr: 'لماذا تفوّقت معمارية Transformer على شبكات RNN في النماذج اللغوية الضخمة؟',
    optsEn: ['Parallel token training and direct long-range attention connections', 'Transformers use zero matrix multiplications', 'RNNs cannot process text'],
    optsAr: ['تدريب متوازٍ لجميع التوكنات مع ربط مباشر للمعاني البعيدة داخل النص', 'لأن Transformers لا تستخدم ضرب المصفوفات', 'لأن RNN لا تقبل النصوص'],
    correct: 0,
    expEn: 'Parallelism on GPUs and direct attention paths unlocked massive scaling.',
    expAr: 'التوازي على البطاقات الرسومية وحل مشكلة تلاشي التدرج مكّنا من التدريب الضخم.',
  },

  // TRACK 2: GENAI & HYBRID RAG
  {
    id: 'm05-tokenization',
    trackId: 'genai-rag',
    labId: 'tokenizer',
    durationMin: 15,
    enTitle: 'Subword Tokenization, Temperature & Decoding',
    arTitle: 'تقطيع التوكنات (BPE) والحرارة وطرق التوليد',
    enSummary: 'Why LLMs see token IDs instead of words, why Arabic/code token ratios differ, and how temperature/top-p work.',
    arSummary: 'كيف تقرأ النماذج النص كـ Token IDs، ولماذا يختلف عدد التوكنات بين العربية والإنجليزية، وكيف تضبط Temperature.',
    enTakeaways: ['LLMs predict the next token probability distribution, not full sentences.', 'Non-Latin scripts often consume 1.5x–2.5x more tokens per word.', 'Use low temperature (0.0–0.2) for extraction/code and higher for creative writing.'],
    arTakeaways: ['النموذج يتوقع التوكن التالي احتمالياً وليس الجملة دفعة واحدة.', 'النصوص العربية قد تستهلك توكنات أكثر من الإنجليزية مما يؤثر على التكلفة والسرعة.', 'استخدم Temperature منخفضة (0.0–0.2) للبرمجة والبيانات الدقيقة.'],
    qEn: 'Which temperature setting is best for deterministic JSON extraction or coding?',
    qAr: 'أي قيمة لـ Temperature هي الأنسب لاستخراج JSON دقيق أو كتابة الكود؟',
    optsEn: ['Low (0.0 to 0.2)', 'Very high (1.8 to 2.0)', 'Negative (-5.0)'],
    optsAr: ['منخفضة (0.0 إلى 0.2)', 'مرتفعة جداً (1.8 إلى 2.0)', 'سالبة (-5.0)'],
    correct: 0,
    expEn: 'Low temperature sharpens probabilities around the highest-likelihood valid tokens.',
    expAr: 'الحرارة المنخفضة تجعل النموذج أكثر حتمية ودقة وتقلل الهلوسة.',
  },
  {
    id: 'm06-prompt-engineering',
    trackId: 'genai-rag',
    labId: 'tokenizer',
    durationMin: 20,
    enTitle: 'Structured Prompting, JSON Schemas & Reasoning Effort',
    arTitle: 'هندسة الأوامر المنظّمة ومخرجات JSON وميزانية التفكير',
    enSummary: 'Design repeatable system prompts, few-shot anchors, strict Zod/JSON schemas, and 3-band reasoning budgets.',
    arSummary: 'بناء موجهات نظام مستقرة، أمثلة Few-Shot، عقود JSON صارمة، وتوجيه ميزانية التفكير (Fast/Balanced/Deep).',
    enTakeaways: ['Separate System instructions from untrusted User/Data blocks.', 'Enforce structured outputs (JSON Schema / Zod) for downstream code.', 'Match reasoning effort to task difficulty to save 60–80% on token bills.'],
    arTakeaways: ['افصل تعليمات النظام بوضوح عن بيانات المستخدم غير الموثوقة.', 'استخدم مخرجات JSON منظّمة للربط الآمن مع التطبيقات.', 'وجّه المهام البسيطة لنماذج سريعة والمهام المعقدة لنماذج التفكير العميق.'],
    qEn: 'What is the main benefit of Structured Outputs (JSON Schema) in production?',
    qAr: 'ما الفائدة الأساسية لاستخدام المخرجات المنظمة (Structured JSON Outputs) في الإنتاج؟',
    optsEn: ['Guarantees parseable, type-safe payloads for downstream application code', 'Eliminates the need for any backend server', 'Makes images higher resolution'],
    optsAr: ['ضمان مخرجات مطابقة للمخطط وقابلة للتحليل البرمجي بدون أخطاء', 'إلغاء الحاجة لأي خادم خلفي', 'زيادة دقة الصور فقط'],
    correct: 0,
    expEn: 'Schema-constrained decoding prevents broken JSON parsing crashes in production.',
    expAr: 'الالتزام بالمخطط يمنع أخطاء `JSON.parse` ويجعل تكامل النماذج موثوقاً.',
  },
  {
    id: 'm07-embeddings',
    trackId: 'genai-rag',
    labId: 'rag',
    durationMin: 20,
    enTitle: 'Vector Embeddings & Cosine Similarity',
    arTitle: 'التضمينات المتجهية (Embeddings) وتشابه جيب التمام',
    enSummary: 'Map text into high-dimensional semantic space where conceptually related phrases sit close together.',
    arSummary: 'تحويل النصوص إلى متجهات رقمية في فضاء دلالي تتقارب فيه المعاني المتشابهة رياضياً.',
    enTakeaways: ['Cosine similarity measures the angle between two L2-normalized vectors.', 'Chunk size (300–600 tokens) with 10–15% overlap preserves cross-boundary context.', 'HNSW indexes enable millisecond approximate nearest-neighbor search in pgvector.'],
    arTakeaways: ['تشابه Cosine يقيس الزاوية بين متجهين مما يكشف التقارب الدلالي.', 'تقطيع المستندات (300–600 توكن) مع تداخل 15% يحفظ السياق عند الحدود.', 'فهارس HNSW في PostgreSQL pgvector تتيح بحثاً متجهياً بالملي ثانية.'],
    qEn: 'Why do RAG pipelines overlap adjacent document chunks by ~10–15%?',
    qAr: 'لماذا نترك تداخلاً بنسبة ~10–15% بين أجزاء المستند (Chunks) في RAG؟',
    optsEn: ['To avoid cutting sentences and key facts cleanly in half across chunk boundaries', 'To double storage costs intentionally', 'Because vectors only work on odd numbers'],
    optsAr: ['لتجنب قطع الجمل والحقائق المهمة عند حدود التقطيع وفقدان السياق', 'لمضاعفة تكلفة التخزين عمداً', 'لأن المتجهات لا تعمل إلا على أعداد فردية'],
    correct: 0,
    expEn: 'Overlapping windows keep boundary ideas intact inside at least one chunk.',
    expAr: 'التداخل يضمن بقاء الفكرة كاملة داخل جزء واحد على الأقل عند الاسترجاع.',
  },
  {
    id: 'm08-hybrid-rag',
    trackId: 'genai-rag',
    labId: 'rag',
    durationMin: 25,
    enTitle: 'Hybrid RAG (BM25 + Vector RRF) vs Fine-Tuning',
    arTitle: 'البحث الهجين Hybrid RAG (BM25 + RRF) مقابل Fine-Tuning',
    enSummary: 'Fuse sparse lexical search with dense vectors via Reciprocal Rank Fusion (k=60), cite sources, and know when LoRA fits.',
    arSummary: 'دمج البحث النصي BM25 مع المتجهات عبر RRF (k=60) مع الاستشهادات [1][2]، ومتى تختار RAG مقابل Fine-Tuning.',
    enTakeaways: ['Pure vector search misses exact error codes, SKUs, and IDs; BM25 catches them.', 'RRF(d) = 1/(60+rank_bm25) + 1/(60+rank_vec) fuses scores without calibration hacks.', 'Use RAG for fresh facts & citations; use Fine-Tuning/LoRA for style & domain format.'],
    arTakeaways: ['البحث المتجهي وحده قد يخطئ في الأكواد والرموز الدقيقة، وهنا يتفوق BM25.', 'معادلة RRF تدمج الترتيبين بثبات دون الحاجة لمعايرة الأوزان يدوياً.', 'اختر RAG للمعرفة المتجددة والاستشهادات، و Fine-Tuning للأسلوب والسلوك.'],
    qEn: 'When should you prefer Hybrid RAG over Fine-Tuning?',
    qAr: 'متى يجب تفضيل Hybrid RAG على التدريب الدقيق (Fine-Tuning)؟',
    optsEn: ['When facts change frequently and answers require verifiable source citations', 'When you want to permanently bake yesterday’s stock price into model weights', 'Never — Fine-Tuning replaces databases'],
    optsAr: ['عندما تتغير البيانات باستمرار وتحتاج إجابات موثّقة بمصادر قابلة للتحقق', 'لتخزين أسعار الأسهم المتغيرة داخل أوزان النموذج', 'لا يُستخدم RAG أبداً'],
    correct: 0,
    expEn: 'RAG updates instantly on document ingest and enforces auditable citations.',
    expAr: 'RAG يتيح تحديث المعرفة فوراً عند فهرسة المستند وربط كل إجابة بمصدرها.',
  },

  // TRACK 3: AGENTS & MCP
  {
    id: 'm09-tool-calling',
    trackId: 'agents-mcp',
    labId: 'mcp',
    durationMin: 20,
    enTitle: 'Tool Calling, ReAct Loops & Multi-Agent DAGs',
    arTitle: 'استدعاء الأدوات وحلقات ReAct وخطوط الوكلاء DAG',
    enSummary: 'Turn stateless text models into action-taking agents with bounded tool loops, retries, and explicit DAG stages.',
    arSummary: 'تحويل النماذج النصية إلى وكلاء قادرين على تنفيذ أدوات حقيقية ضمن حدود آمنة ومسارات DAG واضحة.',
    enTakeaways: ['Always bound agent loops with max-steps and per-tool timeouts.', 'Validate every tool argument with Zod/Pydantic before execution.', 'Deterministic DAG pipelines beat unconstrained loops for reliability.'],
    arTakeaways: ['قيّد كل حلقة وكيل بحد أقصى للخطوات ومهلة زمنية لمنع التكرار اللانهائي.', 'تحقق من كل مُعامل أداة عبر Zod أو Pydantic قبل التنفيذ.', 'مسارات DAG المحددة أكثر استقراراً وأماناً من الحلقات المفتوحة.'],
    qEn: 'Why must every production agent loop enforce a max-iteration budget?',
    qAr: 'لماذا يجب فرض حد أقصى للتكرارات (Max Steps) في أي حلقة وكيل إنتاجية؟',
    optsEn: ['To prevent infinite tool-retry loops that burn unbounded tokens and API bills', 'To disable tool calling completely', 'Because HTTP only allows 2 requests'],
    optsAr: ['لمنع الحلقات اللانهائية عند فشل أداة مما يحرق رصيد التوكنات والمال', 'لتعطيل استدعاء الأدوات كلياً', 'لأن HTTP يمنع أكثر من طلبين'],
    correct: 0,
    expEn: 'Bounded loops guarantee predictable latency and capped spend.',
    expAr: 'تقييد الخطوات يحمي الميزانية ويضمن زمن استجابة مضبوطاً.',
  },
  {
    id: 'm10-context-memory',
    trackId: 'agents-mcp',
    labId: 'tokenizer',
    durationMin: 20,
    enTitle: 'Context Engineering & 3-Tier Agent Memory',
    arTitle: 'هندسة السياق وذاكرة الوكلاء ثلاثية الطبقات',
    enSummary: 'Prevent context rot using working memory, episodic summaries, semantic retrieval, and KV prompt-cache stability.',
    arSummary: 'منع تدهور السياق عبر الذاكرة العاملة، التلخيص الحدثي، الاسترجاع الدلالي، وحماية ذاكرة الكاش KV.',
    enTakeaways: ['Keep stable system prompts at the top to maximize KV prompt-cache hits.', 'Compact long tool logs before appending them to conversation history.', 'Separate short-term thread state from durable long-term user memory.'],
    arTakeaways: ['ثبّت موجه النظام في البداية لتحقيق أقصى استفادة من كاش التوكنات KV Cache.', 'اضغط مخرجات الأدوات الطويلة قبل إضافتها لسجل المحادثة.', 'افصل ذاكرة الجلسة القصيرة عن الذاكرة طويلة المدى.'],
    qEn: 'What breaks LLM KV prompt-cache reuse between consecutive agent turns?',
    qAr: 'ما الذي يُفسد الاستفادة من ذاكرة الكاش (KV Prompt Cache) بين خطوات الوكيل؟',
    optsEn: ['Injecting changing timestamps or random IDs at the very start of the system prompt', 'Keeping the system prompt static at the top', 'Appending new messages at the end'],
    optsAr: ['إدراج وقت متغير أو معرف عشوائي في بداية موجه النظام مع كل طلب', 'إبقاء موجه النظام ثابتاً في الأعلى', 'إضافة الرسائل الجديدة في النهاية'],
    correct: 0,
    expEn: 'KV cache requires an identical prefix; dynamic values belong at the end of the prompt.',
    expAr: 'كاش التوكنات يعتمد على تطابق البداية؛ أي تغيير في أول السطر يلغي الكاش بالكامل.',
  },
  {
    id: 'm11-mcp-codemode',
    trackId: 'agents-mcp',
    labId: 'mcp',
    durationMin: 25,
    enTitle: 'Model Context Protocol (MCP) & Code Mode (-98.4% Tokens)',
    arTitle: 'بروتوكول MCP ووضع Code Mode (توفير 98.4% من التوكنات)',
    enSummary: 'Master JSON-RPC 2.0 stdio/HTTP MCP servers, readOnlyHint annotations, and Code Mode collapsing 50+ tools into 2.',
    arSummary: 'إتقان خوادم MCP عبر stdio و HTTP، وتقليص 50–400 مخطط أداة إلى أداتين فقط (~650 توكن بدلاً من 42,000!).',
    enTakeaways: ['Never write console.log to stdout in a stdio MCP server — it breaks JSON-RPC framing.', 'Code Mode collapses 50+ schemas (~35k–42k tokens) into search + execute (~650 tokens).', 'Enforce --read-only both in tools/list and inside tools/call handlers.'],
    arTakeaways: ['لا تكتب console.log على stdout أبداً في خادم stdio MCP حتى لا تتلف إطارات JSON-RPC.', 'وضع Code Mode يقلص 50+ أداة (~42,000 توكن) إلى أداتين (~650 توكن) بتوفير 98.4%.', 'طبّق وضع القراءة فقط --read-only في قائمة الأدوات وداخل دالة التنفيذ معاً.'],
    qEn: 'How does Code-Mode MCP cut prompt token overhead by up to 98%?',
    qAr: 'كيف يخفض وضع Code-Mode MCP استهلاك توكنات السياق بنسبة تصل إلى 98%؟',
    optsEn: ['Replaces dozens of upfront tool JSON schemas with 2 compact discovery + execute tools', 'Deletes the user prompt before calling the LLM', 'Runs without JSON'],
    optsAr: ['يستبدل عشرات مخططات الأدوات الضخمة بأداتين صغيرتين للاكتشاف والتنفيذ', 'يحذف سؤال المستخدم قبل الإرسال', 'يعمل بدون JSON'],
    correct: 0,
    expEn: 'Loading 2 tiny schemas (~650 tokens) instead of 50–400 tools saves tens of thousands of tokens every turn.',
    expAr: 'تحميل أداتين صغيرتين (~650 توكن) بدلاً من مئات الأدوات يوفر عشرات آلاف التوكنات في كل دورة.',
  },
  {
    id: 'm12-multiagent-a2a',
    trackId: 'agents-mcp',
    labId: 'mcp',
    durationMin: 20,
    enTitle: 'Multi-Agent Orchestration, Browser Use & A2A Discovery',
    arTitle: 'تنسيق الوكلاء المتعددين ووكلاء المتصفح وبروتوكول A2A',
    enSummary: 'Coordinate specialized researcher, verifier, and browser agents safely using Agent Cards and least-privilege scopes.',
    arSummary: 'تنظيم وكلاء متخصصين (باحث، مدقق، متصفح) بأقل صلاحيات ممكنة وبطاقات اكتشاف A2A.',
    enTakeaways: ['Split high-risk tasks into planner + executor + independent verifier agents.', 'Treat every web page visited by a browser agent as hostile untrusted input.', 'Publish /.well-known/agent-card.json and /.well-known/mcp.json for open discovery.'],
    arTakeaways: ['قسّم المهام الحساسة بين وكيل مخطط ومنفّذ ومدقق مستقل.', 'تعامل مع كل صفحة ويب يزورها وكيل المتصفح كمدخل غير موثوق.', 'انشر ملفات /.well-known/agent-card.json و mcp.json لاكتشاف الوكلاء.'],
    qEn: 'Why should a browser-use agent run with least-privilege permissions?',
    qAr: 'لماذا يجب تشغيل وكيل المتصفح (Browser Agent) بأقل صلاحيات ممكنة؟',
    optsEn: ['Web pages can contain hidden indirect prompt injections attempting unauthorized actions', 'Browsers cannot render CSS otherwise', 'To increase RAM usage'],
    optsAr: ['لأن صفحات الويب قد تخفي تعليمات حقن غير مباشر تحاول تنفيذ إجراءات غير مصرح بها', 'لأن المتصفح لا يعرض CSS بدون ذلك', 'لزيادة استهلاك الذاكرة'],
    correct: 0,
    expEn: 'Indirect prompt injection embedded in DOM text is a primary threat for web agents.',
    expAr: 'الحقن غير المباشر المخفي في صفحات الويب هو أخطر تهديد لوكلاء المتصفح.',
  },

  // TRACK 4: EDGE AI & SLMs
  {
    id: 'm13-slm-foundations',
    trackId: 'edge-slm',
    labId: 'edge',
    durationMin: 15,
    enTitle: 'Small Language Models (SLMs): 1B to 32B Sweet Spot',
    arTitle: 'النماذج اللغوية الصغيرة (SLMs): القوة بين 1B و 32B',
    enSummary: 'Why focused 3B–14B models beat giant frontier APIs on latency, privacy, and cost for structured enterprise tasks.',
    arSummary: 'لماذا تتفوق النماذج المتخصصة (3B–14B) على النماذج العملاقة في السرعة والخصوصية والتكلفة للمهام المنظمة.',
    enTakeaways: ['SLMs deliver 10x lower latency and $0 per-token marginal cost locally.', 'Ideal for classification, routing, PII redaction, RAG extraction, and offline apps.', 'Pair an SLM router locally with a frontier LLM escalation only for deep reasoning.'],
    arTakeaways: ['النماذج الصغيرة أسرع بـ 10 أضعاف وتعمل بتكلفة $0 محلياً مع خصوصية تامة.', 'مثالية للتصنيف والتوجيه وتعتيم PII واستخراج البيانات دون إنترنت.', 'يمكن دمج SLM محلي مع نموذج سحابي للمهام المعقدة فقط.'],
    qEn: 'Where do Small Language Models (SLMs) shine most compared to 400B+ frontier models?',
    qAr: 'أين تتفوق النماذج الصغيرة (SLMs) بشكل واضح مقارنة بالنماذج العملاقة؟',
    optsEn: ['Low-latency, private, $0-per-token routing, extraction, and offline edge tasks', 'Replacing all SQL databases', 'Generating 4K Hollywood movies locally on a smartwatch'],
    optsAr: ['المهام السريعة والخاصة بتكلفة $0 مثل التوجيه والاستخراج والتشغيل دون إنترنت', 'استبدال قواعد بيانات SQL بالكامل', 'إنتاج أفلام 4K على ساعة ذكية'],
    correct: 0,
    expEn: 'SLMs excel at fast, high-volume, privacy-sensitive tasks on commodity hardware.',
    expAr: 'تتفوق SLMs في المهام عالية التكرار والحساسة للخصوصية على عتاد عادي.',
  },
  {
    id: 'm14-quantization',
    trackId: 'edge-slm',
    labId: 'edge',
    durationMin: 20,
    enTitle: 'Quantization Deep Dive: FP16 → Q8 → Q4 (GGUF & ONNX)',
    arTitle: 'التكميم بعمق: من FP16 إلى Q8 و Q4 (GGUF و ONNX)',
    enSummary: 'Shrink model weights by 3.5x with minimal quality loss so 8B–32B models fit on everyday laptops and phones.',
    arSummary: 'تقليص حجم أوزان النماذج 3.5× بأقل فقدان للدقة لتشغيل نماذج 8B–32B على أجهزة الحاسوب والهواتف العادية.',
    enTakeaways: ['FP16 uses 2 bytes/param (~16 GB for 8B); Q4_K_M uses ~0.58 bytes/param (~4.6 GB).', 'GGUF dominates CPU/Apple-Silicon/Ollama inference; ONNX Runtime shines cross-platform.', 'Always account for KV-cache RAM growth as context length scales from 4K to 32K.'],
    arTakeaways: ['صيغة FP16 تستهلك 2 بايت لكل مُعامل (~16GB لنموذج 8B) بينما Q4_K_M تستهلك ~4.6GB فقط.', 'صيغة GGUF هي المعيار لـ Ollama و llama.cpp، و ONNX للتشغيل متعدد المنصات.', 'احسب دائماً ذاكرة KV-Cache الإضافية عند زيادة طول السياق إلى 32K.'],
    qEn: 'Approximately how much weight memory does an 8B model need at Q4_K_M quantization?',
    qAr: 'كم تحتاج أوزان نموذج بحجم 8B تقريباً من الذاكرة عند تكميم Q4_K_M؟',
    optsEn: ['~4.6 to 5.5 GB (fits comfortably on an 8–16 GB laptop)', '~64 GB minimum', '~50 MB'],
    optsAr: ['حوالي 4.6 إلى 5.5 جيجابايت (يعمل بسلاسة على لابتوب 8–16GB)', '64 جيجابايت على الأقل', '50 ميجابايت فقط'],
    correct: 0,
    expEn: '8B × ~0.58 bytes/param ≈ 4.64 GB plus KV-cache and runtime overhead.',
    expAr: '8 مليار × ~0.58 بايت ≈ 4.64 جيجابايت بالإضافة لذاكرة السياق والنظام.',
  },
  {
    id: 'm15-ollama-webgpu',
    trackId: 'edge-slm',
    labId: 'edge',
    durationMin: 20,
    enTitle: 'Sovereign Local AI: Ollama & In-Browser WebGPU',
    arTitle: 'الذكاء الاصطناعي المحلي السيادي: Ollama و WebGPU في المتصفح',
    enSummary: 'Run OpenAI-compatible local endpoints on 127.0.0.1:11434 and zero-server WebGPU models inside browsers.',
    arSummary: 'تشغيل واجهة متوافقة مع OpenAI محلياً على 127.0.0.1:11434 ونماذج WebGPU مباشرة داخل المتصفح.',
    enTakeaways: ['Ollama exposes an OpenAI-compatible /v1/chat/completions API locally at $0.', 'WebGPU runs quantized 1B–3B models directly on a user’s browser GPU with zero server egress.', 'Zero data leaves the device — ideal for legal, medical, and personal finance workflows.'],
    arTakeaways: ['يوفر Ollama واجهة /v1/chat/completions متوافقة مع OpenAI محلياً بتكلفة $0.', 'يتيح WebGPU تشغيل نماذج 1B–3B داخل متصفح المستخدم بدون أي سيرفر.', 'لا تغادر بياناتك جهازك إطلاقاً — مثالي للمالية والصحة والبيانات الحساسة.'],
    qEn: 'What makes Ollama easy to swap into existing OpenAI SDK apps?',
    qAr: 'ما الذي يجعل استبدال OpenAI بـ Ollama المحلي سهلاً جداً في التطبيقات؟',
    optsEn: ['It exposes an OpenAI-compatible /v1/chat/completions HTTP endpoint locally', 'It requires rewriting apps in Assembly', 'It only runs on paid Azure clusters'],
    optsAr: ['لأنه يوفر نقطة نهاية /v1/chat/completions متوافقة مع OpenAI محلياً', 'لأنه يتطلب إعادة الكتابة بلغة Assembly', 'لأنه لا يعمل إلا على Azure المدفوع'],
    correct: 0,
    expEn: 'Changing baseURL to http://127.0.0.1:11434/v1 lets existing code run locally at $0.',
    expAr: 'تغيير رابط الأساس إلى http://127.0.0.1:11434/v1 يشغّل تطبيقك محلياً مجاناً.',
  },
  {
    id: 'm16-slmops',
    trackId: 'edge-slm',
    labId: 'edge',
    durationMin: 15,
    enTitle: 'SLMOps: Hardware Tiering, Distillation & Benchmarks',
    arTitle: 'SLMOps: تصنيف العتاد والتقطير المعرفي والاختبار',
    enSummary: 'Benchmark tokens/second, distill frontier-model traces into compact SLMs, and ship graceful fallbacks.',
    arSummary: 'قياس سرعة التوكنات/ثانية، وتقطير المعرفة من النماذج الكبرى إلى نماذج صغيرة، وبناء خطط احتياطية ذكية.',
    enTakeaways: ['Distillation trains a small student model on verified outputs from a strong teacher.', 'Always measure Time-To-First-Token (TTFT) alongside tokens/sec.', 'Auto-detect device RAM to recommend the safest quant tier (S/A/B/C).'],
    arTakeaways: ['التقطير (Distillation) يدرّب نموذجاً صغيراً على مخرجات موثّقة من نموذج أقوى.', 'قس دائماً زمن أول توكن (TTFT) إلى جانب عدد التوكنات في الثانية.', 'اكتشف رام الجهاز تلقائياً لاختيار مستوى التكميم المناسب (S/A/B/C).'],
    qEn: 'Which metric measures how fast a user sees the first word appear in streaming chat?',
    qAr: 'أي مقياس يحدد مدى سرعة ظهور أول كلمة للمستخدم في الدردشة المتدفقة؟',
    optsEn: ['Time-To-First-Token (TTFT)', 'Disk sector count', 'Font file size'],
    optsAr: ['زمن أول توكن (Time-To-First-Token / TTFT)', 'عدد قطاعات القرص', 'حجم ملف الخط'],
    correct: 0,
    expEn: 'TTFT dominates perceived responsiveness in interactive AI apps.',
    expAr: 'زمن ظهور أول توكن (TTFT) هو المؤثر الأكبر في إحساس المستخدم بالسرعة.',
  },

  // TRACK 5: POLYGLOT ENGINEERING
  {
    id: 'm17-python-315',
    trackId: 'polyglot',
    labId: 'rag',
    durationMin: 20,
    enTitle: 'Python 3.15 AI Engineering: Zero-Dep Patterns & Typing',
    arTitle: 'هندسة الذكاء الاصطناعي بـ Python 3.15: أنماط نظيفة بلا تعقيد',
    enSummary: 'Write clean, typed Python 3.15 pipelines for RAG, embeddings, FastAPI SSE streaming, and local Ollama.',
    arSummary: 'كتابة خطوط AI نظيفة ومُنمّطة بـ Python 3.15 لـ RAG وبث FastAPI SSE والربط مع Ollama المحلي.',
    enTakeaways: ['Understand raw HTTP + JSON-RPC before wrapping everything in heavy frameworks.', 'Use strict dataclasses/Pydantic models for tool inputs and eval outputs.', 'All KRONVEX Python labs in labs/python/ run with Python 3.15 stdlib at $0.'],
    arTakeaways: ['افهم طلبات HTTP و JSON-RPC مباشرة قبل الاعتماد على أطر ثقيلة.', 'استخدم dataclasses و Pydantic للتحقق الصارم من المدخلات والمخرجات.', 'جميع مختبرات Python في labs/python/ تعمل مباشرة على Python 3.15 بـ $0.'],
    qEn: 'Why is starting with thin, typed HTTP clients often better than heavy agent abstractions?',
    qAr: 'لماذا يُفضّل البدء بعملاء HTTP خفيفين ومُنمّطين قبل الأطر الضخمة؟',
    optsEn: ['Full visibility into prompts, latencies, retries, and zero hidden token bloat', 'Because Python cannot import libraries', 'Heavy abstractions cannot call APIs'],
    optsAr: ['شفافية كاملة على الموجهات والسرعة وإعادة المحاولة بدون تضخم خفي للتوكنات', 'لأن Python لا تدعم المكتبات', 'لأن الأطر لا تتصل بالـ API'],
    correct: 0,
    expEn: 'Thin typed primitives make debugging, testing, and switching providers effortless.',
    expAr: 'المكونات الخفيفة تجعل التصحيح والاختبار وتبديل المزودين أسرع وأكثر أماناً.',
  },
  {
    id: 'm18-typescript-sse',
    trackId: 'polyglot',
    labId: 'mcp',
    durationMin: 20,
    enTitle: 'TypeScript & Edge SSE Streaming (Hono / Next.js)',
    arTitle: 'TypeScript والبث المباشر SSE على الحافة (Hono / Next.js)',
    enSummary: 'Stream agent trace events and tokens over Server-Sent Events (SSE) with Zod validation and edge latency.',
    arSummary: 'بث خطوات الوكيل والتوكنات مباشرة عبر SSE مع تحقق Zod وأداء 4–5ms على Cloudflare Workers.',
    enTakeaways: ['SSE (text/event-stream) works over standard HTTP/2 & HTTP/3 without WebSocket complexity.', 'Emit structured event types: trace, citations, token, and done.', 'Validate every request body with Zod before touching any LLM or tool.'],
    arTakeaways: ['بروتوكول SSE يعمل على HTTP/2 و HTTP/3 بسهولة دون تعقيد WebSockets.', 'أرسل أحداثاً منظّمة: trace ثم citations ثم token ثم done.', 'تحقق من جسم كل طلب عبر Zod قبل استدعاء أي نموذج أو أداة.'],
    qEn: 'Why is Server-Sent Events (SSE) the standard transport for streaming LLM chat responses?',
    qAr: 'لماذا يُعدّ SSE المعيار الأساسي لبث ردود النماذج اللغوية في الويب؟',
    optsEn: ['Simple unidirectional HTTP streaming with native browser/proxy support and clean event framing', 'It transfers 3D meshes automatically', 'It bypasses TLS encryption'],
    optsAr: ['بث HTTP أحادي الاتجاه بسيط ومدعوم أصلياً في المتصفحات والخوادم الوسيطة', 'ينقل مجسمات ثلاثية الأبعاد تلقائياً', 'يتجاوز تشفير TLS'],
    correct: 0,
    expEn: 'SSE fits token-by-token server push cleanly over standard HTTPS.',
    expAr: 'يناسب SSE طبيعة دفع التوكنات من الخادم للمتصفح عبر HTTPS القياسي.',
  },
  {
    id: 'm19-dotnet-ai',
    trackId: 'polyglot',
    labId: 'mcp',
    durationMin: 15,
    enTitle: 'C# & .NET AI Engineering (Vendor-Neutral IChatClient)',
    arTitle: 'هندسة الذكاء الاصطناعي بـ C# و .NET (محايدة المزود)',
    enSummary: 'Build strongly typed .NET AI apps using IChatClient abstractions backed by Ollama, Gemini, Claude, or OpenAI.',
    arSummary: 'بناء تطبيقات ذكاء اصطناعي متينة بـ C#/.NET عبر واجهة IChatClient دون تقييد بـ Azure.',
    enTakeaways: ['Microsoft.Extensions.AI decouples business logic from a single LLM vendor.', 'Swap OllamaChatClient locally for cloud providers via dependency injection.', 'Combine VectorStore abstractions with PostgreSQL pgvector in production.'],
    arTakeaways: ['تفصل واجهة IChatClient منطق التطبيق عن مزود النموذج الواحد.', 'بدّل بين Ollama محلياً والمزودين السحابيين عبر حقن التبعيات (DI).', 'اربطها بـ PostgreSQL pgvector للإنتاج.'],
    qEn: 'What advantage does the IChatClient abstraction give .NET teams?',
    qAr: 'ما الميزة الأساسية لواجهة IChatClient لفرق .NET؟',
    optsEn: ['Swap between local Ollama and cloud LLMs without rewriting application code', 'Forces every app onto one paid cloud provider', 'Compiles C# into CSS'],
    optsAr: ['التبديل بين Ollama المحلي والنماذج السحابية دون إعادة كتابة منطق التطبيق', 'إجبار التطبيق على مزود سحابي واحد مدفوع', 'تحويل C# إلى CSS'],
    correct: 0,
    expEn: 'Dependency-injected interfaces eliminate vendor lock-in.',
    expAr: 'العزل عبر الواجهات يمنع التقييد بمزود سحابي واحد.',
  },
  {
    id: 'm20-java-spring-ai',
    trackId: 'polyglot',
    labId: 'rag',
    durationMin: 15,
    enTitle: 'Java 21 & Spring AI: ChatClient, Advisors & MCP',
    arTitle: 'Java 21 و Spring AI: واجهة ChatClient و Advisors و MCP',
    enSummary: 'Bring RAG advisors, tool callbacks, and MCP clients to enterprise JVM backends cleanly.',
    arSummary: 'إدخال مستشاري RAG واستدعاء الأدوات وعملاء MCP إلى الأنظمة المؤسسية المبنية بـ Java و Spring.',
    enTakeaways: ['Spring AI Advisors intercept prompts/responses for RAG, memory, and guardrails.', 'Virtual Threads (Java 21) handle thousands of concurrent LLM I/O calls cleanly.', 'Standard OpenAI/Ollama starters work locally at $0 without enterprise cloud keys.'],
    arTakeaways: ['تعترض Spring AI Advisors الطلبات لإضافة RAG والذاكرة وحواجز الأمان.', 'خيوط Java 21 الافتراضية تتعامل بكفاءة مع آلاف طلبات الـ LLM المتزامنة.', 'تعمل محلياً مع Ollama بـ $0 دون مفاتيح سحابية مدفوعة.'],
    qEn: 'What role do Advisors play in Spring AI?',
    qAr: 'ما دور الـ Advisors في إطار Spring AI؟',
    optsEn: ['Composable middleware intercepting prompts/responses for RAG, memory, and safety', 'Generating HTML tables only', 'Replacing the JVM garbage collector'],
    optsAr: ['طبقات وسطية قابلة للتركيب لإضافة RAG والذاكرة والأمان حول الطلبات', 'توليد جداول HTML فقط', 'استبدال جامع القمامة في JVM'],
    correct: 0,
    expEn: 'Advisors keep cross-cutting AI concerns modular and testable.',
    expAr: 'تفصل Advisors مهام الذاكرة والبحث والأمان عن منطق الأعمال.',
  },

  // TRACK 6: SECURITY, EVALS & FINOPS
  {
    id: 'm21-guardrails',
    trackId: 'security-evals',
    labId: 'redteam',
    durationMin: 20,
    enTitle: '4-Layer AI Firewall: Prompt Injection & PII Redaction',
    arTitle: 'جدار حماية AI من 4 طبقات: صد الحقن وتعتيم PII',
    enSummary: 'Defend against direct/indirect prompt injection, tool smuggling, and live API secret leaks before any LLM call.',
    arSummary: 'الحماية ضد حقن الأوامر المباشر وغير المباشر وتهريب الأدوات وتسريب مفاتيح API والبيانات الشخصية قبل النموذج.',
    enTakeaways: ['Layer 1: deterministic injection/jailbreak/smuggling detection.', 'Layer 2: pre-LLM PII & secret redaction (API keys, cards, emails).', 'Layer 3: per-call random-UUID <untrusted-data-...> boundary sandwich.'],
    arTakeaways: ['الطبقة 1: كشف حتمي لمحاولات حقن الأوامر وكسر الحماية وتهريب الأدوات.', 'الطبقة 2: تعتيم الأسرار والبطاقات والبريد قبل إرسالها للنموذج.', 'الطبقة 3: عزل البيانات الخارجية بوسوم UUID عشوائية جديدة في كل طلب.'],
    qEn: 'Why must untrusted-data boundary tags use a random UUID per call instead of a static <data> tag?',
    qAr: 'لماذا يجب أن تستخدم وسوم عزل البيانات غير الموثوقة UUID عشوائياً في كل طلب بدلاً من وسم ثابت مثل <data>؟',
    optsEn: ['So an attacker cannot spoof a closing </data> tag to escape the sandbox', 'Because XML forbids lowercase tags', 'To make responses slower'],
    optsAr: ['لكي لا يستطيع المهاجم تخمين وسم الإغلاق </data> والهروب من العزل', 'لأن XML يمنع الحروف الصغيرة', 'لإبطاء الاستجابة'],
    correct: 0,
    expEn: 'Unpredictable per-call boundaries neutralize tag-closing injection escapes.',
    expAr: 'الوسم العشوائي يمنع المهاجم من إغلاق حاوية البيانات وتنفيذ أوامره.',
  },
  {
    id: 'm22-golden-evals',
    trackId: 'security-evals',
    labId: 'redteam',
    durationMin: 20,
    enTitle: 'Automated Golden Eval Suites & CI Regression Gates',
    arTitle: 'مجموعات التقييم الذهبية (Golden Evals) وبوابات CI',
    enSummary: 'Stop shipping on vibes — measure RAG Precision@K, Faithfulness, Red-Team block rate, and fail CI on regressions.',
    arSummary: 'توقّف عن الشحن بالتخمين — قِس دقة استرجاع RAG والوفاء للمصدر ونسبة حجب الاختراق وأوقف CI عند أي تراجع.',
    enTakeaways: ['Every bug or hallucination becomes a permanent test case in your Golden Eval dataset.', 'Track 4 core numbers: Precision@K, Faithfulness, Red-Team Block Rate, PII Accuracy.', 'Run pnpm eval on every PR and require 100% pass on security gates.'],
    arTakeaways: ['كل هلوسة أو خطأ تكتشفه يتحوّل فوراً إلى حالة اختبار دائمة في Golden Evals.', 'راقب 4 أرقام: دقة الاسترجاع، الوفاء للمصدر، نسبة صد الاختراق، ودقة تعتيم PII.', 'شغّل التقييم الآلي مع كل Pull Request وارفض الدمج عند أي تراجع أمني.'],
    qEn: 'What should happen when a prompt tweak improves style but breaks a Red-Team security eval?',
    qAr: 'ماذا يجب أن يحدث عندما يحسّن تعديل الموجه الأسلوب لكنه يُسقط اختبار أمان Red-Team؟',
    optsEn: ['CI blocks the merge automatically until the security regression is fixed', 'Ship it to production immediately', 'Delete the failing eval test'],
    optsAr: ['يوقف CI الدمج تلقائياً حتى يتم إصلاح الثغرة الأمنية', 'يُرفع للإنتاج فوراً', 'يُحذف الاختبار الفاشل'],
    correct: 0,
    expEn: 'Security evals are non-negotiable release gates.',
    expAr: 'اختبارات الأمان بوابة إطلاق غير قابلة للتنازل.',
  },
  {
    id: 'm23-finops-zeroburn',
    trackId: 'security-evals',
    labId: 'tokenizer',
    durationMin: 15,
    enTitle: 'AI FinOps & ZeroBurn 3-Band Effort Routing',
    arTitle: 'هندسة تكاليف AI وتوجيه الجهد ثلاثي المستويات (ZeroBurn)',
    enSummary: 'Cut AI API bills by 70–95% using 3-band routing (Fast/Balanced/Deep), Code-Mode MCP, and local Ollama tiers.',
    arSummary: 'خفض فواتير الـ AI بنسبة 70–95% عبر التوجيه ثلاثي المستويات و Code-Mode MCP والنماذج المحلية.',
    enTakeaways: ['Never send a simple classification prompt to a $15/1M reasoning flagship.', 'Combine KV caching + Code-Mode MCP + compact output budgets.', 'Log estimated USD cost per request_id in PostgreSQL for unit-economics visibility.'],
    arTakeaways: ['لا ترسل مهمة تصنيف بسيطة لنموذج عملاق بتكلفة $15 لكل مليون توكن.', 'ادمج KV Cache مع Code-Mode MCP وحدود المخرجات المختصرة.', 'سجّل التكلفة التقديرية لكل طلب في قاعدة البيانات لمراقبة الهوامش.'],
    qEn: 'Which combination reduces production AI agent costs the most without hurting quality?',
    qAr: 'أي مزيج يخفض تكلفة وكلاء الذكاء الاصطناعي بأكبر قدر دون إضعاف الجودة؟',
    optsEn: ['Effort-band routing (Fast/Balanced/Deep) + Code-Mode MCP + prompt-cache stability', 'Sending entire repositories uncompressed on every turn', 'Using the largest model for every health check'],
    optsAr: ['توجيه الجهد (Fast/Balanced/Deep) + Code-Mode MCP + استقرار كاش التوكنات', 'إرسال كامل المشروع دون ضغط في كل دورة', 'استخدام أضخم نموذج لفحص الحالة'],
    correct: 0,
    expEn: 'Smart routing + schema compression routinely cut spend by 80%+.',
    expAr: 'التوجيه الذكي وتقليص المخططات يخفضان التكلفة بأكثر من 80%.',
  },
  {
    id: 'm24-shipping-production',
    trackId: 'security-evals',
    labId: 'edge',
    durationMin: 20,
    enTitle: 'Shipping Sovereign AI: Docker, pgvector & Low-Code Bridges',
    arTitle: 'الإطلاق الإنتاجي: Docker و pgvector وجسور الأتمتة',
    enSummary: 'Deploy resilient AI backends with pinned non-root Dockerfiles, zero-downtime pgvector RLS SQL, and webhook automation.',
    arSummary: 'نشر أنظمة AI موثوقة بحاويات Docker آمنة وترحيلات pgvector بلا توقف وربطها بأدوات الأتمتة.',
    enTakeaways: ['Always pin base image tags, run as non-root USER, and expose /healthz.', 'Set lock_timeout = 2s and build HNSW indexes CONCURRENTLY in PostgreSQL 16.', 'Expose clean OpenAPI 3.1 + MCP endpoints so both engineers and low-code workflows can call your AI safely.'],
    arTakeaways: ['ثبّت نسخة صورة Docker، شغّلها بمستخدم غير جذري، وأضف /healthz.', 'اضبط lock_timeout = 2s وأنشئ فهارس HNSW بـ CONCURRENTLY في PostgreSQL.', 'قدّم عقود OpenAPI 3.1 و MCP لربط نظامك مع فرق الهندسة وأدوات الأتمتة بسهولة.'],
    qEn: 'Why should PostgreSQL pgvector HNSW indexes be created with CONCURRENTLY in production?',
    qAr: 'لماذا يجب إنشاء فهارس pgvector HNSW باستخدام CONCURRENTLY في الإنتاج؟',
    optsEn: ['To avoid locking live table writes and causing production downtime', 'Because PostgreSQL ignores non-concurrent indexes', 'To delete existing rows automatically'],
    optsAr: ['لتجنب قفل عمليات الكتابة الحية على الجدول ومنع توقف الخدمة', 'لأن PostgreSQL تتجاهل الفهارس العادية', 'لحذف الصفوف القديمة تلقائياً'],
    correct: 0,
    expEn: 'CONCURRENTLY builds the index online without blocking live user traffic.',
    expAr: 'تسمح CONCURRENTLY ببناء الفهرس والخدمة تعمل دون تعطيل المستخدمين.',
  },
];

export const MODULES: ModuleLesson[] = SEEDS.map((s, idx) => ({
  id: s.id,
  number: idx + 1,
  trackId: s.trackId,
  labId: s.labId,
  durationMin: s.durationMin,
  en: { title: s.enTitle, summary: s.enSummary, takeaways: s.enTakeaways },
  ar: { title: s.arTitle, summary: s.arSummary, takeaways: s.arTakeaways },
  code: POLYGLOT_SNIPPET(s.enTitle),
  quiz: {
    questionEn: s.qEn,
    questionAr: s.qAr,
    optionsEn: s.optsEn,
    optionsAr: s.optsAr,
    correctIndex: s.correct,
    explanationEn: s.expEn,
    explanationAr: s.expAr,
  },
}));
