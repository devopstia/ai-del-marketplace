import { writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { contrast, coverPng, coverSvg, esc, examTitle, fitTitle, readableAccent, splitTitle } from './cover-render';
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

describe('AI for Everyone covers (owner 2026-11-28: the K9s cover style)', () => {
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
  const CHIPS = [['tab', 'copy', 'paste'], ['Ask', 'Follow up', 'New chat'], ['Private', 'Check', 'Safe'], ['Email', 'Letter', 'Plan'], ['CV', 'Letter', 'Interview'], ['Image', 'Voice', 'Video'], ['Build', 'Edit', 'Publish'], ['Posts', 'Replies', 'Prices']];
  const out = process.env.AIE_OUT;
  it('blueprint-aie-0…7: night blueprint, drawn shapes only, label and free pills, the chips, the whole title', () => {
    TITLES.forEach((title, n) => {
      const t = BUILT_IN_TEMPLATES.find((x) => x.key === `blueprint-aie-${n}`)!;
      expect(t.layout).toBe('night-blueprint');
      const spec = { layout: t.layout, palette: PALETTES[t.palette], motif: t.motif };
      const svg = coverSvg(spec, { title, topic: 'AI for Everyone', free: true });
      expect(svg).not.toMatch(/<image|href=/);
      expect(svg).toContain('FREE COURSE');
      expect(svg).toContain('AI for Everyone');
      for (const c of CHIPS[n]!) expect(svg).toContain(`>${c}</text>`);
      expect(svg).not.toContain('…');
      for (const w of title.replace(/[:,]/g, '').split(' ')) expect(svg).toContain(esc(w));
      if (out) { writeFileSync(join(out, `k9s-style-${n}.png`), coverPng(spec, { title, topic: 'AI for Everyone', free: true })); writeFileSync(join(out, `k9s-style-${n}-320.png`), coverPng(spec, { title, topic: 'AI for Everyone', free: true }, 320)); }
    });
  });
  it('editorial-ai stays untouched; eight distinct colours; white text and the light pill text reach 4.5:1 on both ground stops', () => {
    expect(BUILT_IN_TEMPLATES.find((x) => x.key === 'editorial-ai')).toMatchObject({ layout: 'light-editorial', palette: 'ai-violet', motif: 'neural-net' });
    const seen = new Set<string>();
    for (let n = 0; n < 8; n++) {
      const p = PALETTES[`aie-${n}` as keyof typeof PALETTES];
      seen.add(p.a);
      for (const g of p.bg) { expect(contrast('#ffffff', g)).toBeGreaterThanOrEqual(4.5); expect(contrast(p.b, g)).toBeGreaterThanOrEqual(4.5); expect(contrast(p.b, '#0d122e')).toBeGreaterThanOrEqual(4.5); }
    }
    expect(seen.size).toBe(8);
  });
});

describe('DevSecOps covers (owner 2026-11-28, the K9s / AI for Everyone pattern)', () => {
  const COURSES: [string, string, boolean, string[]][] = [
    ['foundations', 'Security Fundamentals for DevSecOps and AI', true, ['Protect', 'Detect', 'Respond']],
    ['aws', 'AI-Powered DevSecOps on AWS: From Beginner to Advanced', false, ['Scan', 'Sign', 'Deploy']],
    ['azure', 'AI-Powered DevSecOps on Azure: From Beginner to Advanced', false, ['Scan', 'Sign', 'Deploy']],
  ];
  const out = process.env.DSO_OUT;
  it.each(COURSES)('blueprint-devsecops-%s: night blueprint, drawn shapes only, DevSecOps pill, chips, free pill only when free, whole title', (k, title, free, chips) => {
    const t = BUILT_IN_TEMPLATES.find((x) => x.key === `blueprint-devsecops-${k}`)!;
    expect(t.layout).toBe('night-blueprint');
    expect(t.topics).toContain('security');
    const spec = { layout: t.layout, palette: PALETTES[t.palette], motif: t.motif };
    const svg = coverSvg(spec, { title, topic: 'DevSecOps', free });
    expect(svg).not.toMatch(/<image|href=/);
    expect(svg).toContain('>DevSecOps</text>');
    for (const c of chips) expect(svg).toContain(`>${c}</text>`);
    if (free) expect(svg).toContain('FREE COURSE'); else expect(svg).not.toContain('FREE COURSE');
    expect(svg).not.toContain('…');
    for (const w of title.replace(/[:,]/g, '').split(' ')) expect(svg).toContain(esc(w));
    if (out) { writeFileSync(join(out, `devsecops-${k}.png`), coverPng(spec, { title, topic: 'DevSecOps', free })); writeFileSync(join(out, `devsecops-${k}-320.png`), coverPng(spec, { title, topic: 'DevSecOps', free }, 320)); }
  });
  it('three distinct colours; white and pill/chip text reach 4.5:1 on both ground stops and the window panel', () => {
    const ks = ['dso-foundations', 'dso-aws', 'dso-azure'] as const;
    expect(new Set(ks.map((k) => PALETTES[k].a)).size).toBe(3);
    expect(PALETTES['dso-aws'].a).not.toBe(PALETTES['aws-orange'].a);
    for (const k of ks) for (const g of [...PALETTES[k].bg, '#0d122e']) { expect(contrast('#ffffff', g)).toBeGreaterThanOrEqual(4.5); expect(contrast(PALETTES[k].b, g)).toBeGreaterThanOrEqual(4.5); }
  });
});

describe('AI Ops covers (owner 2026-11-28)', () => {
  const COURSES: [string, string][] = [
    ['aws', 'AI-Powered LLMOps, AgentOps and AIOps on AWS: Run AI Systems in Production'],
    ['azure', 'AI-Powered LLMOps, AgentOps and AIOps on Azure: Run AI Systems in Production'],
  ];
  const out = process.env.AIOPS_OUT;
  it.each(COURSES)('blueprint-aiops-%s: night blueprint, drawn shapes only, AI Ops pill, chips, no free pill, whole title', (k, title) => {
    const t = BUILT_IN_TEMPLATES.find((x) => x.key === `blueprint-aiops-${k}`)!;
    expect(t.layout).toBe('night-blueprint');
    const spec = { layout: t.layout, palette: PALETTES[t.palette], motif: t.motif };
    const svg = coverSvg(spec, { title, topic: 'AI Ops', free: false });
    expect(svg).not.toMatch(/<image|href=/);
    expect(svg).toContain('>AI Ops</text>');
    for (const c of ['Evaluate', 'Observe', 'Approve']) expect(svg).toContain(`>${c}</text>`);
    expect(svg).not.toContain('FREE COURSE');
    expect(svg).not.toContain('…');
    for (const w of title.replace(/[:,]/g, '').split(' ')) expect(svg).toContain(esc(w));
    if (out) { writeFileSync(join(out, `aiops-${k}.png`), coverPng(spec, { title, topic: 'AI Ops' })); writeFileSync(join(out, `aiops-${k}-320.png`), coverPng(spec, { title, topic: 'AI Ops' }, 320)); }
  });
  it('distinct from Terraform bold, DevSecOps and AI for DevOps; text reaches 4.5:1 on both ground stops and the panel', () => {
    const others = ['tf-aws-bold', 'tf-azure-bold', 'dso-foundations', 'dso-aws', 'dso-azure', 'aws-orange', 'azure-blue'] as const;
    for (const k of ['aiops-aws', 'aiops-azure'] as const) {
      for (const o of others) expect(PALETTES[k].a).not.toBe(PALETTES[o].a);
      for (const g of [...PALETTES[k].bg, '#0d122e']) { expect(contrast('#ffffff', g)).toBeGreaterThanOrEqual(4.5); expect(contrast(PALETTES[k].b, g)).toBeGreaterThanOrEqual(4.5); }
    }
    if (out) for (const [key, title, topic, free] of [['blueprint-terraform-aws-bold', 'AI-Powered Terraform on AWS: From Beginner to Advanced', 'Terraform · AWS', false], ['blueprint-terraform-azure-bold', 'AI-Powered Terraform on Azure: From Beginner to Advanced', 'Terraform · Azure', false], ['blueprint-devsecops-foundations', 'Security Fundamentals for DevSecOps and AI', 'DevSecOps', true], ['blueprint-devsecops-aws', 'AI-Powered DevSecOps on AWS: From Beginner to Advanced', 'DevSecOps', false], ['blueprint-devsecops-azure', 'AI-Powered DevSecOps on Azure: From Beginner to Advanced', 'DevSecOps', false], ['blueprint-aws', 'AI for DevOps on AWS: From Fundamentals to Production', 'AWS · Amazon Bedrock', false], ['blueprint-azure', 'AI for DevOps on Azure: From Fundamentals to Production', 'Microsoft Azure · Foundry', false]] as const) {
      const t = BUILT_IN_TEMPLATES.find((x) => x.key === key)!;
      writeFileSync(join(out, `neighbour-${key}-320.png`), coverPng({ layout: t.layout, palette: PALETTES[t.palette], motif: t.motif }, { title, topic, free }, 320));
    }
  });
});

describe('Certification exam prep covers (owner 2026-11-28)', () => {
  const COURSES: [string, string][] = [
    ['aif-c01', 'Prepare for the AWS Certified AI Practitioner (AIF-C01) Exam'],
    ['ai-901', 'Prepare for the Microsoft Azure AI Fundamentals (AI-901) Exam'],
    ['aip-c01', 'Prepare for the AWS Certified Generative AI Developer – Professional (AIP-C01) Exam'],
    ['ai-103', 'Prepare for the Microsoft Azure AI Apps and Agents Developer Associate (AI-103) Exam'],
  ];
  const out = process.env.PREP_OUT;
  it('reads "Prepare for the <certification> (<CODE>) Exam" titles', () => {
    expect(examTitle(COURSES[2]![1])).toEqual({ cert: 'AWS Certified Generative AI Developer – Professional', code: 'AIP-C01' });
    expect(examTitle('AI for DevOps on AWS: From Fundamentals to Production')).toBeNull();
  });
  it.each(COURSES)('blueprint-prep-%s: certification as the title, Exam prep + code pills, chips, every word drawn, no logos, no pass wording', (code, title) => {
    const t = BUILT_IN_TEMPLATES.find((x) => x.key === `blueprint-prep-${code}`)!;
    expect(t.layout).toBe('night-blueprint');
    const spec = { layout: t.layout, palette: PALETTES[t.palette], motif: t.motif };
    const svg = coverSvg(spec, { title, topic: 'Certification prep', free: false });
    const ex = examTitle(title)!;
    expect(svg).not.toMatch(/<image|href=/);
    expect(svg).toContain('>Exam prep</text>');
    expect(svg).toContain(`>${ex.code}</text>`);
    for (const c of ['Objectives', 'Practice', 'Mock exams']) expect(svg).toContain(`>${c}</text>`);
    expect(svg).not.toMatch(/\b(Pass|Guarantee)/i);
    expect(svg).not.toContain('FREE COURSE');
    expect(svg).not.toContain('…');
    for (const w of `${ex.cert} Prepare for the ${ex.code} exam`.split(' ')) expect(svg).toContain(esc(w));
    if (out) { writeFileSync(join(out, `prep-${code}.png`), coverPng(spec, { title, topic: 'Certification prep' })); writeFileSync(join(out, `prep-${code}-320.png`), coverPng(spec, { title, topic: 'Certification prep' }, 320)); }
  });
  it('one colour per exam, distinct from every other cover palette; text and the code pill reach 4.5:1', () => {
    const mine = ['prep-aif-c01', 'prep-ai-901', 'prep-aip-c01', 'prep-ai-103'] as const;
    const others = Object.entries(PALETTES).filter(([k]) => !k.startsWith('prep-')).map(([, v]) => v.a);
    expect(new Set(mine.map((k) => PALETTES[k].a)).size).toBe(4);
    for (const k of mine) {
      expect(others).not.toContain(PALETTES[k].a);
      for (const g of [...PALETTES[k].bg, '#0d122e']) { expect(contrast('#ffffff', g)).toBeGreaterThanOrEqual(4.5); expect(contrast(PALETTES[k].b, g)).toBeGreaterThanOrEqual(4.5); }
      expect(contrast('#0b1030', PALETTES[k].a)).toBeGreaterThanOrEqual(4.5);
    }
    if (out) for (const [key, t, topic] of [['blueprint-aiops-aws', 'AI-Powered LLMOps, AgentOps and AIOps on AWS: Run AI Systems in Production', 'AI Ops'], ['blueprint-aiops-azure', 'AI-Powered LLMOps, AgentOps and AIOps on Azure: Run AI Systems in Production', 'AI Ops'], ['blueprint-devsecops-aws', 'AI-Powered DevSecOps on AWS: From Beginner to Advanced', 'DevSecOps'], ['blueprint-devsecops-azure', 'AI-Powered DevSecOps on Azure: From Beginner to Advanced', 'DevSecOps'], ['blueprint-terraform-aws-bold', 'AI-Powered Terraform on AWS: From Beginner to Advanced', 'Terraform · AWS'], ['blueprint-terraform-azure-bold', 'AI-Powered Terraform on Azure: From Beginner to Advanced', 'Terraform · Azure'], ['blueprint-aws', 'AI for DevOps on AWS: From Fundamentals to Production', 'AWS · Amazon Bedrock'], ['blueprint-azure', 'AI for DevOps on Azure: From Fundamentals to Production', 'Microsoft Azure · Foundry']] as const) {
      const tt = BUILT_IN_TEMPLATES.find((x) => x.key === key)!;
      writeFileSync(join(out, `neighbour-${key}-320.png`), coverPng({ layout: tt.layout, palette: PALETTES[tt.palette], motif: tt.motif }, { title: t, topic }, 320));
    }
  });
});
