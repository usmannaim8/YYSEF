import 'dotenv/config';
import cors from 'cors';
import express from 'express';
import helmet from 'helmet';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { closePool } from './db.js';
import apiRouter from './routes/api.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = Number(process.env.PORT) || 3000;

app.set('trust proxy', 1);

// Security headers via Helmet (iframe-safe for preview, strict MIME/referrer/transport policies)
app.use(
  helmet({
    xFrameOptions: false,
    crossOriginEmbedderPolicy: false,
    contentSecurityPolicy: {
      directives: {
        defaultSrc: ["'self'"],
        scriptSrc: ["'self'"],
        styleSrc: ["'self'", "'unsafe-inline'", 'https://fonts.googleapis.com'],
        fontSrc: ["'self'", 'https://fonts.gstatic.com'],
        imgSrc: ["'self'", 'data:', 'https:'],
        mediaSrc: ["'self'", 'https:'],
        connectSrc: ["'self'"],
        frameAncestors: null,
      },
    },
  })
);

// Configured CORS origins
const allowedOrigins = (process.env.CORS_ORIGINS || '')
  .split(',')
  .map((o) => o.trim())
  .filter(Boolean);

app.use(
  cors({
    origin(origin, callback) {
      if (!origin || allowedOrigins.length === 0) {
        return callback(null, true);
      }
      if (allowedOrigins.includes(origin) || origin.startsWith('http://localhost:')) {
        return callback(null, true);
      }
      return callback(new Error('Origin not allowed by CORS policy'));
    },
    methods: ['GET', 'POST', 'OPTIONS'],
  })
);

app.use(express.json({ limit: '1mb' }));

// API Routes
app.use('/api', apiRouter);

// API 404 handler
app.use('/api', (_req, res) => {
  res.status(404).json({ error: 'API endpoint not found.' });
});

// Serve generated & local visual assets cleanly
app.use(
  '/src/assets/images',
  express.static(path.join(__dirname, 'src/assets/images'), { maxAge: '7d' })
);

// Serve static frontend from public/
const publicDir = path.join(__dirname, 'public');
app.use(express.static(publicDir, { maxAge: process.env.NODE_ENV === 'production' ? '1d' : 0 }));

// SPA / root HTML fallback for non-API GET requests
app.get('*', (req, res, next) => {
  if (req.path.startsWith('/api')) return next();
  return res.sendFile(path.join(publicDir, 'index.html'));
});

// Centralized JSON error handler
app.use((err, req, res, _next) => {
  console.error(`[YYSEF Server Error] ${req.method} ${req.originalUrl}:`, err.message);
  if (err.message === 'Origin not allowed by CORS policy') {
    return res.status(403).json({ error: 'Cross-origin request denied.' });
  }
  if (err.type === 'entity.parse.failed') {
    return res.status(400).json({ error: 'Malformed JSON request body.' });
  }
  return res.status(500).json({
    error: 'An unexpected server error occurred. Please try again shortly.',
  });
});

const server = app.listen(PORT, '0.0.0.0', () => {
  console.log(`YYSEF NIGERIA LIMITED server listening on http://0.0.0.0:${PORT}`);
});

// Graceful shutdown
async function shutdown(signal) {
  console.log(`\nReceived ${signal}. Closing HTTP server and PostgreSQL pool...`);
  server.close(async () => {
    try {
      await closePool();
      console.log('Clean shutdown complete.');
      process.exit(0);
    } catch (err) {
      console.error('Error closing PostgreSQL pool:', err.message);
      process.exit(1);
    }
  });
  setTimeout(() => process.exit(1), 8000).unref();
}

process.on('SIGINT', () => void shutdown('SIGINT'));
process.on('SIGTERM', () => void shutdown('SIGTERM'));
