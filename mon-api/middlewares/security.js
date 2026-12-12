const AUTH_WINDOW_MS = 60_000;
const AUTH_MAX_ATTEMPTS = 15;
const MAX_RATE_KEYS = 5_000;

const authRateStore = new Map();

/**
 * En-têtes HTTP de sécurité OWASP / ANSSI.
 */
function securityHeaders(req, res, next) {
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('X-Frame-Options', 'DENY');
  res.setHeader('Referrer-Policy', 'no-referrer');
  res.setHeader('Strict-Transport-Security', 'max-age=63072000; includeSubDomains; preload');
  res.setHeader('Permissions-Policy', 'geolocation=(), microphone=(), camera=()');
  next();
}

/**
 * Limitation de débit anti-bruteforce bornée en mémoire pour /api/login et /api/register.
 */
function authRateLimiter(req, res, next) {
  const now = Date.now();
  const key = req.ip || req.socket.remoteAddress || 'unknown';

  if (authRateStore.size >= MAX_RATE_KEYS && !authRateStore.has(key)) {
    for (const [k, entry] of authRateStore) {
      if (now > entry.resetAt) authRateStore.delete(k);
    }
    if (authRateStore.size >= MAX_RATE_KEYS) {
      const oldest = authRateStore.keys().next().value;
      if (oldest !== undefined) authRateStore.delete(oldest);
    }
  }

  const current = authRateStore.get(key);
  if (!current || now > current.resetAt) {
    authRateStore.set(key, { count: 1, resetAt: now + AUTH_WINDOW_MS });
    return next();
  }

  if (current.count >= AUTH_MAX_ATTEMPTS) {
    const retryAfter = Math.max(1, Math.ceil((current.resetAt - now) / 1000));
    res.setHeader('Retry-After', String(retryAfter));
    return res.status(429).json({
      message: 'Trop de tentatives d\'authentification. Veuillez réessayer plus tard.'
    });
  }

  current.count += 1;
  return next();
}

module.exports = { securityHeaders, authRateLimiter };
