export type LangCode = 'en' | 'ar' | 'fr' | 'es' | 'de' | 'zh';

export interface UiStrings {
  dir: 'ltr' | 'rtl';
  brandSub: string;
  heroBadge: string;
  heroTitle: string;
  heroDesc: string;
  navCurriculum: string;
  navLabs: string;
  navCertificate: string;
  navPolyglot: string;
  searchPlaceholder: string;
  allTracks: string;
  openLab: string;
  checkAnswer: string;
  completed: string;
  xpLabel: string;
  certTitle: string;
  certDesc: string;
  certNamePlaceholder: string;
  certDownload: string;
  polyTitle: string;
  polyDesc: string;
  ctaTitle: string;
  ctaSub: string;
  ctaBtn: string;
}

export const UI_I18N: Record<LangCode, UiStrings> = {
  en: {
    dir: 'ltr',
    brandSub: '6 Tracks · 24 Modules · 6 Live $0 Labs · Polyglot Python 3.15 / TS / C# / Java',
    heroBadge: 'APACHE-2.0 · $0 LOCAL · ZERO CLOUD LOCK-IN',
    heroTitle: 'From Zero to Production AI Architect — Interactive, Open & Sovereign',
    heroDesc:
      'One unified academy combining Deep Learning Foundations, Generative AI, Hybrid RAG, Autonomous Agents, Code-Mode MCP (-98.4% tokens), Edge SLMs, and 4-Layer AI Security with 6 live browser labs that run locally at $0.',
    navCurriculum: '1. Curriculum (24 Modules)',
    navLabs: '2. 6 Live Interactive Labs',
    navCertificate: '3. Progress & SVG Certificate',
    navPolyglot: '4. Polyglot CLI & Docs',
    searchPlaceholder: 'Search any AI concept (RAG, MCP, Quantization, Backprop)...',
    allTracks: 'All 6 Tracks',
    openLab: 'Launch Interactive Lab',
    checkAnswer: 'Check Quiz Answer (+100 XP)',
    completed: 'COMPLETED',
    xpLabel: 'XP',
    certTitle: 'Verified Mastery & Downloadable SVG Certificate',
    certDesc:
      'Complete quizzes across the 6 tracks (saved locally in your browser) and generate an instant vector certificate.',
    certNamePlaceholder: 'Enter your full name (e.g. Khalid Naami)',
    certDownload: 'Download SVG Certificate',
    polyTitle: 'Run Local $0 Labs in Python 3.15, TypeScript, C# & Java',
    polyDesc:
      'Every core lesson ships standalone, vendor-neutral code you can run locally with Ollama, Gemini, Claude, or OpenAI — zero Azure lock-in.',
    ctaTitle: 'Apache-2.0 Open-Source Curriculum · Engineered by KRONVEX',
    ctaSub: 'Explore kronvex-cli, kronvex-mcp, kronvex-api & 7 production templates on GitHub.',
    ctaBtn: 'Explore KRONVEX',
  },
  ar: {
    dir: 'rtl',
    brandSub: '6 مسارات · 24 وحدة · 6 مختبرات حية مجانية · Python 3.15 / TS / C# / Java',
    heroBadge: 'مفتوح المصدر APACHE-2.0 · يعمل محلياً بـ $0 · بلا قيود سحابية',
    heroTitle: 'من الصفر إلى مهندس ذكاء اصطناعي إنتاجي — أكاديمية تفاعلية مفتوحة',
    heroDesc:
      'منهج موحّد يجمع أسس التعلم العميق والذكاء التوليدي و Hybrid RAG والوكلاء المستقلين و Code-Mode MCP (توفير 98.4% من التوكنات) و Edge AI وأمان الذكاء الاصطناعي، مع 6 مختبرات حية تعمل في متصفحك مجاناً بـ $0.',
    navCurriculum: '1. المنهج الدراسي (24 وحدة)',
    navLabs: '2. المختبرات التفاعلية الـ 6',
    navCertificate: '3. التقدم والشهادة SVG',
    navPolyglot: '4. مختبرات اللغات والـ CLI',
    searchPlaceholder: 'ابحث عن أي مفهوم (RAG، MCP، التكميم، الشبكات العصبية)...',
    allTracks: 'جميع المسارات الـ 6',
    openLab: 'افتح المختبر التفاعلي',
    checkAnswer: 'تحقق من الإجابة (+100 XP)',
    completed: 'مكتمل',
    xpLabel: 'نقطة خبرة',
    certTitle: 'تتبّع الإنجاز وشهادة إتمام SVG قابلة للتحميل',
    certDesc:
      'أكمل الاختبارات عبر المسارات الستة (تُحفظ محلياً في متصفحك) وأنشئ شهادة إتمام متجهية فورية باسمك.',
    certNamePlaceholder: 'اكتب اسمك الكامل (مثلاً: Khalid Naami)',
    certDownload: 'تحميل الشهادة (SVG)',
    polyTitle: 'شغّل المختبرات محلياً بـ Python 3.15 و TypeScript و C# و Java',
    polyDesc:
      'كل مفهوم أساسي يأتي بكود مستقل ومحايد يعمل محلياً مع Ollama أو Gemini أو Claude أو OpenAI بدون أي تقييد بمزود سحابي واحد.',
    ctaTitle: 'منهج مفتوح المصدر (Apache-2.0) · من هندسة KRONVEX',
    ctaSub: 'استكشف kronvex-cli و kronvex-mcp و kronvex-api والقوالب السبعة الإنتاجية على GitHub.',
    ctaBtn: 'زيارة KRONVEX',
  },
  fr: {
    dir: 'ltr',
    brandSub: '6 Parcours · 24 Modules · 6 Labs Interactifs $0 · Python 3.15 / TS / C# / Java',
    heroBadge: 'APACHE-2.0 · $0 LOCAL · ZÉRO VERROU CLOUD',
    heroTitle: "De Zéro à Architecte IA de Production — Académie Interactive et Ouverte",
    heroDesc:
      "Un programme unifié couvrant le Deep Learning, l'IA Générative, le RAG Hybride, les Agents, Code-Mode MCP (-98.4% tokens), l'Edge AI et la Sécurité IA avec 6 labs interactifs locaux à $0.",
    navCurriculum: '1. Programme (24 Modules)',
    navLabs: '2. 6 Labs Interactifs',
    navCertificate: '3. Progrès & Certificat SVG',
    navPolyglot: '4. Labs Polyglottes & CLI',
    searchPlaceholder: 'Rechercher un concept (RAG, MCP, Quantification, Réseau)...',
    allTracks: 'Les 6 Parcours',
    openLab: 'Ouvrir le Lab Interactif',
    checkAnswer: 'Vérifier la réponse (+100 XP)',
    completed: 'TERMINÉ',
    xpLabel: 'XP',
    certTitle: 'Maîtrise & Certificat SVG Téléchargeable',
    certDesc:
      'Complétez les quiz à travers les 6 parcours et générez instantanément votre certificat vectoriel.',
    certNamePlaceholder: 'Votre nom complet',
    certDownload: 'Télécharger le Certificat SVG',
    polyTitle: 'Exécutez les Labs en Python 3.15, TypeScript, C# et Java',
    polyDesc:
      'Chaque leçon inclut un code neutre compatible avec Ollama, Gemini, Claude ou OpenAI sans verrou Azure.',
    ctaTitle: 'Programme Open-Source Apache-2.0 · Par KRONVEX',
    ctaSub: 'Découvrez kronvex-cli, kronvex-mcp, kronvex-api et nos 7 modèles de production.',
    ctaBtn: 'Découvrir KRONVEX',
  },
  es: {
    dir: 'ltr',
    brandSub: '6 Rutas · 24 Módulos · 6 Labs Interactivos $0 · Python 3.15 / TS / C# / Java',
    heroBadge: 'APACHE-2.0 · $0 LOCAL · SIN BLOQUEO EN LA NUBE',
    heroTitle: 'De Cero a Arquitecto de IA en Producción — Academia Interactiva',
    heroDesc:
      'Un currículo unificado que une Fundamentos de Deep Learning, IA Generativa, RAG Híbrido, Agentes, Code-Mode MCP (-98.4% tokens), Edge AI y Seguridad IA con 6 laboratorios interactivos gratuitos.',
    navCurriculum: '1. Currículo (24 Módulos)',
    navLabs: '2. 6 Laboratorios Vivos',
    navCertificate: '3. Progreso y Certificado SVG',
    navPolyglot: '4. Labs Políglotas y CLI',
    searchPlaceholder: 'Buscar un tema (RAG, MCP, Cuantización, Redes)...',
    allTracks: 'Las 6 Rutas',
    openLab: 'Abrir Laboratorio',
    checkAnswer: 'Comprobar Respuesta (+100 XP)',
    completed: 'COMPLETADO',
    xpLabel: 'XP',
    certTitle: 'Progreso y Certificado SVG Descargable',
    certDesc:
      'Completa los cuestionarios de las 6 rutas y genera al instante tu certificado vectorial.',
    certNamePlaceholder: 'Tu nombre completo',
    certDownload: 'Descargar Certificado SVG',
    polyTitle: 'Ejecuta Labs Locales en Python 3.15, TypeScript, C# y Java',
    polyDesc:
      'Código independiente de proveedor compatible con Ollama, Gemini, Claude u OpenAI sin bloqueos.',
    ctaTitle: 'Currículo Open-Source Apache-2.0 · Por KRONVEX',
    ctaSub: 'Explora kronvex-cli, kronvex-mcp, kronvex-api y nuestras 7 plantillas de producción.',
    ctaBtn: 'Explorar KRONVEX',
  },
  de: {
    dir: 'ltr',
    brandSub: '6 Tracks · 24 Module · 6 Live-$0-Labs · Python 3.15 / TS / C# / Java',
    heroBadge: 'APACHE-2.0 · $0 LOKAL · KEIN CLOUD-LOCK-IN',
    heroTitle: 'Von Null zum Produktions-KI-Architekten — Interaktive Akademie',
    heroDesc:
      'Ein vereintes Curriculum für Deep Learning, Generative KI, Hybrid-RAG, KI-Agenten, Code-Mode MCP (-98.4% Tokens), Edge-SLMs und KI-Sicherheit mit 6 interaktiven Browser-Labs.',
    navCurriculum: '1. Lehrplan (24 Module)',
    navLabs: '2. 6 Interaktive Labs',
    navCertificate: '3. Fortschritt & SVG-Zertifikat',
    navPolyglot: '4. Polyglot-Labs & CLI',
    searchPlaceholder: 'Thema suchen (RAG, MCP, Quantisierung, Backprop)...',
    allTracks: 'Alle 6 Tracks',
    openLab: 'Interaktives Lab öffnen',
    checkAnswer: 'Antwort prüfen (+100 XP)',
    completed: 'ABGESCHLOSSEN',
    xpLabel: 'XP',
    certTitle: 'Fortschritt & Herunterladbares SVG-Zertifikat',
    certDesc: 'Löse Quizfragen über alle 6 Tracks und lade dein persönliches Vektor-Zertifikat herunter.',
    certNamePlaceholder: 'Dein vollständiger Name',
    certDownload: 'SVG-Zertifikat herunterladen',
    polyTitle: 'Lokale $0-Labs in Python 3.15, TypeScript, C# & Java',
    polyDesc: 'Anbieterneutraler Code für Ollama, Gemini, Claude oder OpenAI ohne Azure-Zwang.',
    ctaTitle: 'Open-Source-Curriculum (Apache-2.0) · Von KRONVEX',
    ctaSub: 'Entdecke kronvex-cli, kronvex-mcp, kronvex-api und 7 Produktions-Templates.',
    ctaBtn: 'KRONVEX ansehen',
  },
  zh: {
    dir: 'ltr',
    brandSub: '6 条路线 · 24 门课程 · 6 个零成本交互实验室 · Python 3.15 / TS / C# / Java',
    heroBadge: 'APACHE-2.0 开源 · $0 本地运行 · 无云厂商锁定',
    heroTitle: '从零到生产级 AI 架构师 — 交互式开源人工智能学院',
    heroDesc:
      '整合深度学习基础、生成式 AI、混合 RAG、多智能体、Code-Mode MCP（节省 98.4% Token）、端侧小模型与 4 层 AI 安全防火墙，内置 6 个浏览器零成本交互实验。',
    navCurriculum: '1. 课程体系 (24 模块)',
    navLabs: '2. 6 个实时交互实验室',
    navCertificate: '3. 学习进度与 SVG 证书',
    navPolyglot: '4. 多语言实验与 CLI',
    searchPlaceholder: '搜索 AI 概念（RAG、MCP、量化、神经网络）...',
    allTracks: '全部 6 条路线',
    openLab: '打开交互实验室',
    checkAnswer: '检查答案 (+100 XP)',
    completed: '已完成',
    xpLabel: '经验值',
    certTitle: '学习进度与可下载 SVG 结业证书',
    certDesc: '完成 6 条路线的随堂测验（本地保存进度），即时生成专属矢量结业证书。',
    certNamePlaceholder: '输入你的姓名',
    certDownload: '下载 SVG 证书',
    polyTitle: '使用 Python 3.15、TypeScript、C# 与 Java 本地运行实验',
    polyDesc: '所有核心实验均提供厂商中立代码，直接对接 Ollama、Gemini、Claude 或 OpenAI。',
    ctaTitle: 'Apache-2.0 开源课程 · KRONVEX 打造',
    ctaSub: '探索 kronvex-cli、kronvex-mcp、kronvex-api 与 7 大生产级黄金模板。',
    ctaBtn: '访问 KRONVEX',
  },
};
