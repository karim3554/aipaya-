import crypto from "crypto";

const RATE_WINDOW_MS = 10 * 60 * 1000; // 10 minutes
const MAX_REQUESTS_PER_WINDOW = 6;
const MAX_RATE_BUCKET_ENTRIES = 5000;
const rateBucket = new Map<string, number[]>();

const DEDUP_WINDOW_MS = 15 * 60 * 1000; // 15 minutes
const recentSubmissionFingerprints = new Map<string, number>();

const MIN_ADMIN_PASSWORD_LENGTH = 12;
const MIN_SESSION_SECRET_LENGTH = 32;

function getIpSalt(): string {
  return process.env.ADMIN_SESSION_SECRET || "aipaya-runtime-ip-salt";
}

export function hashIp(ip: string): string {
  return crypto
    .createHmac("sha256", getIpSalt())
    .update(ip || "unknown")
    .digest("hex")
    .slice(0, 16);
}

function pruneStaleRateBuckets(now: number): void {
  if (rateBucket.size <= MAX_RATE_BUCKET_ENTRIES) return;
  for (const [k, timestamps] of rateBucket.entries()) {
    const fresh = timestamps.filter((ts) => now - ts < RATE_WINDOW_MS);
    if (fresh.length === 0) {
      rateBucket.delete(k);
    } else {
      rateBucket.set(k, fresh);
    }
  }
}

export function checkRateLimit(ip: string): { allowed: boolean; retryAfterSec?: number } {
  const now = Date.now();
  pruneStaleRateBuckets(now);

  const key = hashIp(ip);
  const existing = (rateBucket.get(key) || []).filter((ts) => now - ts < RATE_WINDOW_MS);

  if (existing.length >= MAX_REQUESTS_PER_WINDOW) {
    const oldest = existing[0];
    const retryAfterSec = Math.ceil((RATE_WINDOW_MS - (now - oldest)) / 1000);
    return { allowed: false, retryAfterSec };
  }

  existing.push(now);
  rateBucket.set(key, existing);
  return { allowed: true };
}

export function checkDuplicateInquiry(email: string, service: string, description: string): boolean {
  const now = Date.now();
  for (const [fp, ts] of recentSubmissionFingerprints.entries()) {
    if (now - ts > DEDUP_WINDOW_MS) {
      recentSubmissionFingerprints.delete(fp);
    }
  }

  const fingerprint = crypto
    .createHash("sha256")
    .update(`${email.trim().toLowerCase()}|${service.trim().toLowerCase()}|${description.trim().toLowerCase()}`)
    .digest("hex");

  const prev = recentSubmissionFingerprints.get(fingerprint);
  if (prev && now - prev < DEDUP_WINDOW_MS) {
    return true;
  }

  recentSubmissionFingerprints.set(fingerprint, now);
  return false;
}

export function escapeHtml(str: string): string {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

export function sanitizeEmailHeader(str: string): string {
  return str.replace(/[\r\n]+/g, " ").trim().slice(0, 180);
}

const ADMIN_COOKIE_NAME = "aipaya_admin_session";

function getSessionSecret(): string {
  const secret = (process.env.ADMIN_SESSION_SECRET || "").trim();
  return secret.length >= MIN_SESSION_SECRET_LENGTH ? secret : "";
}

function getAdminPassword(): string {
  const pw = (process.env.ADMIN_PASSWORD || "").trim();
  return pw.length >= MIN_ADMIN_PASSWORD_LENGTH ? pw : "";
}

export function isAdminConfigured(): boolean {
  return Boolean(getAdminPassword() && getSessionSecret());
}

export function verifyAdminPassword(candidate: string): boolean {
  const expected = getAdminPassword();
  if (!expected || !candidate) return false;
  const a = crypto.createHash("sha256").update(candidate).digest();
  const b = crypto.createHash("sha256").update(expected).digest();
  return crypto.timingSafeEqual(a, b);
}

export function createAdminSessionToken(): string {
  const secret = getSessionSecret();
  if (!secret) throw new Error("ADMIN_SESSION_SECRET must be configured with at least 32 characters.");
  const payload = JSON.stringify({
    role: "admin",
    iat: Date.now(),
    exp: Date.now() + 1000 * 60 * 60 * 12, // 12h
  });
  const encoded = Buffer.from(payload).toString("base64url");
  const sig = crypto.createHmac("sha256", secret).update(encoded).digest("base64url");
  return `${encoded}.${sig}`;
}

export function verifyAdminSessionToken(token: string | undefined): boolean {
  const secret = getSessionSecret();
  if (!secret || !token || !token.includes(".")) return false;
  const [encoded, sig] = token.split(".");
  if (!encoded || !sig) return false;
  const expectedSig = crypto.createHmac("sha256", secret).update(encoded).digest("base64url");
  const a = Buffer.from(sig);
  const b = Buffer.from(expectedSig);
  if (a.length !== b.length || !crypto.timingSafeEqual(a, b)) return false;

  try {
    const parsed = JSON.parse(Buffer.from(encoded, "base64url").toString("utf8")) as {
      exp?: number;
      role?: string;
    };
    return parsed.role === "admin" && typeof parsed.exp === "number" && parsed.exp > Date.now();
  } catch {
    return false;
  }
}

export { ADMIN_COOKIE_NAME };
