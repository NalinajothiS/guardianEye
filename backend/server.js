import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';
import { config } from './src/config/env.js';
import { vectorStore } from './src/rag/vectorStore.js';
import { auditLoggerMiddleware } from './src/middleware/auditLogger.js';
import { errorHandler } from './src/middleware/errorHandler.js';

// Import Routes
import authRoutes from './src/routes/authRoutes.js';
import chatRoutes from './src/routes/chatRoutes.js';
import simplifyRoutes from './src/routes/simplifyRoutes.js';
import journeyRoutes from './src/routes/journeyRoutes.js';
import navigationRoutes from './src/routes/navigationRoutes.js';
import fhirRoutes from './src/routes/fhirRoutes.js';
import analyticsRoutes from './src/routes/analyticsRoutes.js';
import operationsRoutes from './src/routes/operationsRoutes.js';

const app = express();

// Security and Logging Middleware
app.use(helmet({
  contentSecurityPolicy: false,
  crossOriginEmbedderPolicy: false
}));
app.use(cors({
  origin: '*',
  credentials: true
}));
app.use(morgan('dev'));
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));

// Audit Logger
app.use(auditLoggerMiddleware);

// API Routes
app.use('/api', authRoutes);
app.use('/api', chatRoutes);
app.use('/api', simplifyRoutes);
app.use('/api', journeyRoutes);
app.use('/api', navigationRoutes);
app.use('/api', fhirRoutes);
app.use('/api', analyticsRoutes);
app.use('/api', operationsRoutes);

// Health Check Endpoint
app.get('/api/health', (req, res) => {
  res.json({
    status: 'online',
    platform: 'GuardianEye Healthcare Operations & Patient Navigation Platform',
    version: '1.0.0',
    ragStore: {
      initialized: vectorStore.initialized,
      indexedDocuments: vectorStore.documents.length
    },
    supportedLanguages: ['en (English)', 'ta (Tamil)', 'hi (Hindi)', 'te (Telugu)'],
    timestamp: new Date().toISOString()
  });
});

// Global Error Handler
app.use(errorHandler);

const PORT = config.port || 5000;

// Initialize Vector Knowledge Store and start server
const startServer = async () => {
  try {
    console.log('[GuardianEye] Initializing RAG vector store and knowledge base...');
    await vectorStore.initialize();

    app.listen(PORT, () => {
      console.log(`\n======================================================`);
      console.log(`🚀 GuardianEye Backend Server is LIVE on port ${PORT}`);
      console.log(`🏥 Healthcare AI Assistant & Patient Navigation Active`);
      console.log(`🔗 API Base: http://localhost:${PORT}/api`);
      console.log(`🛡️  FHIR Resources: http://localhost:${PORT}/api/fhir/bundle`);
      console.log(`======================================================\n`);
    });
  } catch (err) {
    console.error('[GuardianEye Server] Failed to start:', err);
    process.exit(1);
  }
};

startServer();
