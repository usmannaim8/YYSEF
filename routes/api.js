import { Router } from 'express';
import { isDatabaseConfigured, query } from '../db.js';
import {
  SEED_MACHINERY,
  SEED_MEDIA_ASSETS,
  SEED_PROJECTS,
  TONNAGE_RANGES,
  filterMachinery,
  filterProjects,
  generateReferenceCode,
  validateQuotePayload,
} from '../lib/domain.js';

const router = Router();

// In-memory fallback store used ONLY when DATABASE_URL is not yet configured
const memoryQuoteStore = [];

/**
 * Optional RFQ notification hook (webhook / SMTP configuration via .env).
 * Safely no-ops when notification environment variables are not set.
 */
async function dispatchRfqNotification(quoteRecord) {
  const webhookUrl = (process.env.NOTIFY_WEBHOOK_URL || '').trim();
  if (webhookUrl) {
    try {
      const parsed = new URL(webhookUrl);
      const isAllowedProtocol = parsed.protocol === 'https:';
      const host = parsed.hostname.toLowerCase();
      const isPrivateHost =
        host === 'localhost' ||
        host === '127.0.0.1' ||
        host === '::1' ||
        host.startsWith('10.') ||
        host.startsWith('192.168.') ||
        host.startsWith('169.254.');

      if (isAllowedProtocol && !isPrivateHost) {
        await fetch(parsed.toString(), {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            event: 'yysef.quote_request.created',
            referenceCode: quoteRecord.reference_code,
            division: quoteRecord.division,
            companyName: quoteRecord.company_name,
            siteState: quoteRecord.site_state,
            createdAt: quoteRecord.created_at,
          }),
          signal: AbortSignal.timeout(4000),
        });
      }
    } catch (err) {
      console.warn('[YYSEF Notify] Optional webhook notification skipped:', err.message);
    }
  }

  // SMTP hook point: integrate nodemailer here when SMTP_HOST/SMTP_USER/SMTP_PASS are provisioned.
  if (process.env.SMTP_HOST && process.env.RFQ_NOTIFY_EMAIL) {
    console.info(
      `[YYSEF Notify] RFQ ${quoteRecord.reference_code} queued for ${process.env.RFQ_NOTIFY_EMAIL}`
    );
  }
}

router.get('/health', async (_req, res) => {
  let dbStatus = 'fallback_seed';
  if (isDatabaseConfigured()) {
    try {
      await query('SELECT 1');
      dbStatus = 'connected';
    } catch (err) {
      console.error('[YYSEF Health] Database check failed:', err.message);
      dbStatus = 'unavailable';
    }
  }

  res.json({
    ok: true,
    company: 'YYSEF NIGERIA LIMITED',
    headquarters: 'Lagos, Nigeria',
    coverage: 'Nationwide Operations',
    database: dbStatus,
    timestamp: new Date().toISOString(),
  });
});

router.get('/media', async (req, res, next) => {
  try {
    const section = typeof req.query.section === 'string' ? req.query.section.trim() : '';

    if (isDatabaseConfigured()) {
      try {
        const sql = section
          ? 'SELECT media_key, media_type, url, alt_text, section_tag, updated_at FROM media_assets WHERE section_tag = $1 ORDER BY id ASC'
          : 'SELECT media_key, media_type, url, alt_text, section_tag, updated_at FROM media_assets ORDER BY id ASC';
        const result = await query(sql, section ? [section] : []);
        return res.json({ source: 'postgresql', items: result.rows });
      } catch (dbErr) {
        console.warn('[YYSEF API] Falling back to seed media:', dbErr.message);
      }
    }

    const items = section
      ? SEED_MEDIA_ASSETS.filter((item) => item.section_tag === section)
      : SEED_MEDIA_ASSETS;
    return res.json({ source: 'seed', items });
  } catch (err) {
    return next(err);
  }
});

router.get('/machinery', async (req, res, next) => {
  try {
    const category = typeof req.query.category === 'string' ? req.query.category.trim() : 'All';
    const tonnageRange =
      typeof req.query.tonnageRange === 'string' ? req.query.tonnageRange.trim() : 'all';
    const operatorOnly = req.query.operatorAvailable === 'true';

    if (isDatabaseConfigured()) {
      try {
        const conditions = [];
        const params = [];

        if (category && category !== 'All') {
          params.push(category);
          conditions.push(`category = $${params.length}`);
        }

        const rangeObj = TONNAGE_RANGES.find((r) => r.id === tonnageRange);
        if (rangeObj && rangeObj.id !== 'all') {
          params.push(rangeObj.min);
          conditions.push(`tonnage >= $${params.length}`);
          if (Number.isFinite(rangeObj.max)) {
            params.push(rangeObj.max);
            conditions.push(`tonnage <= $${params.length}`);
          }
        }

        if (operatorOnly) {
          conditions.push('operator_available = TRUE');
        }

        const whereClause = conditions.length > 0 ? `WHERE ${conditions.join(' AND ')}` : '';
        const sql = `
          SELECT id, name, category, tonnage::float8 AS tonnage, daily_rate_ngn,
                 weekly_rate_ngn, monthly_rate_ngn, operator_available, status,
                 media_key, specs_summary
          FROM machinery_rentals
          ${whereClause}
          ORDER BY tonnage ASC, id ASC
        `;
        const result = await query(sql, params);
        return res.json({ source: 'postgresql', items: result.rows });
      } catch (dbErr) {
        console.warn('[YYSEF API] Falling back to seed machinery:', dbErr.message);
      }
    }

    const items = filterMachinery(SEED_MACHINERY, {
      category,
      tonnageRange,
      operatorOnly,
    });
    return res.json({ source: 'seed', items });
  } catch (err) {
    return next(err);
  }
});

router.get('/projects', async (req, res, next) => {
  try {
    const category = typeof req.query.category === 'string' ? req.query.category.trim() : 'All';
    const status = typeof req.query.status === 'string' ? req.query.status.trim() : 'All';

    if (isDatabaseConfigured()) {
      try {
        const conditions = [];
        const params = [];

        if (category && category !== 'All') {
          params.push(category);
          conditions.push(`category = $${params.length}`);
        }
        if (status && status !== 'All') {
          params.push(status);
          conditions.push(`status = $${params.length}`);
        }

        const whereClause = conditions.length > 0 ? `WHERE ${conditions.join(' AND ')}` : '';
        const sql = `
          SELECT id, title, division, category, location_state, status,
                 year_completed, client_type, summary, media_key
          FROM projects
          ${whereClause}
          ORDER BY status DESC, year_completed DESC, id ASC
        `;
        const result = await query(sql, params);
        return res.json({ source: 'postgresql', items: result.rows });
      } catch (dbErr) {
        console.warn('[YYSEF API] Falling back to seed projects:', dbErr.message);
      }
    }

    const items = filterProjects(SEED_PROJECTS, { category, status });
    return res.json({ source: 'seed', items });
  } catch (err) {
    return next(err);
  }
});

router.post('/quotes', async (req, res, next) => {
  try {
    const validation = validateQuotePayload(req.body);
    if (!validation.valid) {
      return res.status(400).json({
        error: 'Please correct the highlighted fields before submitting your RFQ.',
        fieldErrors: validation.errors,
      });
    }

    const { sanitized } = validation;
    const referenceCode = generateReferenceCode();

    if (isDatabaseConfigured()) {
      const sql = `
        INSERT INTO quote_requests (
          reference_code,
          division,
          company_name,
          contact_name,
          email,
          phone,
          site_state,
          timeline_or_duration,
          dynamic_details,
          status
        ) VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9::jsonb, 'Received')
        RETURNING id, reference_code, division, company_name, contact_name,
                  email, phone, site_state, timeline_or_duration,
                  dynamic_details, status, created_at
      `;
      const params = [
        referenceCode,
        sanitized.division,
        sanitized.companyName,
        sanitized.contactName,
        sanitized.email,
        sanitized.phone,
        sanitized.siteState,
        sanitized.timelineOrDuration,
        JSON.stringify(sanitized.dynamicDetails),
      ];

      const result = await query(sql, params);
      const created = result.rows[0];
      void dispatchRfqNotification(created);

      return res.status(201).json({
        source: 'postgresql',
        referenceCode: created.reference_code,
        status: created.status,
        createdAt: created.created_at,
        quote: created,
      });
    }

    // Preview/unconfigured fallback store so RFQ submission works seamlessly before Neon DATABASE_URL is added
    const created = {
      id: memoryQuoteStore.length + 1,
      reference_code: referenceCode,
      division: sanitized.division,
      company_name: sanitized.companyName,
      contact_name: sanitized.contactName,
      email: sanitized.email,
      phone: sanitized.phone,
      site_state: sanitized.siteState,
      timeline_or_duration: sanitized.timelineOrDuration,
      dynamic_details: sanitized.dynamicDetails,
      status: 'Received',
      created_at: new Date().toISOString(),
    };
    memoryQuoteStore.push(created);
    void dispatchRfqNotification(created);

    return res.status(201).json({
      source: 'memory_preview',
      referenceCode: created.reference_code,
      status: created.status,
      createdAt: created.created_at,
      quote: created,
    });
  } catch (err) {
    return next(err);
  }
});

export default router;
