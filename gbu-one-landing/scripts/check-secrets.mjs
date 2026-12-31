/**
 * CI secret guard for the GBU One landing page.
 *
 * Allows the intentionally PUBLIC Supabase values:
 *   - https://<project>.supabase.co
 *   - sb_publishable_<...>
 *
 * Fails on anything privileged: sb_secret_ keys, service-role JWTs,
 * generic API/private keys, and unexpected values in public/auth/config.js.
 */
import { execFileSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import path from 'node:path';

const ROOT = path.resolve(import.meta.dirname, '..');

function trackedFiles() {
  try {
    return execFileSync('git', ['ls-files', '-z'], { cwd: ROOT, encoding: 'utf8' })
      .split('\0')
      .filter(Boolean);
  } catch {
    // Outside git (e.g. CI checkout without .git): fall back to scanning key dirs.
    return [
      'server.ts',
      'setup_landing_config.js',
      'package.json',
      'index.html',
      '.env.example',
      'src',
      'public/auth',
    ];
  }
}

const SKIP_EXT = /\.(png|jpe?g|webp|gif|ico|svg|ttf|woff2?|zip|apk|pdf|mp4|lock)$/i;
const SKIP_PATH = /(^|\/)node_modules\/|(^|\/)dist\/|(^|\/)main-repo\//;

// Documentation may describe forbidden patterns with ellipses / placeholders.
const DOC_FILES = /\.(md|txt)$/i;
const DOC_PLACEHOLDER = /(sb_secret_(\.\.\.|…|REPLACE_ME|kSUtBv\.\.\.)|service_role|\bexample\b|\bnever\b|\brefus)/i;

const RULES = [
  {
    name: 'Supabase secret key',
    // Real sb_secret_ tokens are >= 16 base64url chars; docs use short/ellipsis placeholders.
    re: /sb_secret_[A-Za-z0-9_-]{16,}/,
  },
  {
    name: 'Supabase service-role / legacy JWT',
    re: /eyJ[A-Za-z0-9_-]{10,}\.eyJ[A-Za-z0-9_-]{10,}\.[A-Za-z0-9_-]{10,}/,
  },
  {
    name: 'Private key block',
    re: /-----BEGIN (?:RSA |EC |OPENSSH |PGP )?PRIVATE KEY-----/,
  },
  {
    name: 'AWS access key',
    re: /AKIA[0-9A-Z]{16}/,
  },
  {
    name: 'GitHub token',
    re: /gh[pousr]_[A-Za-z0-9]{20,}/,
  },
  {
    name: 'Generic secret assignment',
    re: /\b(?:API_SECRET|SECRET_KEY|DB_PASSWORD|DATABASE_URL|SERVICE_ROLE_KEY)\s*[:=]\s*["']?[A-Za-z0-9_\-\/+=]{12,}/i,
  },
];

function isAllowedPublicConfig(file, contents) {
  if (!/^public\/auth\/config\.(js|example\.js)$/.test(file)) return false;
  const urlMatches = [...contents.matchAll(/https:\/\/([a-z0-9-]+)\.supabase\.co\/?/g)].map((m) => m[1]);
  const keyMatches = [...contents.matchAll(/sb_publishable_[A-Za-z0-9_-]+/g)].map((m) => m[0]);
  const allowedUrls = new Set(['pjnxllnncsoroevgfbmt', 'YOUR_PROJECT']);
  const allowedKeys = new Set(['sb_publishable_EpGLgxBibnRp3wBdBOjY3A_rvyk9Dld', 'sb_publishable_REPLACE_ME']);
  return urlMatches.every((u) => allowedUrls.has(u)) && keyMatches.every((k) => allowedKeys.has(k));
}

const violations = [];
for (const rel of trackedFiles()) {
  const file = rel.replace(/\\/g, '/');
  if (SKIP_EXT.test(file) || SKIP_PATH.test(file)) continue;
  if (/(^|\/)\.env($|\.)/i.test(file) && !/\.example$/i.test(file)) {
    violations.push(`${file}: .env file must never be committed`);
    continue;
  }

  let contents;
  try {
    contents = readFileSync(path.join(ROOT, file), 'utf8');
  } catch {
    continue;
  }

  const isPublicConfig = /^public\/auth\/config\.(js|example\.js)$/.test(file);
  if (isPublicConfig) {
    if (!isAllowedPublicConfig(file, contents)) {
      violations.push(`${file}: unexpected Supabase URL or key (only allowlisted public values permitted)`);
    }
    if (/sb_secret_[A-Za-z0-9_-]{8,}|eyJ[A-Za-z0-9_-]{10,}/.test(contents)) {
      violations.push(`${file}: privileged key detected in public config`);
    }
    continue;
  }

  const lines = contents.split(/\r?\n/);
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    if (DOC_FILES.test(file) && DOC_PLACEHOLDER.test(line)) continue;
    for (const { name, re } of RULES) {
      if (re.test(line)) {
        violations.push(`${file}:${i + 1}: matched ${name}`);
      }
    }
  }
}

if (violations.length > 0) {
  console.error('SECRET GUARD FAILED — potential private data in the repository:');
  for (const v of violations) console.error('  - ' + v);
  process.exit(1);
}

console.log('Secret guard passed: no privileged keys or private env files found.');
