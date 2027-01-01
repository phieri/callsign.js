/**
 * @jest-environment node
 */

import { createRequire } from 'node:module';
import * as esm from 'callsign.js';

const require = createRequire(import.meta.url);
const commonjs = require('callsign.js');

describe.each([
  ['ES modules', esm],
  ['CommonJS', commonjs]
])('%s Node API', (_format, api) => {
  test('parses complete call signs without requiring an allocated prefix', () => {
    expect(api.parseCallsign('  qq1abc/qrp  ')).toEqual({
      raw: 'QQ1ABC/QRP',
      prefix: 'QQ',
      digit: '1',
      suffix: 'ABC',
      portable: '/QRP'
    });
    expect(api.parseCallsign('W1AW/XYZ')).toBeNull();
    expect(api.parseCallsign('Contact W1AW')).toBeNull();
  });

  test('finds allocated uppercase call signs and their UTF-16 indices', () => {
    expect(api.findCallsigns('📻 W1AW, QQ1ABC and SM8AYA/P; w1aw')).toEqual([
      { callsign: 'W1AW', index: 3 },
      { callsign: 'SM8AYA/P', index: 20 }
    ]);
    expect(api.findCallsigns('éW1AW W1AW/XYZ')).toEqual([]);
  });

  test('provides the existing lookup and phonetic utilities', () => {
    expect(api.getPhonetics('W1AW')).toBe('Whiskey One Alfa Whiskey');
    expect(api.getFlag('US')).toBe('🇺🇸');
    expect(api.isValidPrefix('SM')).toBe(true);
    expect(api.isValidPrefix('QQ')).toBe(false);
    expect(api.getCountry('HB0')).toBe('LI');
    expect(api.getCountry('QQ1')).toBeUndefined();
  });
});
