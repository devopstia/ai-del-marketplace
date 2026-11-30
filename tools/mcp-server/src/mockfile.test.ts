import assert from 'node:assert/strict';
import { mkdtemp, mkdir, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { test } from 'node:test';
import { domainName, isMockLesson, mockSource, readMockFile } from './mockfile.js';

const q = (id: string, domain: string, correct: number | number[]) => ({
  id, domain, objective: `${domain}.1.1`, type: Array.isArray(correct) ? 'multiple' : 'single', scenario: null, q: `Question ${id}?`,
  options: ['A', 'B', 'C', 'D'], correct, why: 'Why.', explanations: ['a', 'b', 'c', 'd'], takeaway: 't', difficulty: 'easy',
});
const header = { kind: 'mock-exam', exam: 'AI-901', title: 'Mock exam 1', durationMin: 45, passingScore: 700, scale: '1-1000 (estimated scaled score)', domainMix: { '1': 2, '2': 3 }, randomizeQuestions: true, randomizeOptions: true };
const sections = ['Inside the official exam', 'Identify AI concepts and capabilities (40–45%)', 'Implement AI solutions by using Microsoft Foundry (55–60%)', 'Final preparation'];

test('mock lessons: folder → delivered file; module titles → domain names', () => {
  assert.equal(isMockLesson('47-prep-ai-901/mock-exams/mock-1'), true);
  assert.equal(isMockLesson('47-prep-ai-901/mock-exams/random-practice'), true);
  assert.equal(isMockLesson('47-prep-ai-901/00-p901-cert'), false);
  assert.equal(mockSource('/src', '47-prep-ai-901/mock-exams/mock-3'), '/src/47-prep-ai-901/mock-exams/mock-3.json');
  assert.equal(mockSource('/src', '47-prep-ai-901/mock-exams/random-practice'), '/src/47-prep-ai-901/mock-exams/pool.json');
  assert.equal(mockSource('/src', '47-prep-ai-901/assessments'), null);
  assert.equal(domainName('Domain 1: Fundamentals of AI and ML (20%)'), 'Fundamentals of AI and ML');
  assert.equal(domainName('Identify AI concepts and capabilities (40–45%)'), 'Identify AI concepts and capabilities');
});

test('mock files: settings for the API (scale, domains on modules, practice sizes) and specific errors', async () => {
  const dir = await mkdtemp(join(tmpdir(), 'mock-'));
  await mkdir(join(dir, 'mock-exams'));
  const mock = join(dir, 'mock-exams', 'mock-1.json');
  await writeFile(mock, JSON.stringify({ ...header, questions: [q('a', '1', 0), q('b', '1', [1, 3]), q('c', '2', 2), q('d', '2', 1), q('e', '2', 0)] }));
  const r = await readMockFile(mock, { sections, base: 0, practice: false });
  assert.deepEqual(r.errors, []);
  assert.deepEqual(r.warnings, []);
  assert.deepEqual(r.settings, {
    kind: 'mock', exam: 'AI-901', durationMin: 45, passingScore: 700, scaleMin: 1, scaleMax: 1000, randomizeQuestions: true, randomizeOptions: true,
    domains: [{ id: '1', name: 'Identify AI concepts and capabilities', count: 2, module: 1 }, { id: '2', name: 'Implement AI solutions by using Microsoft Foundry', count: 3, module: 2 }],
  });
  assert.equal('scenario' in r.questions[0]!, false); // null scenario dropped
  assert.deepEqual(r.questions[1]!.correct, [1, 3]);

  const pool = join(dir, 'mock-exams', 'pool.json');
  const many = [...Array.from({ length: 30 }, (_, i) => q(`p1-${i}`, '1', 0)), ...Array.from({ length: 40 }, (_, i) => q(`p2-${i}`, '2', 1))];
  await writeFile(pool, JSON.stringify({ ...header, domainMix: { '1': 21, '2': 29 }, questions: many }));
  const p = await readMockFile(pool, { sections, base: 0, practice: true });
  assert.deepEqual(p.errors, []);
  assert.deepEqual(p.settings.practice, { quick: { count: 20, durationMin: 18 }, full: { count: 50, durationMin: 45 } });

  await writeFile(mock, JSON.stringify({ ...header, scale: 'out of 1000', questions: [q('a', '1', 9), q('a', '3', [1]), { ...q('c', '2', 1), explanations: ['x'] }] }));
  const bad = await readMockFile(mock, { sections, base: 0, practice: false });
  const text = bad.errors.join(' | ');
  assert.match(text, /scale must look like/);
  assert.match(text, /question 1: correct must point at its options/);
  assert.match(text, /question 2: a list of correct answers needs at least two/);
  assert.match(text, /question 2: id "a" is used twice/);
  assert.match(text, /question 2: domain "3" is not in domainMix/);
  assert.match(text, /question 3: one explanation per option/);
  // module 1 courses (no module 0): domain 1 = the first module
  await writeFile(mock, JSON.stringify({ ...header, domainMix: { '1': 1, '2': 1, '9': 0 }, questions: [q('a', '1', 0), q('b', '2', 0)] }));
  const one = await readMockFile(mock, { sections, practice: false });
  assert.equal(one.settings.domains[0]!.name, 'Inside the official exam');
  assert.match(one.errors.join(' '), /domain 9 has no module in the plan/);
});
