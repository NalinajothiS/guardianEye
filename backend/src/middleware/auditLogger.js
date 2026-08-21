import { db } from '../database/inMemoryStore.js';

export const auditLoggerMiddleware = (req, res, next) => {
  const start = Date.now();

  res.on('finish', () => {
    // Only log non-static API requests
    if (req.originalUrl.startsWith('/api') && !req.originalUrl.startsWith('/api/health')) {
      try {
        db.logAudit({
          userId: req.user?.id || null,
          action: `${req.method}_${req.baseUrl || req.path}`,
          resource: req.originalUrl,
          ipAddress: req.ip || req.connection?.remoteAddress || '127.0.0.1',
          userAgent: req.get('user-agent') || 'GuardianEye Client',
          metadata: {
            method: req.method,
            statusCode: res.statusCode,
            durationMs: Date.now() - start,
            query: req.query,
            body: req.method !== 'GET' ? req.body : undefined
          }
        });
      } catch (e) {
        // Silent catch to prevent audit failure from breaking request flow
      }
    }
  });

  next();
};
