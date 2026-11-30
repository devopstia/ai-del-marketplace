import { existsSync } from 'node:fs';
import { readFile } from 'node:fs/promises';
import { basename, dirname, isAbsolute, join } from 'node:path';
import { createHash } from 'node:crypto';

/**
 * Mock exams for certification prep courses (owner 2026-11-30; courses/certifications/mock-exam.schema.json). The video
 * team delivers `<course>/mock-exams/mock-1…4.json` and `pool.json`; the plan has quiz-only lessons
 * `<course>/mock-exams/mock-N` and `<course>/mock-exams/random-practice`. Each file becomes the lesson's mock exam
 * (quizzes.settings kind "mock"): duration, pass mark, scale, domains named after the plan's modules, and for the pool the
 * quick and full practice sizes.
 */
export const MOCK_LESSON = /(^|\/)mock-exams\/(mock-\d+|random-practice)$/;
/** Quick practice size (owner 2026-11-30: "Quick practice: 20 questions, 18 min" for AI-901, time in proportion). */
export const QUICK_PRACTICE = 20;

export interface MockApiQuestion { id: string; domain: string; objective?: string; type?: 'single' | 'multiple' | 'scenario'; scenario?: string | null; q: string; options: string[]; correct: number | number[]; why: string; explanations?: string[]; takeaway?: string; difficulty?: string }
export interface MockApiSettings {
  kind: 'mock'; exam?: string; durationMin: number; passingScore: number; scaleMin: number; scaleMax: number;
  domains: { id: string; name: string; count: number; module?: number }[];
  randomizeQuestions?: boolean; randomizeOptions?: boolean;
  practice?: { quick: { count: number; durationMin: number }; full: { count: number; durationMin: number } };
}
export interface MockRead { path: string; questions: MockApiQuestion[]; settings: MockApiSettings; sha: string; errors: string[]; warnings: string[] }

/** The delivered file for a mock lesson folder, or null when the folder isn't a mock lesson. */
export function mockSource(sourceDir: string, folder: string): string | null {
  const m = MOCK_LESSON.exec(folder);
  if (!m) return null;
  const dir = isAbsolute(folder) ? dirname(folder) : join(sourceDir, dirname(folder));
  return join(dir, m[2] === 'random-practice' ? 'pool.json' : `${basename(folder)}.json`);
}

/** "Domain 1: Fundamentals of AI and ML (20%)" → "Fundamentals of AI and ML"; "Identify AI concepts (40–45%)" → "Identify AI concepts". */
export const domainName = (sectionTitle: string) => sectionTitle.replace(/^Domain\s+\d+\s*[:.–-]\s*/i, '').replace(/\s*\([^)]*%\)\s*$/, '').trim();

const KEYS = new Set(['id', 'domain', 'objective', 'type', 'scenario', 'q', 'options', 'correct', 'why', 'explanations', 'takeaway', 'difficulty']);

/**
 * Reads and checks one mock file. `sections` are the plan's module titles; `base` = the number of the first module
 * (0 for prep courses: module 0 is the official exam, so domain 1 = the second module).
 */
export async function readMockFile(path: string, opts: { sections: string[]; base?: 0 | 1; practice: boolean }): Promise<MockRead> {
  const errors: string[] = [];
  const warnings: string[] = [];
  const text = await readFile(path, 'utf8');
  const sha = createHash('sha256').update(text).digest('hex');
  let raw: Record<string, unknown> = {};
  try { raw = JSON.parse(text) as Record<string, unknown>; } catch (e) { errors.push(`not valid JSON: ${(e as Error).message}`); }
  if (raw.kind !== 'mock-exam') errors.push('kind must be "mock-exam"');
  const durationMin = Number(raw.durationMin);
  const passingScore = Number(raw.passingScore);
  const scale = /^(\d+)\s*[-–]\s*(\d+)/.exec(String(raw.scale ?? ''));
  if (!Number.isInteger(durationMin) || durationMin < 1) errors.push('durationMin must be a whole number of minutes');
  if (!Number.isInteger(passingScore)) errors.push('passingScore is missing');
  if (!scale) errors.push('scale must look like "1-1000" or "100-1000"');
  const mix = (raw.domainMix && typeof raw.domainMix === 'object' ? raw.domainMix : {}) as Record<string, unknown>;
  const base = opts.base ?? 1;
  const domains = Object.entries(mix).map(([id, n]) => {
    const module = Number(id) - base;
    const title = opts.sections[module];
    if (!title) errors.push(`domain ${id} has no module in the plan`);
    return { id, name: title ? domainName(title) : `Domain ${id}`, count: Number(n), ...(title ? { module } : {}) };
  });
  if (!domains.length) errors.push('domainMix is missing');
  const questions: MockApiQuestion[] = [];
  const list = Array.isArray(raw.questions) ? raw.questions : [];
  if (!list.length) errors.push('no questions');
  const ids = new Set<string>();
  for (const [i, x] of list.entries()) {
    const q = { ...(x as Record<string, unknown>) };
    const n = `question ${i + 1}`;
    for (const k of Object.keys(q)) if (!KEYS.has(k)) { warnings.push(`${n}: field "${k}" is not used`); delete q[k]; }
    if (q.scenario === null || q.scenario === '') delete q.scenario;
    const options = Array.isArray(q.options) ? q.options.map(String) : [];
    const correct = q.correct;
    const set = Array.isArray(correct) ? correct : [correct];
    if (!set.every((c) => Number.isInteger(c) && (c as number) >= 0 && (c as number) < options.length)) errors.push(`${n}: correct must point at its options`);
    if (Array.isArray(correct) && correct.length < 2) errors.push(`${n}: a list of correct answers needs at least two`);
    if (Array.isArray(q.explanations) && q.explanations.length !== options.length) errors.push(`${n}: one explanation per option`);
    if (typeof q.id !== 'string' || !q.id) errors.push(`${n}: id is missing`);
    else if (ids.has(q.id)) errors.push(`${n}: id "${q.id}" is used twice`);
    else ids.add(q.id);
    if (!mix[String(q.domain)]) errors.push(`${n}: domain "${String(q.domain)}" is not in domainMix`);
    questions.push({ ...(q as unknown as MockApiQuestion), domain: String(q.domain) });
  }
  const full = domains.reduce((a, d) => a + d.count, 0);
  if (!opts.practice && full && full !== questions.length) warnings.push(`domainMix adds up to ${full} but the file has ${questions.length} questions`);
  for (const d of domains) {
    const have = questions.filter((q) => q.domain === d.id).length;
    if (!opts.practice && have !== d.count) warnings.push(`domain ${d.id}: ${have} questions, domainMix says ${d.count}`);
    if (opts.practice && have < d.count) errors.push(`domain ${d.id}: the pool has ${have} questions, a full exam needs ${d.count}`);
  }
  const settings: MockApiSettings = {
    kind: 'mock',
    ...(typeof raw.exam === 'string' ? { exam: raw.exam } : {}),
    durationMin, passingScore, scaleMin: scale ? Number(scale[1]) : 0, scaleMax: scale ? Number(scale[2]) : 1000,
    domains,
    randomizeQuestions: raw.randomizeQuestions !== false,
    randomizeOptions: raw.randomizeOptions !== false,
    ...(opts.practice
      ? { practice: { quick: { count: Math.min(QUICK_PRACTICE, full), durationMin: Math.max(1, Math.round((durationMin * Math.min(QUICK_PRACTICE, full)) / (full || 1))) }, full: { count: full, durationMin } } }
      : {}),
  };
  return { path, questions, settings, sha, errors, warnings };
}

export const isMockLesson = (folder: string) => MOCK_LESSON.test(folder);
export const mockFileExists = (sourceDir: string, folder: string) => { const p = mockSource(sourceDir, folder); return !!p && existsSync(p); };
