/**
 * Automatic course recommendations (owner 2026-11-28; docs/COURSE_PLATFORM_REFERENCE.md › Recommendations).
 * Pure functions: a relevance score and a relationship label for a (source, target) pair, from the metadata courses
 * already have (category, level, price, title/subtitle/objectives words, published career paths). No AI service, no
 * per-course code: a new course is matched as soon as it is published. Unit-tested in recommend-score.spec.ts.
 */

export type RecLabel = 'next' | 'other-cloud' | 'warm-up' | 'tools' | 'complements' | 'explore';
export const REC_LABELS: RecLabel[] = ['next', 'other-cloud', 'warm-up', 'tools', 'complements', 'explore'];

export interface CourseMeta {
  id: string;
  categorySlug: string | null;
  level: 'beginner' | 'intermediate' | 'advanced' | string;
  priceCents: number;
  /** Title, subtitle and objectives joined. */
  text: string;
}

/** Technologies recognised in course text. Clouds are kept apart so AWS and Azure versions of one course pair up. */
const TECH: Record<string, RegExp> = {
  aws: /\b(aws|amazon|bedrock|eks|cloudwatch|s3)\b/i,
  azure: /\b(azure|foundry|entra|aks)\b/i,
  gcp: /\b(gcp|google cloud|vertex)\b/i,
  ai: /\b(ai|aiops|artificial intelligence|llms?|language models?|genai|machine learning|chatbots?)\b/i,
  agents: /\bagents?\b/i,
  rag: /\b(rag|retrieval)\b/i,
  mcp: /\b(mcp|model context protocol)\b/i,
  llmops: /\bllmops\b/i,
  prompt: /\bprompt/i,
  n8n: /\bn8n\b/i,
  automation: /\b(automation|automate|workflows?)\b/i,
  ops: /\b(monitoring|observability|incidents?|alerts?|alerting|on-call|triage)\b/i,
  terraform: /\bterraform\b/i,
  terragrunt: /\bterragrunt\b/i,
  kubernetes: /\b(kubernetes|k8s)\b/i,
  docker: /\b(docker|containers?)\b/i,
  cicd: /\b(ci\/cd|pipelines?|github actions|jenkins)\b/i,
  git: /\b(git|github|pull requests?)\b/i,
  vscode: /\b(vs ?code|visual studio code)\b/i,
  security: /\b(security|iam|least.privilege|guardrails?)\b/i,
  web: /\b(websites?|web apps?)\b/i,
  python: /\bpython\b/i,
  linux: /\b(linux|bash|shell)\b/i,
};
export const CLOUDS = ['aws', 'azure', 'gcp'] as const;
const CLOUD_NAME: Record<string, string> = { aws: 'AWS', azure: 'Azure', gcp: 'Google Cloud' };
const TOOLS = ['vscode'];
const LEVEL: Record<string, number> = { beginner: 0, intermediate: 1, advanced: 2 };
const STOP = new Set('the and for with your from that this into how what you will can are use using build run real one all its our more them then when where which while about over than each'.split(' '));

export function techTags(text: string): Set<string> {
  return new Set(Object.entries(TECH).filter(([, re]) => re.test(text)).map(([k]) => k));
}

function words(text: string): Set<string> {
  return new Set(text.toLowerCase().split(/[^a-z0-9+#]+/).filter((w) => w.length > 3 && !STOP.has(w)));
}

export interface PairContext {
  /** Positions of courses in published career paths: [pathId, position]. */
  paths?: Map<string, [string, number][]>;
}

export interface Scored { score: number; label: RecLabel; cloud?: string; reasons: string[] }

/** Relevance of `t` for someone looking at `s`. 0 = unrelated. */
export function scorePair(s: CourseMeta, t: CourseMeta, ctx: PairContext = {}): Scored {
  const reasons: string[] = [];
  let score = 0;
  const st = techTags(s.text);
  const tt = techTags(t.text);
  const sClouds = CLOUDS.filter((c) => st.has(c));
  const tClouds = CLOUDS.filter((c) => tt.has(c));
  const shared = [...st].filter((x) => tt.has(x) && !(CLOUDS as readonly string[]).includes(x));
  const sharedPts = Math.min(8, shared.length * 2);
  if (sharedPts) { score += sharedPts; reasons.push(`shared: ${shared.join(', ')}`); }
  const sameCat = !!s.categorySlug && s.categorySlug === t.categorySlug;
  if (sameCat) { score += 3; reasons.push('same category'); }
  const sw = words(s.text);
  const tw = words(t.text);
  const overlap = [...sw].filter((w) => tw.has(w)).length;
  const jac = overlap / Math.max(1, new Set([...sw, ...tw]).size);
  const wordPts = Math.min(3, Math.round(jac * 12));
  if (wordPts) { score += wordPts; reasons.push(`similar topics (${overlap} words)`); }

  let label: RecLabel = 'complements';
  let cloud: string | undefined;
  const sl = LEVEL[s.level] ?? 0;
  const tl = LEVEL[t.level] ?? 0;
  // The same course on another cloud: each names exactly one different cloud and they share the rest.
  if (sClouds.length === 1 && tClouds.length === 1 && sClouds[0] !== tClouds[0] && (shared.length >= 2 || sameCat)) {
    score += 6; label = 'other-cloud'; cloud = CLOUD_NAME[tClouds[0]!]; reasons.push(`same topic on ${cloud}`);
  } else if (s.priceCents === 0 && t.priceCents > 0 && shared.length) {
    // A free gateway leads to the paid course on the same subject.
    score += 3; label = 'next'; reasons.push('free course → paid next step');
  } else if (tl === sl + 1) {
    score += 2; label = 'next'; reasons.push('next level');
  } else if (t.priceCents === 0 && tl <= sl && (shared.length || sameCat)) {
    score += 1; label = 'warm-up'; reasons.push('free warm-up');
  }
  if (label === 'complements' && TOOLS.some((x) => tt.has(x) && !st.has(x)) && tt.size <= 6) {
    label = 'tools'; score += 1; reasons.push('tool skills');
  }
  // Published career paths: the step after this course is its natural next step.
  for (const [pathId, pos] of ctx.paths?.get(s.id) ?? []) {
    const tPos = ctx.paths?.get(t.id)?.find(([p]) => p === pathId)?.[1];
    if (tPos == null) continue;
    // A published path is an explicit learning order: it wins over the level/price guess (not over "other cloud").
    if (tPos === pos + 1) { score += 4; if (label !== 'other-cloud') label = 'next'; reasons.push('next step on a career path'); }
    else if (tPos === pos - 1) { score += 2; if (label === 'complements') label = 'warm-up'; reasons.push('earlier step on a career path'); }
  }
  return { score, label, cloud, reasons };
}

/** Text of a label as the card shows it ("Next step", "Also on Azure", "Free warm-up", …). */
export function labelText(label: RecLabel | string, opts: { cloud?: string; free?: boolean } = {}): string {
  switch (label) {
    case 'next': return 'Next step';
    case 'other-cloud': return opts.cloud ? `Also on ${opts.cloud}` : 'Same course, other cloud';
    case 'warm-up': return opts.free ? 'Free warm-up' : 'Warm-up';
    case 'tools': return 'Tool skills';
    case 'explore': return 'Explore this topic further';
    default: return 'Pairs well';
  }
}

/** The cloud a course is about (for "Also on Azure"), from its text. */
export function cloudOf(text: string): string | undefined {
  const tags = techTags(text);
  const c = CLOUDS.filter((x) => tags.has(x));
  return c.length === 1 ? CLOUD_NAME[c[0]!] : undefined;
}
