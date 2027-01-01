/**
 * @jest-environment node
 */

import { execFileSync } from 'node:child_process';
import { mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

test('packed package works in an isolated Node consumer', () => {
  const directory = mkdtempSync(join(tmpdir(), 'callsign-package-'));
  const root = fileURLToPath(new URL('..', import.meta.url));

  try {
    const tarball = execFileSync('npm', [
      'pack', '--silent', '--ignore-scripts', '--pack-destination', directory
    ], { cwd: root, encoding: 'utf8' }).trim();
    execFileSync('npm', [
      'install', '--ignore-scripts', '--offline', '--no-audit', '--no-fund',
      join(directory, tarball)
    ], { cwd: directory });

    execFileSync(process.execPath, ['--input-type=module', '--eval', `
      import assert from 'node:assert/strict';
      import { parseCallsign, findCallsigns } from 'callsign.js';
      assert.equal(parseCallsign('w1aw').raw, 'W1AW');
      assert.deepEqual(findCallsigns('hi W1AW'), [{ callsign: 'W1AW', index: 3 }]);
    `], { cwd: directory });
    execFileSync(process.execPath, ['--eval', `
      const assert = require('node:assert/strict');
      const api = require('callsign.js');
      assert.equal(api.getCountry('SM8'), 'SE');
      assert.ok(require.resolve('callsign.js/src/callsign.js'));
      assert.ok(require.resolve('callsign.js/src/callsign.css'));
    `], { cwd: directory });
  } finally {
    rmSync(directory, { recursive: true, force: true });
  }
}, 30000);
