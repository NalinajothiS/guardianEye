import dotenv from 'dotenv';
dotenv.config({ path: '../.env' });
dotenv.config();

export const config = {
  port: process.env.PORT || 5000,
  nodeEnv: process.env.NODE_ENV || 'development',
  jwtSecret: process.env.JWT_SECRET || 'guardianeye_default_jwt_secret_key_2026',
  corsOrigin: process.env.CORS_ORIGIN || 'http://localhost:5173',
  databaseUrl: process.env.DATABASE_URL || 'mysql://root:password@localhost:3306/guardianeye',
  useSqliteDev: process.env.USE_SQLITE_DEV !== 'false',
  openaiApiKey: process.env.OPENAI_API_KEY || '',
  geminiApiKey: process.env.GEMINI_API_KEY || ''
};
