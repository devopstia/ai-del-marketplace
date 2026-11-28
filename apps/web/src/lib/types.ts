import type { LessonSizes } from "./data-saver";
// Shapes the web app works with. Raw API payloads pass through the normalizers in normalize.ts first,
// so small differences in the API's field names do not leak into components.

export type Role = "student" | "instructor" | "admin" | "super_admin";
export type Level = "beginner" | "intermediate" | "advanced";
export type CourseStatus = "draft" | "in_review" | "changes_requested" | "published" | "unpublished" | "rejected" | "coming_soon";

export interface Me {
  id: string;
  email: string;
  name: string;
  avatarUrl?: string | null;
  roles: Role[];
  status?: string;
  instructorStatus?: "pending" | "under_review" | "needs_info" | "approved" | "rejected" | null;
  createdAt?: string;
  /** Admin permissions (all of them for a super admin; empty for everyone else). */
  adminPermissions?: string[];
  emailVerified?: boolean;
  mfaEnabled?: boolean;
  signupMethod?: string;
  /** A super admin set a temporary password: the account must choose its own before anything else works. */
  mustChangePassword?: boolean;
  /** Super admin working in the studio as DEL ("DEL Studio"); null otherwise. */
  actingAs?: { id: string; name: string } | null;
}

export interface Category {
  id: string;
  slug: string;
  name: string;
  icon?: string | null;
  courseCount?: number;
}

export interface InstructorSummary {
  id: string;
  name: string;
  headline?: string | null;
  bio?: string | null;
  avatarUrl?: string | null;
  website?: string | null;
  courseCount?: number;
  studentCount?: number;
  ratingAvg?: number;
  ratingCount?: number;
  /** "DevOps Easy Learning" when the course is shown under the DEL brand (DEL or an Official DEL Instructor). */
  brand?: string | null;
  /** An Official DevOps Easy Learning Instructor (not DEL's own platform account). */
  official?: boolean;
  /** DEL courses: the person who teaches it ("Taught by Tia"); the course still belongs to DEL. */
  taughtBy?: string | null;
}

export interface CourseCard {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  thumbnailUrl?: string | null;
  instructor: { id: string; name: string; brand?: string | null; taughtBy?: string | null };
  priceCents: number;
  currency: string;
  ratingAvg: number;
  ratingCount: number;
  studentCount: number;
  totalDurationSec: number;
  lectureCount?: number;
  /** Video lessons (recorded or planned); Coming soon cards say "N lessons planned". */
  lessonCount?: number;
  level: Level;
  category?: { slug: string; name: string } | null;
  publishedAt?: string | null;
  updatedAt?: string | null;
  hasPreview?: boolean;
  /** The course's first "What you'll learn" point. */
  outcome?: string | null;
  /** Regular price; `priceCents` is what a learner pays now (lower while a sale runs). */
  listPriceCents?: number;
  sale?: SaleInfo | null;
  /** Coming soon (owner 2026-11-28): listed and labelled, nothing to buy or enrol in yet (docs/COMING_SOON.md). */
  comingSoon?: boolean;
}

/** A running discount: the instructor's own sale or a marketplace-wide promotion. */
export interface SaleInfo {
  kind: "course_sale" | "promotion";
  id: string;
  name: string | null;
  endsAt: string;
  percentOff: number;
}

/** How many courses each filter option would show, given the other active filters. */
export interface CatalogueFacets {
  category: Record<string, number>;
  level: Record<string, number>;
  price: { free: number; paid: number };
  onSale: number;
}

export interface Paged<T> {
  items: T[];
  total: number;
  page: number;
  pageSize: number;
}

export interface LectureOutline {
  id: string;
  title: string;
  type: "video" | "article" | "quiz";
  durationSec: number;
  isPreview: boolean;
  /** Coming soon course: the lesson exists (title, summary) but its video isn't recorded yet. Never playable. */
  planned?: boolean;
  /** One line on what the lesson covers. */
  summary?: string;
  position?: number;
  completed?: boolean;
  positionSec?: number;
  hasResources?: boolean;
  hasQuiz?: boolean;
  /** The lesson video has captions (search inside videos, AI study notes). */
  hasCaptions?: boolean;
  /** Data saver: about how many bytes the lesson takes per setting (packaged videos, learner view only). */
  sizes?: LessonSizes | null;
  articleMd?: string | null;
  description?: string | null;
}

export interface SectionOutline {
  id: string;
  title: string;
  position?: number;
  lectures: LectureOutline[];
}

export interface CourseDetail extends CourseCard {
  description: string;
  /** Publication status (the API shows drafts only to their instructor and admins). */
  status: string;
  /** The sharing banner for link previews: published courses only (docs/SOCIAL_SHARING.md). */
  share: import("./seo").ShareImage | null;
  language: string;
  objectives: string[];
  requirements: string[];
  instructor: InstructorSummary;
  sections: SectionOutline[];
  enrolled?: boolean;
  inCart?: boolean;
  isOwner?: boolean;
  hasPromo?: boolean;
  /** The free-preview lesson that plays the same video as the trailer (the intro): listed once as the course overview. */
  promoLectureId?: string | null;
  /** Downloadable files across the course; "Downloadable lab files" is shown only when > 0. */
  resourceCount: number;
  /** True when the server already answered for a signed-in visitor (enrolled/inCart are then authoritative). */
  viewerSignedIn: boolean;
  hasCaptions: boolean;
  /** One-year access (owner 2026-11-25): the viewer's access to this course, when they have or had it. */
  access?: { state: "active" | "expiring" | "expired"; expiresAt: string | null; daysLeft: number | null; canRenew: boolean } | null;
  /** "Continue your learning journey" (owner 2026-11-28): published related courses, in order. */
  related: RelatedCourse[];
  /** Coming soon: the planned modules and their lesson titles (text only; recorded lessons are in `sections`). */
  roadmap: { module: string; lessons: string[] }[];
}

/** A recommended next course. `owned`: the viewer already has access, so offer "Continue learning", never a price. */
export interface RelatedCourse {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  coverUrl: string | null;
  priceCents: number;
  listPriceCents: number;
  currency: string;
  reason: string;
  owned: boolean;
  /** Course recommendations (owner 2026-11-28): how it connects ("next", "other-cloud", …) and the card's step label. */
  relation: "manual" | "auto";
  label: string;
  labelText: string;
  /** The full course card (level, length, lessons, rating, instructor, sale). */
  card: CourseCard;
}

export interface Review {
  id: string;
  rating: number;
  body: string;
  createdAt: string;
  user: { name: string; avatarUrl?: string | null };
  instructorReply?: string | null;
  course?: { slug: string; title: string } | null;
  status?: string;
  /** Share of the course's video the reviewer actually watched (unique seconds); null when the course has no video. */
  watchedPercent?: number | null;
  completed?: boolean;
}

export interface ReviewSummary {
  items: Review[];
  ratingAvg: number;
  ratingCount: number;
  breakdown: Record<1 | 2 | 3 | 4 | 5, number>;
}

export interface CartItem {
  courseId: string;
  course: CourseCard;
}

export interface Cart {
  items: CartItem[];
  totalCents: number;
  currency: string;
}

export interface OrderLine {
  id: string;
  courseId: string;
  title: string;
  slug?: string;
  priceCents: number;
  /** Regular price at purchase (higher than priceCents when a sale applied). */
  listPriceCents?: number;
  instructorName?: string;
  refundedAt?: string | null;
}

export interface Order {
  id: string;
  /** Customer-facing references (docs/RECEIPTS.md): DEL-RCP-2026-000123 and ORD-XXXXXXXX. */
  receiptNumber?: string | null;
  orderRef?: string;
  status: "pending" | "paid" | "failed" | "refunded" | "partially_refunded";
  totalCents: number;
  currency: string;
  createdAt: string;
  paidAt?: string | null;
  lines: OrderLine[];
  user?: { id: string; name: string; email: string } | null;
  lineCount?: number;
  /** Terms of use + Access and refunds policy accepted at checkout (null for orders before 2026-11-26). */
  terms?: { version: string; acceptedAt: string | null } | null;
}

export interface LearningItem {
  course: CourseCard;
  progressPct: number;
  completedLectures?: number;
  totalLectures?: number;
  lastLectureId?: string | null;
  lastLectureTitle?: string | null;
  lastActivityAt?: string | null;
  certificateCode?: string | null;
  /** One-year access (owner 2026-11-25). Null for free courses and grants without an end date. */
  access?: { state: "active" | "expiring" | "expired"; purchasedAt: string | null; expiresAt: string | null; daysLeft: number | null; canRenew: boolean } | null;
  /** Refund position without asking (owner 2026-11-26). Null for free courses and grants. */
  refund?: CourseRefund | null;
}

export interface CourseRefund {
  state: "eligible" | "review" | "not_eligible" | "requested" | "refunded";
  orderId: string;
  purchasedAt: string | null;
  deadline: string | null;
  daysLeft: number | null;
  watchedPercent: number;
  maxWatchedPercent: number;
  windowDays: number;
  reasons: string[];
  message: string;
  policyVersion: number;
}

export interface Playback {
  url: string;
  format?: "mp4" | "hls";
  expiresAt?: string;
  captionsUrl?: string | null;
  positionSec?: number;
  /** Encrypted HLS through a playback session (content protection). */
  protected?: boolean;
  /** Data saver playlists of the same session (lib/data-saver.ts). */
  dataSaver?: { low?: string; audio?: string };
}

export interface ResourceItem {
  id: string;
  title: string;
  sizeBytes: number;
  mime: string;
}

export interface QuizQuestion {
  /** Stable id (author's, or derived from the text by the API). */
  id?: string;
  q: string;
  options: string[];
  correct?: number;
  why?: string;
  /** Owner 2026-11-28: why each option is right or wrong, same order as `options`. */
  explanations?: string[];
  takeaway?: string;
  difficulty?: "foundation" | "applied" | "advanced";
  type?: string;
  topic?: string;
  timestamp?: number;
  code?: string;
  fixedOrder?: boolean;
}

export interface Quiz {
  id: string;
  questions: QuizQuestion[];
  lastAttempt?: { score: number; at: string } | null;
}

export interface Session {
  id: string;
  ip?: string | null;
  userAgent?: string | null;
  createdAt?: string;
  expiresAt?: string;
  current?: boolean;
}

export interface Certificate {
  code: string;
  /** Checked against the database; an unknown code is a 404 ("invalid"). */
  status: "valid" | "revoked";
  issuer: string;
  issuedAt: string;
  revokedAt: string | null;
  user: { name: string };
  course: { title: string; slug: string; published?: boolean; instructorName?: string; designedBy?: boolean; brand?: string | null; totalDurationSec?: number; lessons?: number };
  skills: string[];
  quizzes: { total: number; passed: number; averageBest: number | null } | null;
  url?: string;
  linkedInUrl?: string;
}

/* Instructor studio */
export interface StudioLecture {
  id: string;
  title: string;
  type: "video" | "article" | "quiz";
  position: number;
  durationSec: number;
  isPreview: boolean;
  videoAssetId?: string | null;
  videoStatus?: "uploading" | "processing" | "ready" | "failed" | null;
  articleMd?: string | null;
  resources?: ResourceItem[];
  quiz?: { questions: QuizQuestion[] } | null;
}

export interface StudioSection {
  id: string;
  title: string;
  position: number;
  lectures: StudioLecture[];
}

export interface StudioCourse {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  description: string;
  language: string;
  level: Level;
  categoryId?: string | null;
  category?: { slug: string; name: string } | null;
  objectives: string[];
  requirements: string[];
  priceCents: number;
  currency: string;
  thumbnailUrl?: string | null;
  thumbnailKey?: string | null;
  promoVideoAssetId?: string | null;
  /** DEL courses only: the instructor name shown. */
  taughtBy?: string | null;
  status: CourseStatus;
  reviewNote?: string | null;
  sections: StudioSection[];
  studentCount?: number;
  ratingAvg?: number;
  ratingCount?: number;
  lectureCount?: number;
  updatedAt?: string;
  instructor?: { id: string; name: string } | null;
  /** Which content the editor shows: the live course, or the draft changes of a published course. */
  version?: "live" | "draft";
  /** Open draft changes of a published course (null when there are none). */
  revision?: StudioRevision | null;
  promoVideo?: { id: string; status: "uploading" | "processing" | "ready" | "failed" } | null;
}

export interface StudioRevision {
  id: string;
  status: "draft" | "in_review" | "changes_requested";
  reviewNote: string | null;
  submittedAt: string | null;
  changes: { area: string; kind: string; message: string }[];
}

export interface SaleRow {
  id: string;
  at: string;
  courseTitle: string;
  buyerName?: string;
  priceCents: number;
  listPriceCents?: number;
  instructorShareCents: number;
  transferStatus?: string;
  feeCents: number;
  netCents: number;
  payee: "instructor" | "platform" | "del_agreement";
  transferDueAt: string | null;
  refundedAt: string | null;
  disputeStatus: string | null;
}

export interface SalesReport {
  feesCents: number;
  heldCents: number;
  totalCents: number;
  instructorShareCents: number;
  count: number;
  rows: SaleRow[];
  series?: { date: string; cents: number }[];
}

export interface StudentRow {
  id: string;
  name: string;
  email?: string;
  courseTitle: string;
  enrolledAt: string;
  progressPct?: number;
}

export interface StripeStatus {
  /** False until the platform's Stripe keys are configured: onboarding is not possible yet. */
  stripeConfigured: boolean;
  pendingPayoutCents: number;
  connected: boolean;
  payoutsEnabled: boolean;
  detailsSubmitted?: boolean;
  accountId?: string | null;
  isPlatform?: boolean;
}

/* Admin */
export interface AdminStats {
  users: number;
  instructors: number;
  courses: number;
  publishedCourses: number;
  pendingReviews: number;
  pendingInstructors: number;
  revenueCents: number;
  orders: number;
  enrollments: number;
  platformRevenueCents?: number;
  refundedCents?: number;
}

export interface AdminUser {
  id: string;
  name: string;
  email: string;
  roles: Role[];
  status: "active" | "suspended";
  createdAt: string;
}

export interface AdminInstructor {
  userId: string;
  name: string;
  email: string;
  headline?: string | null;
  status: "pending" | "approved" | "rejected";
  payoutsEnabled?: boolean;
  courseCount?: number;
  createdAt?: string;
  isPlatform?: boolean;
  /** platform share override in basis points (null = default) */
  commissionBps?: number | null;
  payToPlatform?: boolean;
  /** Official DevOps Easy Learning Instructor (super admin setting). */
  official?: boolean;
}

export interface AuditEntry {
  id: string;
  action: string;
  actor?: { id: string; name: string; email?: string } | null;
  targetType: string;
  targetId: string;
  ip?: string | null;
  meta?: unknown;
  at: string;
}

/** The official receipt (docs/RECEIPTS.md): the same view model the PDF is drawn from. */
export interface Receipt {
  orderId: string;
  receiptNumber: string;
  orderRef: string;
  status: "paid" | "partially_refunded" | "refunded";
  statusLabel: string;
  purchasedAt: string;
  paidAt: string | null;
  paymentMethod: string;
  transactionRef: string | null;
  currency: string;
  customer: { name: string; email: string };
  company: { legalName: string; address: string[]; supportEmail: string; website: string; taxId: string | null };
  lines: { title: string; quantity: number; unitCents: number; discountCents: number; amountCents: number; discountLabel: string | null; refundedAt: string | null }[];
  subtotalCents: number;
  discountCents: number;
  tax: { cents: number; included: boolean } | null;
  totalCents: number;
  refunds: { title: string; at: string; cents: number }[];
  refundedCents: number;
  netCents: number;
}
