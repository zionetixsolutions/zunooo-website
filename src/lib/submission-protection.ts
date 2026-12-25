
import { createHash } from "node:crypto";
import { sql } from "@/lib/db";

const RATE_LIMIT_WINDOW_SECONDS = 15 * 60;
const MAX_REQUESTS_PER_WINDOW = 5;

type FormType = "contact" | "demo";

type ProtectionResult =
  | { allowed: true }
  | {
      allowed: false;
      reason: "rate_limit" | "duplicate";
    };

function hashValue(value: string): string {
  return createHash("sha256").update(value).digest("hex");
}

export async function checkSubmissionProtection(
  request: Request,
  formType: FormType,
  dedupeValue: string,
  dedupeWindowSeconds: number
): Promise<ProtectionResult> {
  // Identify visitor using the IP headers supplied by the hosting proxy.
  const forwardedFor = request.headers.get("x-forwarded-for");
  const realIp = request.headers.get("x-real-ip");

  const visitorIp =
    forwardedFor?.split(",")[0]?.trim() ||
    realIp?.trim() ||
    "unknown";

  // Hash identifiers before storing them.
  const bucketKey = hashValue(`${formType}:${visitorIp}`);
  const fingerprint = hashValue(
    `${formType}:${dedupeValue.toLowerCase().trim()}`
  );

  // Atomically increment the visitor's rate-limit counter.
  const rateLimitResult = await sql`
    INSERT INTO rate_limit_buckets (
      bucket_key,
      window_started_at,
      request_count,
      updated_at
    )
    VALUES (
      ${bucketKey},
      NOW(),
      1,
      NOW()
    )
    ON CONFLICT (bucket_key)
    DO UPDATE SET
      window_started_at = CASE
        WHEN rate_limit_buckets.window_started_at <=
          NOW() - (${RATE_LIMIT_WINDOW_SECONDS} * INTERVAL '1 second')
        THEN NOW()
        ELSE rate_limit_buckets.window_started_at
      END,
      request_count = CASE
        WHEN rate_limit_buckets.window_started_at <=
          NOW() - (${RATE_LIMIT_WINDOW_SECONDS} * INTERVAL '1 second')
        THEN 1
        ELSE rate_limit_buckets.request_count + 1
      END,
      updated_at = NOW()
    RETURNING request_count
  `;

  if (rateLimitResult[0].request_count > MAX_REQUESTS_PER_WINDOW) {
    return { allowed: false, reason: "rate_limit" };
  }

  // Atomically reserve the duplicate fingerprint.
  const duplicateResult = await sql`
    INSERT INTO submission_deduplication (
      fingerprint,
      created_at,
      expires_at
    )
    VALUES (
      ${fingerprint},
      NOW(),
      NOW() + (${dedupeWindowSeconds} * INTERVAL '1 second')
    )
    ON CONFLICT (fingerprint)
    DO UPDATE SET
      created_at = NOW(),
      expires_at = EXCLUDED.expires_at
    WHERE submission_deduplication.expires_at <= NOW()
    RETURNING fingerprint
  `;

  if (duplicateResult.length === 0) {
    return { allowed: false, reason: "duplicate" };
  }

  return { allowed: true };
}
