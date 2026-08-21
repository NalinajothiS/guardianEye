import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { db } from '../database/inMemoryStore.js';
import { config } from '../config/env.js';

export const login = async (req, res, next) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ error: 'Email and password are required' });
    }

    const user = db.findUserByEmail(email);
    if (!user) {
      return res.status(401).json({ error: 'Invalid email or password' });
    }

    const isMatch = bcrypt.compareSync(password, user.passwordHash);
    if (!isMatch) {
      return res.status(401).json({ error: 'Invalid email or password' });
    }

    const profile = db.getPatientProfileByUserId(user.id);

    const token = jwt.sign(
      {
        id: user.id,
        email: user.email,
        name: user.name,
        role: user.role,
        language: user.preferredLanguage,
        patientProfileId: profile?.id
      },
      config.jwtSecret,
      { expiresIn: '7d' }
    );

    res.json({
      success: true,
      token,
      user: {
        id: user.id,
        email: user.email,
        name: user.name,
        role: user.role,
        language: user.preferredLanguage,
        profile
      }
    });
  } catch (err) {
    next(err);
  }
};

export const register = async (req, res, next) => {
  try {
    const { email, password, name, role = 'PATIENT', preferredLanguage = 'en', phone } = req.body;

    if (!email || !password || !name) {
      return res.status(400).json({ error: 'Email, password, and name are required' });
    }

    if (db.findUserByEmail(email)) {
      return res.status(409).json({ error: 'User with this email already exists' });
    }

    const salt = bcrypt.genSaltSync(10);
    const passwordHash = bcrypt.hashSync(password, salt);

    const newUser = db.createUser({
      email,
      passwordHash,
      name,
      role,
      preferredLanguage,
      phoneNumber: phone
    });

    const token = jwt.sign(
      {
        id: newUser.id,
        email: newUser.email,
        name: newUser.name,
        role: newUser.role,
        language: newUser.preferredLanguage
      },
      config.jwtSecret,
      { expiresIn: '7d' }
    );

    res.status(201).json({
      success: true,
      token,
      user: {
        id: newUser.id,
        email: newUser.email,
        name: newUser.name,
        role: newUser.role,
        language: newUser.preferredLanguage
      }
    });
  } catch (err) {
    next(err);
  }
};

export const getCurrentUser = async (req, res) => {
  if (!req.user) {
    return res.status(401).json({ error: 'Unauthorized' });
  }
  const user = db.findUserById(req.user.id);
  const profile = user ? db.getPatientProfileByUserId(user.id) : null;
  res.json({
    success: true,
    user: user ? { ...user, passwordHash: undefined, profile } : req.user
  });
};
