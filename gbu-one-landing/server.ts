import 'dotenv/config';
import express, { type Request, type Response } from 'express';
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const HAS_DIST = existsSync(path.join(__dirname, 'dist', 'index.html'));
const IS_PROD = process.env.NODE_ENV === 'production' || (HAS_DIST && process.env.NODE_ENV !== 'development');
const SUPPORT_EMAIL = process.env.SUPPORT_EMAIL || 'support@gbuone.space';
const CONTACT_WEBHOOK_URL = process.env.CONTACT_WEBHOOK_URL || '';
const SUBMISSIONS_DIR = path.join(__dirname, 'data');
const SUBMISSIONS_FILE = path.join(SUBMISSIONS_DIR, 'contact-submissions.json');

const RELEASE_INFO = {
  appName: 'GBU One',
  maker: 'Kavirox',
  makerUrl: 'https://kavirox.space',
  packageId: 'in.gbu.one',
  adminPackageId: 'in.gbu.one.admin',
  version: '1.0.0',
  apkSize: '98.6 MB',
  apkUrl:
    process.env.APK_URL ||
    'https://github.com/acro777x/gbuone-landing-page/releases/latest/download/gbu-one.apk',
  sha256: '5b3b804e1161115c482ac6a859df0dc94cba0c395805ad59c3520f1f1db7b58a',
  updatedLabel: 'December 2026',
  supportEmail: SUPPORT_EMAIL,
  subjectCount: 841,
  schoolCount: 8,
  avatarCount: 38,
};

interface ContactSubmission {
  id: string;
  name: string;
  email: string;
  subject: string;
  message: string;
  createdAt: string;
}

const rateBuckets = new Map<string, { count: number; resetAt: number }>();
const RATE_WINDOW_MS = 10 * 60 * 1000;
const RATE_MAX = 10;

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const current = rateBuckets.get(ip);
  if (!current || now > current.resetAt) {
    rateBuckets.set(ip, { count: 1, resetAt: now + RATE_WINDOW_MS });
    return false;
  }
  current.count += 1;
  return current.count > RATE_MAX;
}

function saveSubmission(entry: ContactSubmission): void {
  if (!existsSync(SUBMISSIONS_DIR)) {
    mkdirSync(SUBMISSIONS_DIR, { recursive: true });
  }
  let existing: ContactSubmission[] = [];
  if (existsSync(SUBMISSIONS_FILE)) {
    try {
      const parsed = JSON.parse(readFileSync(SUBMISSIONS_FILE, 'utf-8'));
      if (Array.isArray(parsed)) existing = parsed;
    } catch {
      existing = [];
    }
  }
  existing.push(entry);
  writeFileSync(SUBMISSIONS_FILE, JSON.stringify(existing, null, 2), 'utf-8');
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

async function createServer() {
  const app = express();
  app.set('trust proxy', 1);
  app.use(express.json({ limit: '32kb' }));

  // Basic security headers
  app.use((_req, res, next) => {
    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.setHeader('X-Frame-Options', 'SAMEORIGIN');
    res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
    next();
  });

  // Health check
  app.get('/api/health', (_req: Request, res: Response) => {
    res.json({
      ok: true,
      service: 'gbu-one-landing',
      version: RELEASE_INFO.version,
      timestamp: new Date().toISOString(),
    });
  });

  // Public release metadata & APK verification info
  app.get('/api/release', (_req: Request, res: Response) => {
    res.json(RELEASE_INFO);
  });

  // Public landing config
  app.get('/api/config', (_req: Request, res: Response) => {
    res.json({
      appName: RELEASE_INFO.appName,
      maker: RELEASE_INFO.maker,
      makerUrl: RELEASE_INFO.makerUrl,
      supportEmail: RELEASE_INFO.supportEmail,
      packageId: RELEASE_INFO.packageId,
    });
  });

  // Contact / correction submission endpoint
  app.post('/api/contact', async (req: Request, res: Response) => {
    const ip = req.ip || 'unknown';
    if (isRateLimited(ip)) {
      res.status(429).json({ error: 'Too many requests. Please try again later.' });
      return;
    }

    const name = typeof req.body?.name === 'string' ? req.body.name.trim() : '';
    const email = typeof req.body?.email === 'string' ? req.body.email.trim() : '';
    const subject = typeof req.body?.subject === 'string' ? req.body.subject.trim() : 'GBU One Support';
    const message = typeof req.body?.message === 'string' ? req.body.message.trim() : '';

    if (!name || name.length > 100) {
      res.status(400).json({ error: 'Please provide a valid name (max 100 characters).' });
      return;
    }
    if (!email || email.length > 180 || !EMAIL_RE.test(email)) {
      res.status(400).json({ error: 'Please provide a valid email address.' });
      return;
    }
    if (!message || message.length < 5 || message.length > 2000) {
      res.status(400).json({ error: 'Message must be between 5 and 2000 characters.' });
      return;
    }

    const submission: ContactSubmission = {
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
      name,
      email,
      subject: subject.slice(0, 140),
      message,
      createdAt: new Date().toISOString(),
    };

    try {
      saveSubmission(submission);

      if (CONTACT_WEBHOOK_URL) {
        await fetch(CONTACT_WEBHOOK_URL, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(submission),
        }).catch(() => {});
      }

      res.status(201).json({
        ok: true,
        id: submission.id,
        supportEmail: SUPPORT_EMAIL,
      });
    } catch {
      res.status(500).json({
        error: `Could not save your message. Please email ${SUPPORT_EMAIL} directly.`,
      });
    }
  });

  // Public email confirmation / password reset relay (from main landing repo).
  // Captures one-time tokens before scrubbing the URL and relays them to gbuone://.
  app.get('/auth/config.js', (_req: Request, res: Response) => {
    res.type('application/javascript').sendFile(path.join(__dirname, 'public', 'auth', 'config.js'));
  });
  app.get(['/auth/confirm', '/auth/confirm/'], (_req: Request, res: Response) => {
    res.sendFile(path.join(__dirname, 'public', 'auth', 'confirm', 'index.html'));
  });

  if (!IS_PROD) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.join(__dirname, 'dist');
    app.use(express.static(distDir, { maxAge: '1d' }));
    app.get('*', (_req: Request, res: Response) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`GBU One landing page + backend running at http://localhost:${PORT}`);
  });
}

createServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
