import { type CourseMeta, labelText, scorePair, techTags } from './recommend-score';
import { DEFAULT_REC_SETTINGS, mergeRankings, mergeRecSettings, type Ranked } from './recommendations.service';

// The live catalogue (2026-11-28), as the engine sees it.
const course = (id: string, categorySlug: string, level: string, priceCents: number, text: string): CourseMeta => ({ id, categorySlug, level, priceCents, text });
const AWS = course('aws', 'cloud-ai', 'intermediate', 9999, 'AI for DevOps on AWS: From Fundamentals to Production. Build AI chatbots, RAG systems and troubleshooting agents on Amazon Bedrock with Terraform, Docker and least-privilege IAM, then run them like any other production service.');
const AZURE = course('azure', 'cloud-ai', 'intermediate', 9999, 'AI for DevOps on Azure: From Fundamentals to Production. Deploy models in Microsoft Foundry, build RAG with Azure AI Search and run troubleshooting agents, with Terraform, Docker, Entra ID and a clean exit every time.');
const N8N = course('n8n', 'automation-n8n', 'intermediate', 2999, 'AI-Powered DevOps Automation with n8n. Build the deployment notifications, Kubernetes alerts, incident workflows and daily reports DevOps teams rely on with n8n and Mattermost, then add AI summaries a human reviews.');
const INTRO = course('intro', 'ai-foundations', 'beginner', 0, 'Introduction to Artificial Intelligence for DevOps. The AI words and ideas every DevOps engineer needs, and a real 3 a.m. outage fixed by hand and then with an AI helper. Free, about 90 minutes.');
const VSC = course('vsc', 'developer-tools', 'beginner', 0, 'Visual Studio Code Masterclass for DevOps and AI. Set up VS Code as a DevOps engineer\'s workbench, learn its words and interface, and give AI coding agents the instructions and limits they need.');
const COOKING = course('cook', 'lifestyle', 'beginner', 1999, 'Italian cooking at home: pasta, sauces and bread for beginners.');
const MIN = DEFAULT_REC_SETTINGS.minScore;

describe('recommendation scoring (owner 2026-11-28)', () => {
  it('recognises technologies, with clouds kept apart', () => {
    expect([...techTags(AWS.text)]).toEqual(expect.arrayContaining(['aws', 'ai', 'rag', 'agents', 'terraform', 'docker', 'security']));
    expect(techTags(AWS.text).has('azure')).toBe(false);
    expect(techTags(AZURE.text).has('azure')).toBe(true);
  });

  it('pairs the AWS and Azure versions of one course as "Also on …"', () => {
    const a = scorePair(AWS, AZURE);
    expect(a.label).toBe('other-cloud');
    expect(a.cloud).toBe('Azure');
    expect(a.score).toBeGreaterThanOrEqual(MIN);
    expect(labelText(a.label, { cloud: a.cloud })).toBe('Also on Azure');
    expect(scorePair(AZURE, AWS).cloud).toBe('AWS');
  });

  it('leads the free intro to the paid masterclasses as the next step', () => {
    const r = scorePair(INTRO, AWS);
    expect(r.label).toBe('next');
    expect(r.score).toBeGreaterThanOrEqual(MIN);
  });

  it('offers the free courses as a warm-up or tool skills from a paid one, never as unrelated filler', () => {
    const w = scorePair(AWS, INTRO);
    expect(['warm-up', 'complements']).toContain(w.label);
    expect(labelText('warm-up', { free: true })).toBe('Free warm-up');
    expect(scorePair(N8N, VSC).label).not.toBe('other-cloud');
  });

  it('gives an unrelated course no score above the bar', () => {
    for (const s of [AWS, AZURE, N8N, INTRO, VSC]) expect(scorePair(s, COOKING).score).toBeLessThan(MIN);
  });

  it('uses published career paths: the following step is the next step', () => {
    const paths = new Map<string, [string, number][]>([['intro', [['p', 0]]], ['vsc', [['p', 1]]]]);
    const r = scorePair(INTRO, VSC, { paths });
    expect(r.label).toBe('next');
    expect(r.reasons).toContain('next step on a career path');
  });

  it('merges several sources: manual relations first, then the best automatic matches, no duplicates', () => {
    const r = (courseId: string, relation: 'manual' | 'auto', score: number): Ranked => ({ courseId, relation, label: 'complements', reason: '', score, reasons: [] });
    const merged = mergeRankings([[r('a', 'auto', 9), r('b', 'manual', 1)], [r('c', 'auto', 12), r('a', 'auto', 3), r('d', 'manual', 0)]]);
    expect(merged.map((x) => x.courseId)).toEqual(['b', 'd', 'c', 'a']);
  });

  it('settings: defaults, clamped numbers, unknown keys ignored', () => {
    expect(mergeRecSettings(undefined)).toEqual(DEFAULT_REC_SETTINGS);
    const s = mergeRecSettings({ minScore: 999, attributionDays: -4, locations: { cart: { enabled: false, max: 50 } }, excluded: ['x', 'x', 3], junk: true });
    expect(s.minScore).toBe(30);
    expect(s.attributionDays).toBe(1);
    expect(s.locations.cart).toEqual({ enabled: false, max: 6 });
    expect(s.locations.course).toEqual(DEFAULT_REC_SETTINGS.locations.course);
    expect(s.excluded).toEqual(['x']);
  });
});
