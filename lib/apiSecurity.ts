const ALLOWED_ORIGINS = new Set([
  'https://vidhyonix.com',
  'https://www.vidhyonix.com',
]);

/**
 * Restricts cross-origin API requests to Vidhyonix domains (plus localhost in dev).
 */
export function isAllowedOrigin(req: Request): boolean {
  const origin = req.headers.get('origin');
  if (!origin) return true;
  if (ALLOWED_ORIGINS.has(origin)) return true;
  if (
    process.env.NODE_ENV !== 'production' &&
    (origin.startsWith('http://localhost:') || origin.startsWith('http://127.0.0.1:'))
  ) {
    return true;
  }
  return false;
}

const hits = new Map<string, { count: number; reset: number }>();

/**
 * Simple in-memory IP rate limiter for serverless API routes.
 */
export function isRateLimited(
  req: Request,
  limit = 5,
  windowMs = 10 * 60 * 1000
): boolean {
  const ip =
    req.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ||
    req.headers.get('x-real-ip') ||
    'unknown';

  const now = Date.now();
  const entry = hits.get(ip);

  if (!entry || now > entry.reset) {
    hits.set(ip, { count: 1, reset: now + windowMs });
    return false;
  }

  entry.count += 1;
  return entry.count > limit;
}

export function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.trim());
}

export function isValidPhone(phone: string): boolean {
  const digits = phone.replace(/\D/g, '');
  return digits.length >= 7 && digits.length <= 15;
}
