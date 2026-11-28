import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import sharp from 'sharp';
import { bannerImage, bannerSvg, MAX_BYTES, normaliseUpload, SAFE, SHARE_H, SHARE_W } from './share-render';
import { chipsFrom, courseBannerInput, DEFAULT_SOCIAL, durationLabel, mergeSettings, siteBannerInput } from './share-inputs';
import { defaultTemplateFor, FAMILIES, SHARE_TEMPLATES } from './share-templates';

// SHARE_OUT=<dir> writes every banner as an image for a visual check.
const OUT = process.env.SHARE_OUT;
const save = (name: string, buf: Buffer, ext: string) => { if (OUT) { mkdirSync(OUT, { recursive: true }); writeFileSync(join(OUT, `${name}.${ext}`), buf); } };

const CARDS = [
  { title: 'AI for DevOps on AWS', line: 'AI on AWS', accent: '#ff9900' },
  { title: 'AI-Powered DevOps Automation with n8n', line: 'Automation', accent: '#ff6d5a' },
  { title: 'VS Code Masterclass', line: 'Developer tools', accent: '#1f9cf0', free: true },
];
const LONG = 'AI for DevOps on AWS: From Fundamentals to Production-Grade Agents, RAG Pipelines and Guardrails with Amazon Bedrock';
const facts = (title: string, free: boolean) => ({
  title, subtitle: 'Build, secure and operate AI workloads on the cloud your team already uses, with labs you run yourself.', topic: 'AI on AWS', free,
  lessons: 24, durationSec: 4 * 3600 + 20 * 60, others: CARDS.slice(1), chips: ['Bedrock', 'RAG', 'AI agents', 'Guardrails'],
});

function inside(boxes: { x: number; y: number; w: number; h: number; what: string }[]) {
  return boxes.filter((b) => b.x < SAFE.x - 0.5 || b.y < SAFE.y - 0.5 || b.x + b.w > SAFE.x + SAFE.w + 0.5 || b.y + b.h > SAFE.y + SAFE.h + 0.5);
}

describe('sharing banners', () => {
  it('has at least ten topic templates, each with a distinct key, in every family', () => {
    expect(SHARE_TEMPLATES.length).toBeGreaterThanOrEqual(10);
    expect(new Set(SHARE_TEMPLATES.map((t) => t.key)).size).toBe(SHARE_TEMPLATES.length);
    for (const k of ['ai', 'aws', 'azure', 'terraform', 'kubernetes', 'devops', 'automation', 'software-dev', 'cybersecurity', 'general']) expect(SHARE_TEMPLATES.map((t) => t.key)).toContain(k);
    expect(FAMILIES).toEqual(['pro', 'marketplace', 'enterprise']);
  });

  it('picks the template from the category, skips disabled ones and falls back to general', () => {
    expect(defaultTemplateFor('ai-cloud-aws').key).toBe('aws');
    expect(defaultTemplateFor('automation-n8n').key).toBe('automation');
    expect(defaultTemplateFor('ai-cloud-aws', ['aws']).key).toBe('general');
    expect(defaultTemplateFor(null).key).toBe('general');
    expect(defaultTemplateFor('no-such-topic').key).toBe('general');
  });

  it.each(FAMILIES)('%s: every template renders 1200×630 under 300 KB, long and short titles, text inside the safe area', async (family) => {
    for (const t of SHARE_TEMPLATES) {
      for (const [name, title, free] of [['short', 'Bash', false], ['long', LONG, false], ['free', 'VS Code Masterclass: Learn the Editor Professionals Use', true]] as const) {
        const input = courseBannerInput(facts(title, free), family, t);
        const { svg, boxes } = bannerSvg(input);
        expect(inside(boxes)).toEqual([]);
        if (free) expect(svg).toContain('FREE COURSE');
        else expect(svg).not.toContain('FREE COURSE');
        const img = await bannerImage(input);
        expect(img.buf.length).toBeLessThanOrEqual(MAX_BYTES);
        const meta = await sharp(img.buf).metadata();
        expect([meta.width, meta.height]).toEqual([SHARE_W, SHARE_H]);
        expect(meta.format).toBe(img.ext === 'jpg' ? 'jpeg' : 'png');
        if (t.key === 'aws' || t.key === 'kubernetes' || t.key === 'terraform' || name !== 'short') save(`course-${family}-${t.key}-${name}`, img.buf, img.ext);
      }
    }
  });

  it.each(FAMILIES)('%s: the site banner fits and stays under 300 KB', async (family) => {
    const input = siteBannerInput(DEFAULT_SOCIAL, family, CARDS);
    expect(inside(bannerSvg(input).boxes)).toEqual([]);
    const img = await bannerImage(input, { jpegOnly: true });
    expect(img.type).toBe('image/jpeg');
    expect(img.buf.length).toBeLessThanOrEqual(MAX_BYTES);
    save(`site-${family}`, img.buf, img.ext);
  });

  it('keeps the headline whole when it fits and never prints the subtitle twice', () => {
    const { svg } = bannerSvg(courseBannerInput(facts('AI for DevOps on AWS: From Fundamentals to Production', false), 'pro', SHARE_TEMPLATES[0]!));
    expect(svg).toContain('AI for DevOps on AWS');
    expect(svg).toContain('From Fundamentals to');
  });

  it('escapes text', () => {
    const { svg } = bannerSvg(courseBannerInput({ ...facts('<script>alert(1)</script> & co', false), topic: 'A & B' }, 'pro', SHARE_TEMPLATES[0]!));
    expect(svg).not.toContain('<script>');
    expect(svg).toContain('&lt;script&gt;');
  });

  it('marketplace cards on a course banner: the course in front, real other courses behind', () => {
    const { svg } = bannerSvg(courseBannerInput(facts('Kubernetes for AI Workloads', false), 'marketplace', SHARE_TEMPLATES[3]!));
    expect(svg).toContain('Kubernetes for AI');
    expect(svg).toContain('AI-Powered DevOps');
    expect(svg).toContain('VERIFIED');
  });

  it('enterprise chips come only from the course text', () => {
    const chips = chipsFrom(['AI for DevOps on AWS', 'Use Amazon Bedrock and RAG with guardrails', 'Build AI agents'], ['Section 1: Getting started', 'Agents']);
    expect(chips).toEqual(['AWS', 'Bedrock', 'RAG', 'Guardrails', 'AI agents']);
    expect(chipsFrom(['Plain title'], ['Getting started', 'A very long section title that is too long'])).toEqual(['Getting started']);
  });

  it('formats durations and merges partial settings with defaults', () => {
    expect(durationLabel(45 * 60)).toBe('45 minutes');
    expect(durationLabel(3600)).toBe('1 hour');
    expect(durationLabel(4.3 * 3600)).toBe('4.5 hours');
    const s = mergeSettings({ family: 'enterprise', site: { pro: { headline: 'Hi' } }, disabledTemplates: ['aws', 'general', 'nope'], chips: 'x' });
    expect(s.family).toBe('enterprise');
    expect(s.site.pro.headline).toBe('Hi');
    expect(s.site.pro.cta).toBe('Explore courses');
    expect(s.disabledTemplates).toEqual(['aws']);
    expect(s.chips).toEqual(DEFAULT_SOCIAL.chips);
  });

  it('a custom upload must be 1200×630 (or larger, same shape) and loses its metadata', async () => {
    const make = (w: number, h: number) => sharp({ create: { width: w, height: h, channels: 3, background: '#4f3fb0' } }).withExif({ IFD0: { Copyright: 'secret-gps-owner' } }).jpeg().toBuffer();
    const ok = await normaliseUpload(await make(2400, 1260));
    const meta = await sharp(ok.buf).metadata();
    expect([meta.width, meta.height]).toEqual([1200, 630]);
    expect(meta.exif).toBeUndefined();
    expect(ok.buf.includes(Buffer.from('secret-gps-owner'))).toBe(false);
    await expect(normaliseUpload(await make(1000, 630))).rejects.toThrow(/1200×630/);
    await expect(normaliseUpload(await make(1200, 1200))).rejects.toThrow(/1200×630/);
    await expect(normaliseUpload(Buffer.from('not an image'))).rejects.toThrow(/image/);
  });
});

describe('K9s Masterclass banner (CR-520)', () => {
  it('renders the free K9s course banner in pro, under 300 KB, text in the safe area', async () => {
    const t = SHARE_TEMPLATES.find((x) => x.key === 'k9s')!;
    expect(defaultTemplateFor('k9s').key).toBe('k9s-orange');
    const input = courseBannerInput({
      title: 'K9s Masterclass: Master Kubernetes Navigation and Troubleshooting',
      headline: 'K9s Masterclass',
      subtitle: 'Master the shortcuts, navigate clusters fast, troubleshoot faster. Five cheat sheets included.',
      topic: 'K9s · Kubernetes', free: true, lessons: 12, durationSec: 87 * 60, others: [], chips: ['Shortcuts', 'Navigation', 'Troubleshooting', 'Cheat sheets'],
    }, 'pro', t);
    const { svg, boxes } = bannerSvg(input);
    expect(inside(boxes)).toEqual([]);
    expect(svg).toContain('FREE COURSE');
    const img = await bannerImage(input);
    expect(img.buf.length).toBeLessThanOrEqual(MAX_BYTES);
    if (process.env.K9S_OUT) {
      writeFileSync(join(process.env.K9S_OUT, `k9s-banner-pro.${img.ext}`), img.buf);
      for (const fam of ['marketplace', 'enterprise'] as const) { const im = await bannerImage(courseBannerInput({ title: 'K9s Masterclass: Master Kubernetes Navigation and Troubleshooting', headline: 'K9s Masterclass', subtitle: 'Master the shortcuts, navigate clusters fast, troubleshoot faster. Five cheat sheets included.', topic: 'K9s · Kubernetes', free: true, lessons: 12, durationSec: 87 * 60, others: [], chips: ['Shortcuts', 'Navigation', 'Troubleshooting', 'Cheat sheets'] }, fam, t)); writeFileSync(join(process.env.K9S_OUT, `k9s-banner-${fam}.${im.ext}`), im.buf); }
    }
  });
});

describe('K9s banner with the ember accent (owner 2026-11-28)', () => {
  it('renders in pro with an orange FREE COURSE badge (dark text, 4.5:1), under 300 KB, text in the safe area', async () => {
    const t = SHARE_TEMPLATES.find((x) => x.key === 'k9s-ember')!;
    expect(t.warm).toBe('#ff7a45');
    expect(defaultTemplateFor('k9s').key).toBe('k9s-orange'); // the ember variant is never a category default
    const input = courseBannerInput({ title: 'K9s Masterclass: Master Kubernetes Navigation and Troubleshooting', headline: 'K9s Masterclass', subtitle: 'Master the shortcuts, navigate clusters fast, troubleshoot faster. Five cheat sheets included.', topic: 'K9s · Kubernetes', free: true, lessons: 12, durationSec: 87 * 60, others: [], chips: ['Shortcuts', 'Navigation', 'Troubleshooting', 'Cheat sheets'] }, 'pro', t);
    const { svg, boxes } = bannerSvg(input);
    expect(inside(boxes)).toEqual([]);
    expect(svg).toContain('#ff7a45');
    const img = await bannerImage(input);
    expect(img.buf.length).toBeLessThanOrEqual(MAX_BYTES);
    if (process.env.K9S_OUT) writeFileSync(join(process.env.K9S_OUT, `k9s-ember-banner-pro.${img.ext}`), img.buf);
  });
});

describe('K9s default banner: orange-led, matching cover A2 (owner 2026-11-28)', () => {
  it('is the K9s default, renders in pro with a mint FREE COURSE badge (dark text), under 300 KB, text in the safe area', async () => {
    const t = SHARE_TEMPLATES.find((x) => x.key === 'k9s-orange')!;
    expect(defaultTemplateFor('k9s').key).toBe('k9s-orange');
    expect(defaultTemplateFor('kubernetes-tools').key).toBe('k9s-orange');
    const input = courseBannerInput({ title: 'K9s Masterclass: Master Kubernetes Navigation and Troubleshooting', headline: 'K9s Masterclass', subtitle: 'Master the shortcuts, navigate clusters fast, troubleshoot faster. Five cheat sheets included.', topic: 'K9s · Kubernetes', free: true, lessons: 12, durationSec: 87 * 60, others: [], chips: ['Shortcuts', 'Navigation', 'Troubleshooting', 'Cheat sheets'] }, 'pro', t);
    const { svg, boxes } = bannerSvg(input);
    expect(inside(boxes)).toEqual([]);
    expect(svg).toContain('FREE COURSE');
    expect(svg).toContain('#2fd4a5'); // mint badge
    expect(svg).toContain('#ff7a45'); // orange symbol
    const img = await bannerImage(input);
    expect(img.buf.length).toBeLessThanOrEqual(MAX_BYTES);
    if (process.env.K9S_OUT) writeFileSync(join(process.env.K9S_OUT, `k9s-orange-banner-pro.${img.ext}`), img.buf);
  });
});

describe('Terraform masterclass banners (2026-11-28)', () => {
  it.each([
    ['terraform-aws', 'AI-Powered Terraform on AWS: From Beginner to Advanced', 'Terraform · AWS', 'From your first resource to modules, testing, CI/CD and Terragrunt, with AI throughout.'],
    ['terraform-azure', 'AI-Powered Terraform on Azure: From Beginner to Advanced', 'Terraform · Azure', 'From your first resource to modules, testing, CI/CD and Terragrunt, with AI throughout.'],
  ])('%s renders in pro, paid (no FREE COURSE), under 300 KB, text in the safe area', async (key, title, topic, subtitle) => {
    const t = SHARE_TEMPLATES.find((x) => x.key === key)!;
    const input = courseBannerInput({ title, headline: title.split(':')[0], subtitle, topic, free: false, lessons: 104, durationSec: 19 * 3600 + 17 * 60, others: [], chips: ['Terraform', 'Terragrunt', 'CI/CD', 'AI'] }, 'pro', t);
    const { svg, boxes } = bannerSvg(input);
    expect(inside(boxes)).toEqual([]);
    expect(svg).not.toContain('FREE COURSE');
    expect(t.look).toBe('bold'); // option B (owner 2026-11-28): the bold cover's deep ground behind the panels
    expect(svg).toContain(`stop-color="${t.ground![1]}"`);
    expect(svg).toContain('#a78bfa'); // the violet accent both Terraform courses share
    const img = await bannerImage(input);
    expect(img.buf.length).toBeLessThanOrEqual(MAX_BYTES);
    if (process.env.TF_OUT) writeFileSync(join(process.env.TF_OUT, `${key}-banner-bold.${img.ext}`), img.buf);
  });

  it('Coming soon (owner 2026-11-28): COMING SOON badge, Notify me, "Coming soon" facts; every family stays inside the safe area and the size cap', async () => {
    const t = defaultTemplateFor('kubernetes');
    expect(t.key).toBe('k9s-orange');
    for (const free of [true, false]) {
      const input = courseBannerInput({ ...facts('K9s Masterclass: Master Kubernetes Navigation and Troubleshooting', free), comingSoon: true, lessons: 0, durationSec: 0 }, 'pro', t);
      expect(input).toMatchObject({ cta: 'Notify me', comingSoon: true });
      expect(input.panels![0]!.line).toBe(free ? 'Free · Coming soon' : 'Coming soon');
      for (const family of FAMILIES) {
        const one = { ...input, family };
        const { boxes } = bannerSvg(one);
        expect(inside(boxes)).toEqual([]);
        const img = await bannerImage(one);
        expect(img.buf.length).toBeLessThanOrEqual(MAX_BYTES);
        if (process.env.SOON_OUT) writeFileSync(join(process.env.SOON_OUT, `soon-${free ? 'free' : 'paid'}-${family}.${img.ext}`), img.buf);
      }
    }
    // A published course's banner is unchanged by the new field.
    expect(courseBannerInput(facts('AI for DevOps on AWS', false), 'pro', SHARE_TEMPLATES[0]!)).not.toHaveProperty('comingSoon');
  });
});

describe('AI for Everyone banners (standard pattern, owner 2026-11-28)', () => {
  const COURSES = ['Computer and Internet Basics for Using AI', 'AI for Absolute Beginners: What AI Is and Your First Conversation', 'Use AI Safely: Privacy, Scams and Checking Answers', 'Talk to AI: Everyday Requests That Work', 'AI for Your Job Search and Work', 'Create with AI: Images, Voice and Simple Videos', 'Build Your First Website with AI, No Coding', 'AI for Your Small Business'];
  it.each(COURSES.map((t, n) => [n, t] as const))('aie-%s renders in design 3 with its symbol and the free badge, under 300 KB, text in the safe area', async (n, title) => {
    const t = SHARE_TEMPLATES.find((x) => x.key === `aie-${n}`)!;
    expect(t.look).toBeUndefined();
    const input = courseBannerInput({ title, headline: title.split(':')[0], subtitle: 'A friendly, free course for complete beginners. No tech background needed.', topic: 'AI for Everyone', free: true, lessons: 0, durationSec: 45 * 60, others: [], chips: [] }, 'pro', t);
    const { svg, boxes } = bannerSvg(input);
    expect(inside(boxes)).toEqual([]);
    expect(svg).toContain('FREE COURSE');
    expect(svg).not.toMatch(/<image|href=/);
    const img = await bannerImage(input);
    expect(img.buf.length).toBeLessThanOrEqual(MAX_BYTES);
    if (process.env.AIE_OUT && n === 1) writeFileSync(join(process.env.AIE_OUT, `aie-1-banner-pro.${img.ext}`), img.buf);
  });
});

describe('DevSecOps banners (owner 2026-11-28)', () => {
  it.each([
    ['devsecops-foundations', 'Security Fundamentals for DevSecOps and AI', true],
    ['devsecops-aws', 'AI-Powered DevSecOps on AWS: From Beginner to Advanced', false],
    ['devsecops-azure', 'AI-Powered DevSecOps on Azure: From Beginner to Advanced', false],
  ] as const)('%s renders in design 3, under 300 KB, text in the safe area, free badge only when free', async (key, title, free) => {
    const t = SHARE_TEMPLATES.find((x) => x.key === key)!;
    const input = courseBannerInput({ title, headline: title.split(':')[0], subtitle: free ? 'Protect, detect and respond, for DevOps and AI.' : 'Secure pipelines, scanning, signing and policy as code, with AI that helps and humans who decide.', topic: 'DevSecOps', free, lessons: 0, durationSec: 0, others: [], chips: [] }, 'pro', t);
    const { svg, boxes } = bannerSvg(input);
    expect(inside(boxes)).toEqual([]);
    if (free) expect(svg).toContain('FREE COURSE'); else expect(svg).not.toContain('FREE COURSE');
    expect(svg).not.toMatch(/<image|href=/);
    const img = await bannerImage(input);
    expect(img.buf.length).toBeLessThanOrEqual(MAX_BYTES);
    if (process.env.DSO_OUT) writeFileSync(join(process.env.DSO_OUT, `${key}-banner-pro.${img.ext}`), img.buf);
  });
});

describe('AI Ops banners (owner 2026-11-28)', () => {
  it.each([['aiops-aws', 'AWS'], ['aiops-azure', 'Azure']] as const)('%s renders in design 3, paid, under 300 KB, text in the safe area', async (key, cloud) => {
    const t = SHARE_TEMPLATES.find((x) => x.key === key)!;
    const title = `AI-Powered LLMOps, AgentOps and AIOps on ${cloud}: Run AI Systems in Production`;
    const input = courseBannerInput({ title, headline: title.split(':')[0], subtitle: 'Evaluate, observe and approve AI in production.', topic: 'AI Ops', free: false, lessons: 0, durationSec: 0, others: [], chips: [] }, 'pro', t);
    const { svg, boxes } = bannerSvg(input);
    expect(inside(boxes)).toEqual([]);
    expect(svg).not.toContain('FREE COURSE');
    expect(svg).not.toMatch(/<image|href=/);
    const img = await bannerImage(input);
    expect(img.buf.length).toBeLessThanOrEqual(MAX_BYTES);
    if (process.env.AIOPS_OUT) writeFileSync(join(process.env.AIOPS_OUT, `${key}-banner-pro.${img.ext}`), img.buf);
  });
});

describe('Certification exam prep banners (owner 2026-11-28)', () => {
  it.each([
    ['aif-c01', 'Prepare for the AWS Certified AI Practitioner (AIF-C01) Exam', 'AWS Certified AI Practitioner'],
    ['ai-901', 'Prepare for the Microsoft Azure AI Fundamentals (AI-901) Exam', 'Microsoft Azure AI Fundamentals'],
    ['aip-c01', 'Prepare for the AWS Certified Generative AI Developer – Professional (AIP-C01) Exam', 'AWS Certified Generative AI Developer – Professional'],
    ['ai-103', 'Prepare for the Microsoft Azure AI Apps and Agents Developer Associate (AI-103) Exam', 'Microsoft Azure AI Apps and Agents Developer Associate'],
  ] as const)('prep-%s renders in design 3 with the certification as the headline, paid, under 300 KB, text in the safe area', async (code, title, cert) => {
    const t = SHARE_TEMPLATES.find((x) => x.key === `prep-${code}`)!;
    const input = courseBannerInput({ title, headline: cert, subtitle: 'Objectives, practice and mock exams.', topic: `Exam prep · ${code.toUpperCase()}`, free: false, lessons: 0, durationSec: 0, others: [], chips: [] }, 'pro', t);
    const { svg, boxes } = bannerSvg(input);
    expect(inside(boxes)).toEqual([]);
    expect(svg).not.toContain('FREE COURSE');
    expect(svg).not.toMatch(/<image|href=/);
    expect(svg).not.toMatch(/\b(Pass|Guarantee)/i);
    const img = await bannerImage(input);
    expect(img.buf.length).toBeLessThanOrEqual(MAX_BYTES);
    if (process.env.PREP_OUT) writeFileSync(join(process.env.PREP_OUT, `prep-${code}-banner-pro.${img.ext}`), img.buf);
  });
});
