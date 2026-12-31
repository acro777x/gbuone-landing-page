import test from 'node:test';
import assert from 'node:assert/strict';
import {
  APP_CONFIG,
  SCHOOL_THEMES,
  computePapersToOvertake,
  detectVisitorPlatform,
  formatMinutesCountdown,
  getAvatarsBySchool,
  getSchoolTheme,
  isSoftwareGlRenderer,
  shouldEnableDesktop3D,
  truncateChecksum,
} from './landingData';

test('shouldEnableDesktop3D strictly disables Three.js on phones and narrow/reduced-motion viewports', () => {
  assert.equal(
    shouldEnableDesktop3D({
      viewportWidth: 390,
      hasFinePointer: false,
      prefersReducedMotion: false,
      isTouchDevice: true,
    }),
    false,
  );
  assert.equal(
    shouldEnableDesktop3D({
      viewportWidth: 768,
      hasFinePointer: true,
      prefersReducedMotion: false,
      isTouchDevice: false,
    }),
    false,
  );
  assert.equal(
    shouldEnableDesktop3D({
      viewportWidth: 1440,
      hasFinePointer: true,
      prefersReducedMotion: true,
      isTouchDevice: false,
    }),
    false,
  );
  assert.equal(
    shouldEnableDesktop3D({
      viewportWidth: 1440,
      hasFinePointer: true,
      prefersReducedMotion: false,
      isTouchDevice: false,
    }),
    true,
  );
});

test('detectVisitorPlatform distinguishes iOS, Android, and desktop accurately', () => {
  assert.equal(
    detectVisitorPlatform('Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X)'),
    'ios',
  );
  assert.equal(
    detectVisitorPlatform('Mozilla/5.0 (Linux; Android 15; Pixel 9)'),
    'android',
  );
  assert.equal(
    detectVisitorPlatform('Mozilla/5.0 (X11; Linux x86_64) Chrome/130.0'),
    'desktop',
  );
});

test('all 8 schools have themes and matching avatars', () => {
  assert.equal(SCHOOL_THEMES.length, 8);
  for (const school of SCHOOL_THEMES) {
    assert.equal(getSchoolTheme(school.code).code, school.code);
    assert.ok(getAvatarsBySchool(school.code).length >= 2, `${school.code} should have avatars`);
  }
});

test('formatMinutesCountdown handles zero, minutes, and hours', () => {
  assert.equal(formatMinutesCountdown(0), 'Starting now');
  assert.equal(formatMinutesCountdown(24), 'Starts in 24 min');
  assert.equal(formatMinutesCountdown(60), 'Starts in 1h');
  assert.equal(formatMinutesCountdown(95), 'Starts in 1h 35m');
});

test('computePapersToOvertake matches the 21-paper rule from APP_FACTS', () => {
  assert.equal(computePapersToOvertake(0, APP_CONFIG.adminSeedPoints, APP_CONFIG.pointsPerApprovedPaper), 21);
  assert.equal(computePapersToOvertake(1050, 1000, 50), 0);
  assert.equal(computePapersToOvertake(1000, 1000, 50), 1);
});

test('isSoftwareGlRenderer detects SwiftShader and llvmpipe', () => {
  assert.equal(isSoftwareGlRenderer('ANGLE (Google, Vulkan 1.3.0 (SwiftShader Device))'), true);
  assert.equal(isSoftwareGlRenderer('llvmpipe (LLVM 15.0.7, 256 bits)'), true);
  assert.equal(isSoftwareGlRenderer('ANGLE (Apple, Apple M3 Pro)'), false);
});

test('truncateChecksum shortens SHA-256 cleanly', () => {
  const short = truncateChecksum(APP_CONFIG.sha256, 8);
  assert.ok(short.startsWith('5b3b804e'));
  assert.ok(short.endsWith('b7b58a'));
  assert.ok(short.includes('…'));
});
