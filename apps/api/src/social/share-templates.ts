/**
 * Sharing banners (owner 2026-11-28, docs/SOCIAL_SHARING.md): the 1200×630 image WhatsApp, Facebook, LinkedIn, X and
 * Telegram show when someone shares the site or a course.
 *
 * A banner = one FAMILY (the layout the owner picked from the five designs) + one TOPIC TEMPLATE (the technology's
 * accent colours, symbol and name). Every topic template exists in every family, so a course keeps its topic look when
 * the family changes. Families:
 *   - `pro`         design 3 "Cloud and DevOps professional" (light sky-blue, two white panels): the DEFAULT;
 *   - `marketplace` design 4 "Premium learning marketplace" (violet, stacked real course cards, certificate seal);
 *   - `enterprise`  design 1 "Modern enterprise technology" (deep ink, blueprint grid, circuits, topic chips): the
 *                   night-blueprint course covers' family.
 * All symbols are original drawings: never AWS, Microsoft, HashiCorp, CNCF or other third-party logos.
 */

export const FAMILIES = ['pro', 'marketplace', 'enterprise'] as const;
export type Family = (typeof FAMILIES)[number];
export const DEFAULT_FAMILY: Family = 'pro';
export const FAMILY_NAMES: Record<Family, string> = {
  pro: 'Cloud and DevOps professional',
  marketplace: 'Premium learning marketplace',
  enterprise: 'Modern enterprise technology',
};

/** Symbols: cover motifs reused from covers/cover-render.ts plus five drawn for sharing banners in share-render.ts. */
export const SHARE_SYMBOLS = ['neural-net', 'cloud-chip', 'cloud-nodes', 'editor', 'flow-ai', 'loop', 'tf-blocks', 'k8s-wheel', 'shield-lock', 'brackets', 'spark', 'k9s-term', 'tf-aws', 'tf-azure',
  'aie-computer', 'aie-chat', 'aie-shield', 'aie-talk', 'aie-work', 'aie-create', 'aie-website', 'aie-shop',
  'dso-shield', 'dso-pipe-aws', 'dso-pipe-azure', 'aiops-console', 'prep-exam'] as const;
export type ShareSymbol = (typeof SHARE_SYMBOLS)[number];

export interface ShareTemplate {
  key: string;
  /** Shown in the pickers and as the topic panel's name on `pro` banners. */
  name: string;
  symbol: ShareSymbol;
  /** Main and second accent (#rrggbb). */
  a: string;
  b: string;
  /** Optional warm accent: the free badge and the symbol's highlights (K9s ember variant). */
  warm?: string;
  /** Optional colour of healthy status dots in the symbol (K9s orange-led: mint). */
  status?: string;
  /** Optional FREE COURSE badge fill (dark text on it); defaults to `warm`, then the standard greens. */
  badge?: string;
  /** `editorial`: design 3 drawn like the light-editorial cover (paper ground, the course colour as a block behind the panels). */
  look?: 'editorial' | 'bold';
  /** `bold`: the cover's deep ground (two stops) behind the panels, like the bold night-blueprint covers. */
  ground?: [string, string];
  /** Category slugs this template is the default for (first match wins, in list order). */
  topics: string[];
}

export const SHARE_TEMPLATES: ShareTemplate[] = [
  { key: 'aws', name: 'AWS', symbol: 'cloud-chip', a: '#ff9900', b: '#ffb84d', topics: ['ai-cloud-aws', 'aws'] },
  { key: 'azure', name: 'Azure', symbol: 'cloud-nodes', a: '#2f8ff0', b: '#6fb6ff', topics: ['ai-cloud-azure', 'azure'] },
  { key: 'terraform', name: 'Terraform', symbol: 'tf-blocks', a: '#8a5cf6', b: '#3db1ec', topics: ['terraform', 'infrastructure-as-code', 'iac'] },
  // The "kubernetes" category (owner 2026-11-28) holds only the K9s Masterclass today, so its default banner is K9s A2;
  // a later Kubernetes course sets course.share or this order moves the generic template back in front.
  // AI for Everyone (owner 2026-11-28: the standard pattern): one design-3 template per course in its cover's accent and
  // symbol; the course plans pick theirs (course.share), no category default.
  { key: 'aie-0', name: 'AI for Everyone', symbol: 'aie-computer', a: '#2dd4bf', b: '#99f6e4', topics: [] },
  { key: 'aie-1', name: 'AI for Everyone', symbol: 'aie-chat', a: '#ffc93c', b: '#ffe08a', topics: [] },
  { key: 'aie-2', name: 'AI for Everyone', symbol: 'aie-shield', a: '#4ade80', b: '#bbf7d0', topics: [] },
  { key: 'aie-3', name: 'AI for Everyone', symbol: 'aie-talk', a: '#ff7eb6', b: '#ffc1dc', topics: [] },
  { key: 'aie-4', name: 'AI for Everyone', symbol: 'aie-work', a: '#5cb8ff', b: '#bfe3ff', topics: [] },
  { key: 'aie-5', name: 'AI for Everyone', symbol: 'aie-create', a: '#c084fc', b: '#e9d5ff', topics: [] },
  { key: 'aie-6', name: 'AI for Everyone', symbol: 'aie-website', a: '#a3e635', b: '#d9f99d', topics: [] },
  { key: 'aie-7', name: 'AI for Everyone', symbol: 'aie-shop', a: '#ff8a5c', b: '#ffc4ab', topics: [] },
  // DevSecOps (owner 2026-11-28): the covers' colours and drawings; the course plans pick theirs (course.share).
  { key: 'devsecops-foundations', name: 'DevSecOps', symbol: 'dso-shield', a: '#ff5a6e', b: '#ffc2ca', topics: [] },
  { key: 'devsecops-aws', name: 'DevSecOps on AWS', symbol: 'dso-pipe-aws', a: '#ffa62b', b: '#ffd59a', topics: [] },
  { key: 'devsecops-azure', name: 'DevSecOps on Azure', symbol: 'dso-pipe-azure', a: '#4aa3ff', b: '#bcdcff', topics: [] },
  // AI Ops on AWS / Azure (owner 2026-11-28): the covers' colours and ops-console drawing; picked in the plans.
  { key: 'aiops-aws', name: 'AI Ops on AWS', symbol: 'aiops-console', a: '#e89b2a', b: '#8b6cf0', topics: [] },
  { key: 'aiops-azure', name: 'AI Ops on Azure', symbol: 'aiops-console', a: '#18b4a6', b: '#3b8eea', topics: [] },
  // Certification exam prep (owner 2026-11-28): the covers' colours and exam drawing; plans pick theirs and set the
  // certification name as the banner headline (course.share.headline).
  { key: 'prep-aif-c01', name: 'AIF-C01', symbol: 'prep-exam', a: '#f0b23c', b: '#ffcf70', topics: [] },
  { key: 'prep-ai-901', name: 'AI-901', symbol: 'prep-exam', a: '#38a8e0', b: '#7dd3fc', topics: [] },
  { key: 'prep-aip-c01', name: 'AIP-C01', symbol: 'prep-exam', a: '#e0602e', b: '#ef7a4a', topics: [] },
  { key: 'prep-ai-103', name: 'AI-103', symbol: 'prep-exam', a: '#5a78f0', b: '#7c9cff', topics: [] },
  { key: 'k9s-orange', name: 'K9s', symbol: 'k9s-term', a: '#ff7a45', b: '#2fd4a5', status: '#2fd4a5', badge: '#2fd4a5', topics: ['kubernetes', 'kubernetes-tools', 'k9s'] },
  { key: 'kubernetes', name: 'Kubernetes', symbol: 'k8s-wheel', a: '#3a7bf0', b: '#58c3f2', topics: ['kubernetes', 'containers'] },
  // K9s Masterclass (CR-520): the cover's original terminal-and-key-caps symbol, mint accent (never the K9s dog).
  // K9s default (owner 2026-11-28 picked cover A2 "orange-led"): orange symbol and accents, mint for healthy rows and the
  // FREE COURSE badge, as on the cover. The mint versions below stay available per course.
  // Terraform masterclasses: the owner moved to option B bold (2026-11-28), so their banners use the bold look: the cover's
  // deep cloud-coloured ground with its glow behind the panels, the plan-and-blocks symbol, the shared violet accent.
  { key: 'terraform-aws', name: 'Terraform on AWS', symbol: 'tf-aws', a: '#ff9900', b: '#a78bfa', status: '#4fd69a', look: 'bold', ground: ['#0e0c22', '#4a2408'], topics: [] },
  { key: 'terraform-azure', name: 'Terraform on Azure', symbol: 'tf-azure', a: '#2f8ff0', b: '#a78bfa', status: '#4fd69a', look: 'bold', ground: ['#08102e', '#0a3478'], topics: [] },
  { key: 'k9s', name: 'K9s', symbol: 'k9s-term', a: '#14a37a', b: '#2fd4a5', topics: [] },
  // Owner 2026-11-28 "a little bit of orange": the same mint with an ember accent; chosen per course (no category default).
  { key: 'k9s-ember', name: 'K9s', symbol: 'k9s-term', a: '#14a37a', b: '#2fd4a5', warm: '#ff7a45', topics: [] },
  { key: 'automation', name: 'Automation', symbol: 'flow-ai', a: '#ff6d5a', b: '#ff9f8f', topics: ['automation-n8n', 'automation'] },
  { key: 'software-dev', name: 'Software development', symbol: 'brackets', a: '#1f9cf0', b: '#5cc0ff', topics: ['developer-tools', 'vscode', 'programming', 'web-development'] },
  { key: 'cybersecurity', name: 'Security', symbol: 'shield-lock', a: '#14a37a', b: '#3fcf92', topics: ['security', 'devsecops', 'cybersecurity'] },
  { key: 'ai', name: 'AI', symbol: 'neural-net', a: '#8b7bff', b: '#3db1ec', topics: ['ai-fundamentals', 'ai-foundations', 'ai-for-devops', 'mcp-agents', 'mlops', 'llmops', 'prompt-engineering', 'cloud-ai', 'data'] },
  { key: 'devops', name: 'DevOps', symbol: 'loop', a: '#4f3fb0', b: '#3db1ec', topics: ['devops', 'cicd-gitops', 'linux', 'observability', 'sre', 'cloud', 'architecture'] },
  { key: 'general', name: 'DevOps Easy Learning', symbol: 'spark', a: '#4f3fb0', b: '#1e9bd7', topics: ['general'] },
];
export const FALLBACK_SHARE_TEMPLATE = 'general';
export const SHARE_TEMPLATE_KEYS = SHARE_TEMPLATES.map((t) => t.key);

export const templateByKey = (key: string | null | undefined) => SHARE_TEMPLATES.find((t) => t.key === key);

/** The template a course in this category gets by default, skipping disabled ones; `general` is never disabled. */
export function defaultTemplateFor(categorySlug: string | null | undefined, disabled: readonly string[] = []): ShareTemplate {
  const ok = (t: ShareTemplate) => !disabled.includes(t.key) || t.key === FALLBACK_SHARE_TEMPLATE;
  return (categorySlug && SHARE_TEMPLATES.find((t) => ok(t) && t.topics.includes(categorySlug))) || templateByKey(FALLBACK_SHARE_TEMPLATE)!;
}
