import { writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { contrast, coverPng, coverSvg, esc, fitTitle, readableAccent, splitTitle } from './cover-render';
import { BLUEPRINT_TOPICS, BUILT_IN_TEMPLATES, LAYOUTS, MOTIFS, PALETTES } from './cover-templates';

describe('cover renderer', () => {
  it('fits titles within the line limit, shrinking before it ever cuts', () => {
    const short = fitTitle('Bash', 600, 3, 92, 46);
    expect(short).toMatchObject({ size: 92, lines: ['Bash'] });
    const long = fitTitle('AI for DevOps: from the vocabulary of AI to agents in production', 600, 4, 88, 46);
    expect(long.lines.length).toBeLessThanOrEqual(4);
    expect(long.lines.join(' ')).toBe('AI for DevOps: from the vocabulary of AI to agents in production');
  });

  it('shortens a title that cannot fit, and breaks a single word wider than the box', () => {
    const huge = fitTitle('word '.repeat(80).trim(), 600, 3, 88, 44);
    expect(huge.lines).toHaveLength(3);
    expect(huge.lines[2]!.endsWith('…')).toBe(true);
    const word = fitTitle('Supercalifragilisticexpialidocious-infrastructure-as-code-and-more', 600, 2, 80, 42);
    expect(word.lines.length).toBeLessThanOrEqual(2);
    expect(word.size).toBeGreaterThanOrEqual(28);
  });

  it('escapes the title in the drawing', () => {
    const svg = coverSvg({ layout: 'split', palette: PALETTES.midnight, motif: 'loop' }, { title: '<script>&"', topic: 'A & B' });
    expect(svg).not.toContain('<script>');
    expect(svg).toContain('&lt;script&gt;&amp;&quot;');
  });

  it('every built-in template renders a 1280x720 PNG, and keys are unique', () => {
    expect(new Set(BUILT_IN_TEMPLATES.map((t) => t.key)).size).toBe(BUILT_IN_TEMPLATES.length);
    expect(BUILT_IN_TEMPLATES.length).toBeGreaterThanOrEqual(52);
    for (const t of BUILT_IN_TEMPLATES) {
      expect(LAYOUTS).toContain(t.layout);
      expect(MOTIFS).toContain(t.motif);
      const png = coverPng({ layout: t.layout, palette: PALETTES[t.palette], motif: t.motif }, { title: 'Kubernetes Networking', topic: 'Kubernetes' });
      expect(png.subarray(1, 4).toString()).toBe('PNG');
      expect(png.readUInt32BE(16)).toBe(1280);
      expect(png.readUInt32BE(20)).toBe(720);
    }
  });
});

describe('night-blueprint family (owner 2026-11-27)', () => {
  const CASES: [string, string, string][] = [
    ['blueprint-aws', 'AI for DevOps on AWS: From Fundamentals to Production', 'AWS · Amazon Bedrock'],
    ['blueprint-azure', 'AI for DevOps on Azure: From Fundamentals to Production', 'Microsoft Azure · Foundry'],
    ['blueprint-ai', 'Introduction to AI for DevOps', 'Artificial Intelligence'],
    ['blueprint-vscode', 'VS Code Masterclass for DevOps and AI', 'Visual Studio Code'],
    ['blueprint-n8n', 'AI-Powered DevOps Automation with n8n', 'n8n · Automation'],
    ['blueprint-k9s', 'K9s Masterclass: Master Kubernetes Navigation and Troubleshooting', 'K9s · Kubernetes'],
    ['blueprint-k9s-keys', 'K9s Masterclass: Master Kubernetes Navigation and Troubleshooting', 'K9s · Kubernetes'],
    ['blueprint-k9s-ember', 'K9s Masterclass: Master Kubernetes Navigation and Troubleshooting', 'K9s · Kubernetes'],
    ['blueprint-k9s-keys-ember', 'K9s Masterclass: Master Kubernetes Navigation and Troubleshooting', 'K9s · Kubernetes'],
    ['blueprint-k9s-orange', 'K9s Masterclass: Master Kubernetes Navigation and Troubleshooting', 'K9s · Kubernetes'],
  ];
  const out = process.env.COVER_SAMPLES_DIR;

  it('splits "Title: Subtitle" and keeps other titles whole', () => {
    expect(splitTitle('AI for DevOps on AWS: From Fundamentals to Production')).toEqual({ main: 'AI for DevOps on AWS', sub: 'From Fundamentals to Production' });
    expect(splitTitle('Terraform Basics')).toEqual({ main: 'Terraform Basics', sub: null });
    expect(splitTitle('A: b')).toEqual({ main: 'A: b', sub: null });
  });

  it.each(CASES)('%s renders long and short titles at 1280x720 with no third-party logo', (key, title, topic) => {
    const t = BUILT_IN_TEMPLATES.find((x) => x.key === key)!;
    expect(t.layout).toBe('night-blueprint');
    const variants: [string, string][] = [['', title], ['-short', 'Bash'], ['-long', `${title} with Kubernetes, Terraform, GitHub Actions and Argo CD in production`]];
    for (const [suffix, tt] of variants) {
      const spec = { layout: t.layout, palette: PALETTES[t.palette], motif: t.motif };
      const svg = coverSvg(spec, { title: tt, topic });
      expect(svg).not.toMatch(/<image|href=/); // drawn shapes only: no embedded logo files
      const png = coverPng(spec, { title: tt, topic });
      expect(png.readUInt32BE(16)).toBe(1280);
      expect(png.readUInt32BE(20)).toBe(720);
      if (out) {
        writeFileSync(join(out, `${key}${suffix}.png`), png);
        if (!suffix) writeFileSync(join(out, `${key}-320.png`), coverPng(spec, { title: tt, topic }, 320));
      }
    }
  });

  it('a course in a mapped category is suggested its night-blueprint template first', () => {
    const sorted = BUILT_IN_TEMPLATES.map((t, i) => ({ t, sort: t.sort ?? (i + 1) * 10 })).sort((a, b) => a.sort - b.sort);
    const expected: [string, string][] = [['automation-n8n', 'blueprint-n8n'], [BLUEPRINT_TOPICS.aws[0], 'blueprint-aws'], [BLUEPRINT_TOPICS.azure[0], 'blueprint-azure'], [BLUEPRINT_TOPICS.ai[0], 'blueprint-ai'], [BLUEPRINT_TOPICS.vscode[0], 'blueprint-vscode']];
    for (const [slug, key] of expected) expect(sorted.find(({ t }) => t.topics.includes(slug))?.t.key).toBe(key);
  });
});

describe('light-editorial family, the approved alternative (owner 2026-11-27)', () => {
  const CASES: [string, string, string][] = [
    ['editorial-aws', 'AI for DevOps on AWS: From Fundamentals to Production', 'AWS · Amazon Bedrock'],
    ['editorial-azure', 'AI for DevOps on Azure: From Fundamentals to Production', 'Microsoft Azure · Foundry'],
    ['editorial-ai', 'Introduction to AI for DevOps', 'Artificial Intelligence'],
    ['editorial-vscode', 'VS Code Masterclass for DevOps and AI', 'Visual Studio Code'],
    ['editorial-n8n', 'AI-Powered DevOps Automation with n8n', 'n8n · Automation'],
    ['editorial-k9s', 'K9s Masterclass: Master Kubernetes Navigation and Troubleshooting', 'K9s · Kubernetes'],
    ['editorial-k9s-ember', 'K9s Masterclass: Master Kubernetes Navigation and Troubleshooting', 'K9s · Kubernetes'],
  ];
  const out = process.env.COVER_SAMPLES_DIR;

  it.each(CASES)('%s renders long and short titles at 1280x720 with no third-party logo', (key, title, topic) => {
    const t = BUILT_IN_TEMPLATES.find((x) => x.key === key)!;
    expect(t.layout).toBe('light-editorial');
    const variants: [string, string][] = [['', title], ['-short', 'Bash'], ['-long', `${title} with Kubernetes, Terraform, GitHub Actions and Argo CD in production`]];
    for (const [suffix, tt] of variants) {
      const spec = { layout: t.layout, palette: PALETTES[t.palette], motif: t.motif };
      const svg = coverSvg(spec, { title: tt, topic });
      expect(svg).not.toMatch(/<image|href=/);
      const png = coverPng(spec, { title: tt, topic });
      expect(png.readUInt32BE(16)).toBe(1280);
      expect(png.readUInt32BE(20)).toBe(720);
      if (out) {
        writeFileSync(join(out, `${key}${suffix}.png`), png);
        if (!suffix) writeFileSync(join(out, `${key}-320.png`), coverPng(spec, { title: tt, topic }, 320));
      }
    }
  });

  it('every text colour on the paper reaches 4.5:1 (the topic label is the accent, darkened where needed)', () => {
    for (const [key] of CASES) {
      const t = BUILT_IN_TEMPLATES.find((x) => x.key === key)!;
      const label = readableAccent(PALETTES[t.palette].a);
      expect(contrast(label, '#f7f8fc')).toBeGreaterThanOrEqual(4.5);
    }
    expect(contrast('#0f1330', '#f7f8fc')).toBeGreaterThanOrEqual(4.5); // title and DEL name
    expect(readableAccent('#ff9900')).not.toBe('#ff9900'); // AWS orange is too light for small text on paper
  });

  it('the blueprint family stays suggested first; editorial comes next as the alternative', () => {
    const sorted = BUILT_IN_TEMPLATES.map((t, i) => ({ t, sort: t.sort ?? (i + 1) * 10 })).sort((a, b) => a.sort - b.sort);
    for (const slug of ['automation-n8n', BLUEPRINT_TOPICS.aws[0], BLUEPRINT_TOPICS.azure[0], BLUEPRINT_TOPICS.ai[0], BLUEPRINT_TOPICS.vscode[0]]) {
      const keys = sorted.filter(({ t }) => t.topics.includes(slug)).map(({ t }) => t.key);
      expect(keys[0]).toMatch(/^blueprint-/);
      expect(keys[1]).toMatch(/^editorial-/);
    }
  });
});

describe('free-course tag (K9s brief 2026-11-28)', () => {
  const title = 'K9s Masterclass: Master Kubernetes Navigation and Troubleshooting';
  const out = process.env.K9S_OUT;
  it.each(['blueprint-k9s', 'editorial-k9s', 'blueprint-k9s-keys', 'blueprint-k9s-ember', 'editorial-k9s-ember', 'blueprint-k9s-keys-ember', 'blueprint-k9s-orange'])('%s draws FREE COURSE only for free courses, readable at 4.5:1', (key) => {
    const t = BUILT_IN_TEMPLATES.find((x) => x.key === key)!;
    const spec = { layout: t.layout, palette: PALETTES[t.palette], motif: t.motif };
    expect(coverSvg(spec, { title, topic: 'K9s · Kubernetes', free: true })).toContain('FREE COURSE');
    expect(coverSvg(spec, { title, topic: 'K9s · Kubernetes' })).not.toContain('FREE COURSE');
    expect(coverSvg(spec, { title, topic: 'K9s · Kubernetes', free: true })).not.toMatch(/<image|href=/);
    if (out) {
      writeFileSync(join(out, `${key}-free.png`), coverPng(spec, { title, topic: 'K9s · Kubernetes', free: true }));
      writeFileSync(join(out, `${key}-free-320.png`), coverPng(spec, { title, topic: 'K9s · Kubernetes', free: true }, 320));
      writeFileSync(join(out, `${key}.png`), coverPng(spec, { title, topic: 'K9s · Kubernetes' }));
    }
  });
  it('tag colours reach 4.5:1', () => {
    expect(contrast('#0b1030', '#3fcf92')).toBeGreaterThanOrEqual(4.5);
    expect(contrast('#ffffff', '#0f7a4f')).toBeGreaterThanOrEqual(4.5);
    expect(contrast(readableAccent(PALETTES['k9s-mint'].a), '#f7f8fc')).toBeGreaterThanOrEqual(4.5);
    expect(contrast(PALETTES['k9s-mint'].b, '#0b1030')).toBeGreaterThanOrEqual(4.5);
  });
  it('the ember variants: warm text pairs reach 4.5:1, mint labels stay readable, and the orange is not AWS orange', () => {
    const warm = PALETTES['k9s-mint-ember'].warm;
    expect(contrast('#0b1030', warm)).toBeGreaterThanOrEqual(4.5); // FREE COURSE on the night tag
    expect(contrast('#0f1330', warm)).toBeGreaterThanOrEqual(4.5); // FREE COURSE on the paper tag
    expect(contrast(PALETTES['k9s-ember'].b, '#0b1030')).toBeGreaterThanOrEqual(4.5); // mint topic label, orange-led
    expect(contrast(readableAccent(PALETTES['k9s-mint-ember'].a), '#f7f8fc')).toBeGreaterThanOrEqual(4.5);
    // Hue at least 10 degrees away from aws-orange (#ff9900, 36 degrees), so the course never reads as AWS.
    const hue = (h: string) => { const [r, g, b] = [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16) / 255) as [number, number, number]; const mx = Math.max(r, g, b); const d = mx - Math.min(r, g, b); const x = mx === r ? ((g - b) / d) % 6 : mx === g ? (b - r) / d + 2 : (r - g) / d + 4; return (x * 60 + 360) % 360; };
    expect(hue(PALETTES['aws-orange'].a) - hue(warm)).toBeGreaterThanOrEqual(10);
    expect(PALETTES['k9s-ember'].a).toBe(warm);
  });
});

describe('K9s default cover (owner 2026-11-28 picked A2)', () => {
  it('suggests blueprint-k9s-orange first for the K9s categories, editorial-k9s-ember next, and keeps the other options', () => {
    const sorted = BUILT_IN_TEMPLATES.map((t, i) => ({ t, sort: t.sort ?? (i + 1) * 10 })).sort((a, b) => a.sort - b.sort);
    for (const slug of BLUEPRINT_TOPICS.k9s) {
      const keys = sorted.filter(({ t }) => t.topics.includes(slug)).map(({ t }) => t.key);
      expect(keys.slice(0, 2)).toEqual(['blueprint-k9s-orange', 'editorial-k9s-ember']);
      for (const k of ['blueprint-k9s', 'editorial-k9s', 'blueprint-k9s-keys', 'blueprint-k9s-ember', 'blueprint-k9s-keys-ember']) expect(keys).toContain(k);
    }
  });
  it('the orange-led FREE COURSE tag stays mint with dark text (4.5:1)', () => {
    expect(contrast('#141833', '#2fd4a5')).toBeGreaterThanOrEqual(4.5);
  });
});

describe('Terraform masterclass covers (options for the owner, 2026-11-28)', () => {
  const COURSES: [string, string][] = [
    ['aws', 'AI-Powered Terraform on AWS: From Beginner to Advanced'],
    ['azure', 'AI-Powered Terraform on Azure: From Beginner to Advanced'],
  ];
  const out = process.env.TF_OUT;
  it.each(COURSES)('%s: three options render at 1280x720, drawn shapes only, never a free tag', (cloud, title) => {
    for (const key of [`blueprint-terraform-${cloud}`, `blueprint-terraform-${cloud}-bold`, `editorial-terraform-${cloud}`]) {
      const t = BUILT_IN_TEMPLATES.find((x) => x.key === key)!;
      expect(t.motif).toBe(`tf-${cloud}`);
      const spec = { layout: t.layout, palette: PALETTES[t.palette], motif: t.motif };
      const topic = 'Terraform · ' + (cloud === 'aws' ? 'AWS' : 'Azure');
      const svg = coverSvg(spec, { title, topic, free: false });
      expect(svg).not.toMatch(/<image|href=/);
      expect(svg).not.toContain('FREE COURSE');
      const png = coverPng(spec, { title, topic });
      expect(png.readUInt32BE(16)).toBe(1280);
      if (out) { writeFileSync(join(out, `${key}.png`), png); writeFileSync(join(out, `${key}-320.png`), coverPng(spec, { title, topic }, 320)); }
    }
  });
  it('labels stay readable: the violet accent on the night ground, the cloud colours on paper', () => {
    for (const k of ['tf-aws-bold', 'tf-azure-bold'] as const) expect(contrast(PALETTES[k].b, PALETTES[k].bg[0])).toBeGreaterThanOrEqual(4.5);
    for (const k of ['aws-orange', 'azure-blue'] as const) expect(contrast(readableAccent(PALETTES[k].a), '#f7f8fc')).toBeGreaterThanOrEqual(4.5);
  });
  it('each Terraform category is suggested the chosen light editorial cover first (owner 2026-11-28), then A and B', () => {
    const sorted = BUILT_IN_TEMPLATES.map((t, i) => ({ t, sort: t.sort ?? (i + 1) * 10 })).sort((a, b) => a.sort - b.sort);
    expect(sorted.filter(({ t }) => t.topics.includes('terraform-aws')).map(({ t }) => t.key)).toEqual(['editorial-terraform-aws', 'blueprint-terraform-aws', 'blueprint-terraform-aws-bold']);
    expect(sorted.filter(({ t }) => t.topics.includes('terraform-azure')).map(({ t }) => t.key)).toEqual(['editorial-terraform-azure', 'blueprint-terraform-azure', 'blueprint-terraform-azure-bold']);
  });
});

describe('AI for Everyone covers (owner 2026-11-28: course 1 keeps editorial-ai, 0 and 2–7 are editorial variations)', () => {
  const TITLES = [
    'Computer and Internet Basics for Using AI',
    'AI for Absolute Beginners: What AI Is and Your First Conversation',
    'Use AI Safely: Privacy, Scams and Checking Answers',
    'Talk to AI: Everyday Requests That Work',
    'AI for Your Job Search and Work',
    'Create with AI: Images, Voice and Simple Videos',
    'Build Your First Website with AI, No Coding',
    'AI for Your Small Business',
  ];
  const out = process.env.AIE_OUT;
  const keyOf = (n: number) => (n === 1 ? 'editorial-ai' : `editorial-aie-${n}`);
  it('all 8 render in the light-editorial layout with drawn shapes only, the topic label, the free tag and the whole title', () => {
    TITLES.forEach((title, n) => {
      const t = BUILT_IN_TEMPLATES.find((x) => x.key === keyOf(n))!;
      expect(t.layout).toBe('light-editorial');
      const spec = { layout: t.layout, palette: PALETTES[t.palette], motif: t.motif };
      const svg = coverSvg(spec, { title, topic: 'AI for Everyone', free: true });
      expect(svg).not.toMatch(/<image|href=/);
      expect(svg).toContain('FREE COURSE');
      expect(svg).not.toContain('…');
      for (const w of title.replace(/[:,]/g, '').split(' ')) expect(svg).toContain(esc(w));
      if (out) { writeFileSync(join(out, `final-${n}.png`), coverPng(spec, { title, topic: 'AI for Everyone', free: true })); writeFileSync(join(out, `final-${n}-320.png`), coverPng(spec, { title, topic: 'AI for Everyone', free: true }, 320)); }
    });
  });
  it('course 1 is the live editorial-ai cover, unchanged (no variation fields)', () => {
    const t = BUILT_IN_TEMPLATES.find((x) => x.key === 'editorial-ai')!;
    const p = PALETTES[t.palette] as { paper?: string; block?: string; deco?: string };
    expect([p.paper, p.block, p.deco]).toEqual([undefined, undefined, undefined]);
  });
  it('each variation has its own accent, paper, block and pattern combination, and the label reaches 4.5:1 on its paper', () => {
    const seen = new Set<string>();
    for (const n of [0, 2, 3, 4, 5, 6, 7]) {
      const p = PALETTES[`aie-${n}` as keyof typeof PALETTES] as { a: string; paper: string; block: string; deco: string };
      seen.add(p.a);
      expect(seen.has(PALETTES['ai-violet'].a)).toBe(false);
      expect(contrast(readableAccent(p.a, p.paper), p.paper)).toBeGreaterThanOrEqual(4.5);
      expect(contrast('#0f1330', p.paper)).toBeGreaterThanOrEqual(4.5);
      expect(contrast('#ffffff', '#0f7a4f')).toBeGreaterThanOrEqual(4.5);
    }
    expect(seen.size).toBe(7);
    expect(new Set([0, 2, 3, 4, 5, 6, 7].map((n) => { const p = PALETTES[`aie-${n}` as keyof typeof PALETTES] as { block: string; deco: string }; return `${p.block}/${p.deco}`; })).size).toBe(7);
  });
});
