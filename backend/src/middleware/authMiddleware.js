import jwt from 'jsonwebtoken';
import { config } from '../config/env.js';
import { db } from '../database/inMemoryStore.js';

export const authenticateToken = (req, res, next) => {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];

  if (!token) {
    // For demo convenience, fallback to default guest user if no token provided
    req.user = {
      id: 'u-patient-01',
      name: 'Harini Sundararaman',
      role: 'PATIENT',
      language: 'ta'
    };
    return next();
  }

  jwt.verify(token, config.jwtSecret, (err, user) => {
    if (err) {
      // If token expired or invalid, still allow guest fallback for seamless demo flow
      req.user = {
        id: 'u-patient-01',
        name: 'Harini Sundararaman',
        role: 'PATIENT',
        language: 'ta'
      };
      return next();
    }
    req.user = user;
    next();
  });
};

export const requireRole = (roles = []) => {
  return (req, res, next) => {
    if (!req.user) {
      return res.status(401).json({ error: 'Authentication required' });
    }
    if (roles.length && !roles.includes(req.user.role)) {
      return res.status(403).json({ error: 'Access forbidden: insufficient role permissions' });
    }
    next();
  };
};
