
const WINDOW_MS = 15 * 60 * 1000;
const MAX_REQUESTS = 8;

const requests = new Map();

const aiRateLimit = (req, res, next) => {
  const userId = String(req.user._id);

  const now = Date.now();

  let record = requests.get(userId);

  if (!record || now >= record.resetAt) {
    record = {
      count: 0,
      resetAt: now + WINDOW_MS
    };

    requests.set(userId, record);
  }

  if (record.count >= MAX_REQUESTS) {
    const retryAfter = Math.ceil(
      (record.resetAt - now) / 1000
    );

    res.set("Retry-After", String(retryAfter));

    return res.status(429).json({
      success: false,
      message: "AI limit reached. Try again later.",
      retryAfterSeconds: retryAfter
    });
  }

  record.count++;

  res.set("X-RateLimit-Limit", String(MAX_REQUESTS));

  res.set(
    "X-RateLimit-Remaining",
    String(MAX_REQUESTS - record.count)
  );

  next();
};

module.exports = { aiRateLimit };
