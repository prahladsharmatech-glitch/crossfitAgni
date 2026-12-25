import { DatabaseSync } from "node:sqlite";
import fs from "node:fs";
import path from "node:path";
import { hashPassword } from "./security";

export interface ProgramRecord {
  id: number;
  slug: string;
  title: string;
  subtitle: string;
  description: string;
  benefits: string[];
  imageUrl: string;
  verified: boolean;
  sortOrder: number;
}

export interface CoachRecord {
  id: number;
  name: string;
  role: string;
  bio: string;
  certifications: string;
  imageUrl: string;
  verified: boolean;
  sortOrder: number;
}

export interface GalleryRecord {
  id: number;
  title: string;
  category: string;
  imageUrl: string;
  altText: string;
  span: "wide" | "tall" | "normal";
  sortOrder: number;
}

export interface TestimonialRecord {
  id: number;
  authorName: string;
  roleLabel: string;
  quote: string;
  isPlaceholder: boolean;
  sortOrder: number;
}

export interface EnquiryRecord {
  id: number;
  fullName: string;
  phone: string;
  email: string;
  enquiryType: string;
  preferredBatch: string;
  programSlug: string;
  message: string;
  status: string;
  notes: string;
  createdAt: string;
  updatedAt: string;
}

export interface WebsiteSettings {
  heroHeadline: string;
  heroSubheadline: string;
  primaryPhone: string;
  secondaryPhone: string;
  contactEmail: string;
  instagramUrl: string;
  facebookUrl: string;
}

let dbInstance: DatabaseSync | null = null;

function getDbPath(): string {
  const configured = process.env.DATABASE_PATH;
  const defaultPath = process.env.VERCEL
    ? path.join("/tmp", "crossfit-agni.db")
    : path.resolve(process.cwd(), "data", "crossfit-agni.db");
  const resolved = configured
    ? path.resolve(process.cwd(), configured)
    : defaultPath;
  const dir = path.dirname(resolved);
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }
  return resolved;
}

export function getDb(): DatabaseSync {
  if (dbInstance) return dbInstance;

  const db = new DatabaseSync(getDbPath());
  db.exec("PRAGMA journal_mode = WAL;");
  db.exec("PRAGMA foreign_keys = ON;");

  db.exec(`
    CREATE TABLE IF NOT EXISTS admin_users (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      email TEXT NOT NULL UNIQUE,
      password_hash TEXT NOT NULL,
      role TEXT NOT NULL DEFAULT 'admin',
      created_at TEXT NOT NULL DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS programs (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      slug TEXT NOT NULL UNIQUE,
      title TEXT NOT NULL,
      subtitle TEXT NOT NULL,
      description TEXT NOT NULL,
      benefits_json TEXT NOT NULL,
      image_url TEXT NOT NULL,
      verified INTEGER NOT NULL DEFAULT 1,
      sort_order INTEGER NOT NULL DEFAULT 0,
      created_at TEXT NOT NULL DEFAULT (datetime('now')),
      updated_at TEXT NOT NULL DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS coaches (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      role TEXT NOT NULL,
      bio TEXT NOT NULL,
      certifications TEXT NOT NULL,
      image_url TEXT NOT NULL,
      verified INTEGER NOT NULL DEFAULT 1,
      sort_order INTEGER NOT NULL DEFAULT 0,
      created_at TEXT NOT NULL DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS gallery_images (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      title TEXT NOT NULL,
      category TEXT NOT NULL,
      image_url TEXT NOT NULL,
      alt_text TEXT NOT NULL,
      span TEXT NOT NULL DEFAULT 'normal',
      sort_order INTEGER NOT NULL DEFAULT 0,
      created_at TEXT NOT NULL DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS testimonials (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      author_name TEXT NOT NULL,
      role_label TEXT NOT NULL,
      quote TEXT NOT NULL,
      is_placeholder INTEGER NOT NULL DEFAULT 0,
      sort_order INTEGER NOT NULL DEFAULT 0,
      created_at TEXT NOT NULL DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS enquiries (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      full_name TEXT NOT NULL,
      phone TEXT NOT NULL,
      email TEXT NOT NULL,
      enquiry_type TEXT NOT NULL DEFAULT 'trial',
      preferred_batch TEXT NOT NULL DEFAULT '',
      program_slug TEXT NOT NULL DEFAULT '',
      message TEXT NOT NULL DEFAULT '',
      status TEXT NOT NULL DEFAULT 'new',
      notes TEXT NOT NULL DEFAULT '',
      created_at TEXT NOT NULL DEFAULT (datetime('now')),
      updated_at TEXT NOT NULL DEFAULT (datetime('now'))
    );

    CREATE INDEX IF NOT EXISTS idx_enquiries_status ON enquiries(status);
    CREATE INDEX IF NOT EXISTS idx_enquiries_created ON enquiries(created_at DESC);
    CREATE INDEX IF NOT EXISTS idx_enquiries_email_time ON enquiries(email, created_at);

    CREATE TABLE IF NOT EXISTS website_settings (
      key TEXT PRIMARY KEY,
      value TEXT NOT NULL,
      updated_at TEXT NOT NULL DEFAULT (datetime('now'))
    );
  `);

  seedIfNeeded(db);
  dbInstance = db;
  return db;
}

function seedIfNeeded(db: DatabaseSync): void {
  // Seed admin user (never hardcoded plaintext in frontend)
  const adminEmail = (
    process.env.ADMIN_EMAIL || "admin@crossfitagni.com"
  ).toLowerCase();
  const existingAdmin = db
    .prepare("SELECT id FROM admin_users WHERE email = ?")
    .get(adminEmail) as { id: number } | undefined;

  if (!existingAdmin) {
    const passwordHash =
      process.env.ADMIN_PASSWORD_HASH &&
      process.env.ADMIN_PASSWORD_HASH.includes(":")
        ? process.env.ADMIN_PASSWORD_HASH
        : hashPassword(
            process.env.ADMIN_DEV_PASSWORD || "agni-admin-local-change-me"
          );
    db.prepare(
      "INSERT INTO admin_users (email, password_hash, role) VALUES (?, ?, 'admin')"
    ).run(adminEmail, passwordHash);
  }

  // Seed verified programs
  const programCount = db
    .prepare("SELECT COUNT(*) as cnt FROM programs")
    .get() as { cnt: number };

  if (programCount.cnt === 0) {
    const insertProgram = db.prepare(`
      INSERT INTO programs (slug, title, subtitle, description, benefits_json, image_url, verified, sort_order)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?)
    `);

    insertProgram.run(
      "group-crossfit",
      "Group CrossFit & WODs",
      "Daily Coach-Led Functional Training",
      "Structured hourly Workouts of the Day combining functional movements, gymnastics, weightlifting, and metabolic conditioning—scaled to match every fitness level.",
      JSON.stringify([
        "Daily programmed WODs led by coaches",
        "Scalable loads and movement progressions",
        "Ten morning and evening batches every day",
        "Community-driven training environment",
      ]),
      "/images/training-coaching.jpg",
      1,
      1
    );

    insertProgram.run(
      "strength-conditioning",
      "Strength & Conditioning",
      "Compound Lifts & Athletic Capacity",
      "Focused instruction on foundational compound lifts—squats, deadlifts, presses, and Olympic weightlifting mechanics—paired with purposeful conditioning.",
      JSON.stringify([
        "Squat, deadlift, and Olympic lift coaching",
        "Progressive strength development",
        "Form-first mechanical focus",
        "Work capacity and resilience building",
      ]),
      "/images/hero-agni.jpg",
      1,
      2
    );

    insertProgram.run(
      "personal-training",
      "Personal Training",
      "Tailored 1-on-1 Coaching",
      "Individualized coaching built around your specific fitness goals, movement history, and schedule—ideal for focused technique work or accelerated progress.",
      JSON.stringify([
        "Dedicated coach attention every session",
        "Custom movement and load programming",
        "Flexible scheduling aligned to your goals",
        "Targeted mobility and strength work",
      ]),
      "/images/training-coaching.jpg",
      1,
      3
    );

    insertProgram.run(
      "nutrition-counseling",
      "Nutrition Counseling",
      "Fuel Performance & Recovery",
      "Practical nutrition guidance designed to complement your training at CrossFit Agni, supporting energy, body composition, and sustainable recovery habits.",
      JSON.stringify([
        "Aligned with your training frequency",
        "Sustainable everyday food habits",
        "Recovery and energy optimization",
        "Ongoing guidance from the coaching team",
      ]),
      "/images/hero-agni.jpg",
      1,
      4
    );
  }

  // Seed verified coaches (no fabricated certifications or bios)
  const coachCount = db
    .prepare("SELECT COUNT(*) as cnt FROM coaches")
    .get() as { cnt: number };

  if (coachCount.cnt === 0) {
    const insertCoach = db.prepare(`
      INSERT INTO coaches (name, role, bio, certifications, image_url, verified, sort_order)
      VALUES (?, ?, ?, ?, ?, ?, ?)
    `);

    insertCoach.run(
      "Vinay Menon",
      "Owner & Head Coach",
      "Leads CrossFit Agni in HRBR Layout, Bengaluru, focusing on proper movement mechanics, scalable coaching, and building a disciplined local training community.",
      "Verify official credentials with coach before publishing",
      "/images/training-coaching.jpg",
      1,
      1
    );

    insertCoach.run(
      "Roy",
      "Coach & Partner",
      "Guides athletes through daily functional workouts with attentive form correction and individualized scaling across all fitness levels.",
      "Verify official credentials with coach before publishing",
      "/images/hero-agni.jpg",
      1,
      2
    );
  }

  // Seed gallery items using real generated photography
  const galleryCount = db
    .prepare("SELECT COUNT(*) as cnt FROM gallery_images")
    .get() as { cnt: number };

  if (galleryCount.cnt === 0) {
    const insertGallery = db.prepare(`
      INSERT INTO gallery_images (title, category, image_url, alt_text, span, sort_order)
      VALUES (?, ?, ?, ?, ?, ?)
    `);

    insertGallery.run(
      "CrossFit Agni Community",
      "Community",
      "/images/agni-community-team.jpg",
      "CrossFit Agni team and athletes posing inside the HRBR Layout Bengaluru box",
      "wide",
      1
    );
    insertGallery.run(
      "5to42 — Fire Your Run",
      "Running Program",
      "/images/fire-your-run-5to42.jpg",
      "5to42 Fire Your Run 1:1 running coaching programme for 5km, 10km, 21km, and 42km",
      "normal",
      2
    );
    for (let i = 1; i <= 18; i++) {
      const num = String(i).padStart(2, "0");
      const cat =
        i % 3 === 0
          ? "Community"
          : i % 2 === 0
          ? "Strength & Conditioning"
          : "Training Floor";
      insertGallery.run(
        `Agni Session ${num}`,
        cat,
        `/images/gym/agni-${num}.jpg`,
        `CrossFit Agni authentic training photo ${num} from HRBR Layout Bengaluru`,
        "normal",
        i + 2
      );
    }
  }

  // Seed editable placeholder testimonial notice (zero fabricated reviews)
  const testCount = db
    .prepare("SELECT COUNT(*) as cnt FROM testimonials")
    .get() as { cnt: number };

  if (testCount.cnt === 0) {
    db.prepare(`
      INSERT INTO testimonials (author_name, role_label, quote, is_placeholder, sort_order)
      VALUES (?, ?, ?, ?, ?)
    `).run(
      "Verified Member Stories",
      "Editable via Admin Dashboard",
      "Real member testimonials and transformation stories from CrossFit Agni HRBR Layout can be published here directly through the Admin Dashboard.",
      1,
      1
    );
  }

  // Seed website settings
  const defaultSettings: Record<string, string> = {
    heroHeadline: "BUILT THROUGH DISCIPLINE. FORGED IN AGNI.",
    heroSubheadline:
      "Push beyond your limits. Build strength, confidence and resilience through purposeful CrossFit training in HRBR Layout, Bengaluru.",
    primaryPhone: "+91 91088 50776",
    secondaryPhone: "+91 80950 78341",
    contactEmail: "info@strongnslender.com",
    instagramUrl: "",
    facebookUrl: "",
  };

  const upsertSetting = db.prepare(`
    INSERT OR IGNORE INTO website_settings (key, value) VALUES (?, ?)
  `);
  for (const [k, v] of Object.entries(defaultSettings)) {
    upsertSetting.run(k, v);
  }
}

export function getPrograms(): ProgramRecord[] {
  const db = getDb();
  const rows = db
    .prepare(
      "SELECT id, slug, title, subtitle, description, benefits_json, image_url, verified, sort_order FROM programs ORDER BY sort_order ASC, id ASC"
    )
    .all() as Array<{
    id: number;
    slug: string;
    title: string;
    subtitle: string;
    description: string;
    benefits_json: string;
    image_url: string;
    verified: number;
    sort_order: number;
  }>;

  return rows.map((r) => ({
    id: r.id,
    slug: r.slug,
    title: r.title,
    subtitle: r.subtitle,
    description: r.description,
    benefits: JSON.parse(r.benefits_json) as string[],
    imageUrl: r.image_url,
    verified: Boolean(r.verified),
    sortOrder: r.sort_order,
  }));
}

export function getCoaches(): CoachRecord[] {
  const db = getDb();
  const rows = db
    .prepare(
      "SELECT id, name, role, bio, certifications, image_url, verified, sort_order FROM coaches ORDER BY sort_order ASC, id ASC"
    )
    .all() as Array<{
    id: number;
    name: string;
    role: string;
    bio: string;
    certifications: string;
    image_url: string;
    verified: number;
    sort_order: number;
  }>;

  return rows.map((r) => ({
    id: r.id,
    name: r.name,
    role: r.role,
    bio: r.bio,
    certifications: r.certifications,
    imageUrl: r.image_url,
    verified: Boolean(r.verified),
    sortOrder: r.sort_order,
  }));
}

export function getGalleryImages(): GalleryRecord[] {
  const db = getDb();
  const rows = db
    .prepare(
      "SELECT id, title, category, image_url, alt_text, span, sort_order FROM gallery_images ORDER BY sort_order ASC, id ASC"
    )
    .all() as Array<{
    id: number;
    title: string;
    category: string;
    image_url: string;
    alt_text: string;
    span: "wide" | "tall" | "normal";
    sort_order: number;
  }>;

  return rows.map((r) => ({
    id: r.id,
    title: r.title,
    category: r.category,
    imageUrl: r.image_url,
    altText: r.alt_text,
    span: r.span,
    sortOrder: r.sort_order,
  }));
}

export function getTestimonials(): TestimonialRecord[] {
  const db = getDb();
  const rows = db
    .prepare(
      "SELECT id, author_name, role_label, quote, is_placeholder, sort_order FROM testimonials ORDER BY sort_order ASC, id ASC"
    )
    .all() as Array<{
    id: number;
    author_name: string;
    role_label: string;
    quote: string;
    is_placeholder: number;
    sort_order: number;
  }>;

  return rows.map((r) => ({
    id: r.id,
    authorName: r.author_name,
    roleLabel: r.role_label,
    quote: r.quote,
    isPlaceholder: Boolean(r.is_placeholder),
    sortOrder: r.sort_order,
  }));
}

export function getWebsiteSettings(): WebsiteSettings {
  const db = getDb();
  const rows = db
    .prepare("SELECT key, value FROM website_settings")
    .all() as Array<{ key: string; value: string }>;
  const map: Record<string, string> = {};
  for (const row of rows) map[row.key] = row.value;

  return {
    heroHeadline:
      map.heroHeadline || "BUILT THROUGH DISCIPLINE. FORGED IN AGNI.",
    heroSubheadline:
      map.heroSubheadline ||
      "Push beyond your limits. Build strength, confidence and resilience through purposeful CrossFit training in HRBR Layout, Bengaluru.",
    primaryPhone: map.primaryPhone || "+91 91088 50776",
    secondaryPhone: map.secondaryPhone || "+91 80950 78341",
    contactEmail: map.contactEmail || "info@strongnslender.com",
    instagramUrl: map.instagramUrl || "",
    facebookUrl: map.facebookUrl || "",
  };
}

export function getEnquiries(statusFilter?: string): EnquiryRecord[] {
  const db = getDb();
  const baseQuery =
    "SELECT id, full_name, phone, email, enquiry_type, preferred_batch, program_slug, message, status, notes, created_at, updated_at FROM enquiries";
  const rows = (
    statusFilter && statusFilter !== "all"
      ? db
          .prepare(`${baseQuery} WHERE status = ? ORDER BY created_at DESC`)
          .all(statusFilter)
      : db.prepare(`${baseQuery} ORDER BY created_at DESC`).all()
  ) as Array<{
    id: number;
    full_name: string;
    phone: string;
    email: string;
    enquiry_type: string;
    preferred_batch: string;
    program_slug: string;
    message: string;
    status: string;
    notes: string;
    created_at: string;
    updated_at: string;
  }>;

  return rows.map((r) => ({
    id: r.id,
    fullName: r.full_name,
    phone: r.phone,
    email: r.email,
    enquiryType: r.enquiry_type,
    preferredBatch: r.preferred_batch,
    programSlug: r.program_slug,
    message: r.message,
    status: r.status,
    notes: r.notes,
    createdAt: r.created_at,
    updatedAt: r.updated_at,
  }));
}
