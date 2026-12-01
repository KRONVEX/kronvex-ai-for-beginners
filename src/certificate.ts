function escapeXml(raw: string): string {
  return raw
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

export function buildCompletionCertificateSvg(params: {
  learnerName: string;
  completedCount: number;
  totalModules: number;
  xp: number;
  issuedDate?: string;
}): string {
  const name = (params.learnerName.trim() || 'AI Builder').slice(0, 48);
  const dateStr = params.issuedDate ?? new Date().toISOString().slice(0, 10);
  const pct = Math.round((params.completedCount / Math.max(1, params.totalModules)) * 100);
  const tier =
    pct === 100
      ? 'DISTINCTION · FULL 24-MODULE MASTERY'
      : pct >= 50
        ? 'PRACTITIONER · ACTIVE AI ARCHITECT'
        : 'EXPLORER · IN PROGRESS';

  let hash = 2166136261;
  const seed = `${name}|${params.completedCount}|${params.xp}|${dateStr}`;
  for (let i = 0; i < seed.length; i++) {
    hash ^= seed.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }
  const certId = `KVX-AI-${Math.abs(hash).toString(16).toUpperCase().padStart(8, '0').slice(0, 8)}`;

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 620" width="1000" height="620" role="img" aria-label="KRONVEX AI For Beginners Completion Certificate">
  <defs>
    <linearGradient id="certBg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#050911"/>
      <stop offset="55%" stop-color="#0B1526"/>
      <stop offset="100%" stop-color="#060C16"/>
    </linearGradient>
    <linearGradient id="certLine" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stop-color="#00D4FF"/>
      <stop offset="50%" stop-color="#188AFF"/>
      <stop offset="100%" stop-color="#22E53A"/>
    </linearGradient>
  </defs>
  <rect width="1000" height="620" rx="24" fill="url(#certBg)"/>
  <rect x="20" y="20" width="960" height="580" rx="18" fill="none" stroke="url(#certLine)" stroke-width="2.2"/>
  <rect x="34" y="34" width="932" height="552" rx="12" fill="none" stroke="#1F3654" stroke-width="1"/>

  <g transform="translate(72, 68)">
    <rect width="276" height="32" rx="16" fill="#0B2038" stroke="#00D4FF" stroke-opacity="0.5"/>
    <circle cx="18" cy="16" r="5" fill="#22E53A"/>
    <text x="32" y="21" fill="#00D4FF" font-family="Segoe UI, Inter, sans-serif" font-size="12" font-weight="700" letter-spacing="1.2">KRONVEX AI ACADEMY · APACHE-2.0</text>
  </g>

  <text x="72" y="154" fill="#8EA6C5" font-family="Segoe UI, Inter, sans-serif" font-size="16" font-weight="600" letter-spacing="2.4">CERTIFICATE OF TECHNICAL COMPLETION</text>
  <text x="72" y="226" fill="#F2F8FF" font-family="Segoe UI, Inter, sans-serif" font-size="48" font-weight="800">${escapeXml(name)}</text>
  <rect x="72" y="246" width="320" height="4" rx="2" fill="url(#certLine)"/>

  <text x="72" y="296" fill="#C4D6EC" font-family="Segoe UI, Inter, sans-serif" font-size="19">For hands-on mastery in KRONVEX AI For Beginners — Unified 6-Track Curriculum</text>
  <text x="72" y="328" fill="#8EA6C5" font-family="Consolas, monospace" font-size="14">Foundations · GenAI &amp; Hybrid RAG · Agents &amp; Code-Mode MCP · Edge SLMs · Polyglot · AI Security</text>

  <g transform="translate(72, 376)">
    <rect width="250" height="82" rx="12" fill="#0A1628" stroke="#1E3554"/>
    <text x="20" y="32" fill="#8EA6C5" font-family="Consolas, monospace" font-size="12">MODULES COMPLETED</text>
    <text x="20" y="64" fill="#00D4FF" font-family="Segoe UI, Inter, sans-serif" font-size="28" font-weight="800">${params.completedCount} / ${params.totalModules} (${pct}%)</text>

    <rect x="274" width="230" height="82" rx="12" fill="#0A1628" stroke="#1E3554"/>
    <text x="294" y="32" fill="#8EA6C5" font-family="Consolas, monospace" font-size="12">EARNED XP</text>
    <text x="294" y="64" fill="#22E53A" font-family="Segoe UI, Inter, sans-serif" font-size="28" font-weight="800">${params.xp} XP</text>

    <rect x="528" width="328" height="82" rx="12" fill="#0A1628" stroke="#1E3554"/>
    <text x="548" y="32" fill="#8EA6C5" font-family="Consolas, monospace" font-size="12">STANDING</text>
    <text x="548" y="60" fill="#FFE024" font-family="Consolas, monospace" font-size="13" font-weight="700">${escapeXml(tier)}</text>
  </g>

  <line x1="72" y1="504" x2="928" y2="504" stroke="#1B304D" stroke-width="1"/>
  <text x="72" y="544" fill="#EDF4FF" font-family="Segoe UI, Inter, sans-serif" font-size="16" font-weight="700">Khalid Naami · Founder &amp; Lead Architect, KRONVEX</text>
  <text x="72" y="568" fill="#8EA6C5" font-family="Consolas, monospace" font-size="12">https://kronvex.org · https://github.com/KRONVEX</text>
  <text x="928" y="544" text-anchor="end" fill="#00D4FF" font-family="Consolas, monospace" font-size="13" font-weight="700">ID: ${certId}</text>
  <text x="928" y="568" text-anchor="end" fill="#8EA6C5" font-family="Consolas, monospace" font-size="12">Issued: ${escapeXml(dateStr)}</text>
</svg>`;
}
