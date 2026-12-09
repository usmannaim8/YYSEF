import pg from 'pg';

const { Pool } = pg;

let poolInstance = null;

/**
 * Determines whether a connection string requires SSL (e.g. Neon, Render, or production).
 */
export function shouldEnableSsl(connectionString = process.env.DATABASE_URL || '') {
  if (!connectionString) return false;
  const sslMode = (process.env.PGSSLMODE || '').toLowerCase();
  if (sslMode === 'disable') return false;
  if (sslMode === 'require' || sslMode === 'verify-full' || sslMode === 'verify-ca') {
    return true;
  }
  return (
    connectionString.includes('sslmode=require') ||
    connectionString.includes('neon.tech') ||
    connectionString.includes('render.com') ||
    process.env.NODE_ENV === 'production'
  );
}

/**
 * Checks if DATABASE_URL is configured.
 */
export function isDatabaseConfigured() {
  return Boolean(process.env.DATABASE_URL && process.env.DATABASE_URL.trim().length > 0);
}

/**
 * Lazily creates and returns the singleton pg.Pool.
 * Returns null if DATABASE_URL is not configured so local/unseeded previews fall back cleanly.
 */
export function getPool() {
  if (!isDatabaseConfigured()) {
    return null;
  }

  if (!poolInstance) {
    const connectionString = process.env.DATABASE_URL.trim();
    poolInstance = new Pool({
      connectionString,
      ssl: shouldEnableSsl(connectionString) ? { rejectUnauthorized: false } : false,
      max: 10,
      idleTimeoutMillis: 30000,
      connectionTimeoutMillis: 10000,
    });

    poolInstance.on('error', (err) => {
      console.error('[YYSEF DB] Unexpected idle PostgreSQL client error:', err.message);
    });
  }

  return poolInstance;
}

/**
 * Executes a parameterized SQL query against the PostgreSQL pool.
 */
export async function query(text, params = []) {
  const pool = getPool();
  if (!pool) {
    const err = new Error('DATABASE_URL is not configured');
    err.code = 'DB_NOT_CONFIGURED';
    throw err;
  }
  return pool.query(text, params);
}

/**
 * Gracefully closes the PostgreSQL pool on server shutdown.
 */
export async function closePool() {
  if (poolInstance) {
    const closing = poolInstance;
    poolInstance = null;
    await closing.end();
  }
}
