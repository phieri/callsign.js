import { readFileSync } from 'node:fs';
import { jest } from '@jest/globals';

const source = readFileSync(new URL('../src/callsign.js', import.meta.url), 'utf8');
let frame;

function load(attributes = '', content = '') {
  frame = document.createElement('iframe');
  frame.src = '/';
  document.body.appendChild(frame);
  const doc = frame.contentDocument;
  doc.appendChild(doc.createElement('html'));
  doc.documentElement.innerHTML = '<head></head><body></body>';
  doc.head.innerHTML = `<script id="callsign-js" src="/assets/callsign.js" ${attributes}></script>`;
  doc.body.innerHTML = content;
  frame.contentWindow.eval(source);
  doc.dispatchEvent(new frame.contentWindow.Event('DOMContentLoaded'));
  const element = doc.createElement('call-sign');
  element.textContent = 'W1AW';
  doc.body.appendChild(element);
  return element.shadowRoot;
}

afterEach(() => frame?.remove());

test('resolves default stylesheet beside the script', () => {
  const shadow = load();
  expect(shadow.querySelector('link').href).toBe('http://localhost/assets/callsign.css');
});

test('respects explicit page-relative stylesheet and all disabled rendering options', () => {
  const shadow = load('data-css-path="/theme.css" data-flag="false" data-monospace="false" data-phonetic="false"');
  expect(shadow.querySelector('link').href).toBe('http://localhost/theme.css');
  expect(shadow.querySelector('.cs-flag')).toBeNull();
  const wrapper = shadow.querySelector('.cs-wrapper');
  expect(wrapper.classList.contains('monospace')).toBe(false);
  expect(wrapper.hasAttribute('aria-label')).toBe(false);
  expect(wrapper.hasAttribute('role')).toBe(false);
  expect(wrapper.querySelector('[aria-hidden]')).toBeNull();
});

test.each([
  'javascript:alert(1)', 'java&#10;script:alert(1)', 'data:text/css,body{}',
  '//example.com/theme.css', 'https://example.com/theme.css',
  '\\\\example.com/theme.css', 'file:///theme.css', 'https:example.com/theme.css'
])('rejects unsafe or cross-origin stylesheet override %s', (path) => {
  expect(load(`data-css-path="${path}"`).querySelector('link').href)
    .toBe('http://localhost/assets/callsign.css');
});

test('data-search initializes rendered elements in the document', () => {
  load('data-search="true"', '<p>W1AW</p><call-sign>SM8AYA</call-sign>');
  const document = frame.contentDocument;
  expect(document.querySelector('p call-sign').shadowRoot.querySelector('.cs-flag').title).toBe('US');
  expect(document.querySelector('body > call-sign').shadowRoot.querySelector('.cs-flag').title).toBe('SE');
});

test('search is disabled by default', () => {
  load('', '<p>W1AW</p>');
  expect(frame.contentDocument.querySelector('p call-sign')).toBeNull();
});

test.each(['article', '.log', '#contacts'])('searches only matching %s elements', (selector) => {
  load(`data-search="true" data-search-selector="${selector}"`,
    '<p>W1AW</p><article class="log" id="contacts">K2ABC <b>SM8AYA</b></article><p>DL1ABC</p>');
  const doc = frame.contentDocument;
  expect([...doc.querySelectorAll('article call-sign')].map(element => element.textContent))
    .toEqual(['K2ABC', 'SM8AYA']);
  expect(doc.querySelectorAll('body > p call-sign')).toHaveLength(0);
});

test('searches all matching and nested scopes, including on subsequent searches', () => {
  load('data-search="true" data-search-selector=".log"',
    '<div class="log">W1AW <span class="log">K2ABC</span></div><div class="log">SM8AYA</div><p>DL1ABC</p>');
  const doc = frame.contentDocument;
  expect(doc.querySelectorAll('.log call-sign')).toHaveLength(3);
  doc.querySelectorAll('.log')[2].append(' G0XYZ');
  frame.contentWindow.Callsign.searchCallsigns();
  expect(doc.querySelectorAll('.log call-sign')).toHaveLength(4);
  expect(doc.querySelector('p call-sign')).toBeNull();
  expect(doc.querySelector('call-sign call-sign')).toBeNull();
});

test('does not search outside the body or protected ancestors', () => {
  load('data-search="true" data-search-selector=".log"',
    '<pre><span class="log">W1AW</span></pre><div class="log">K2ABC</div>');
  const doc = frame.contentDocument;
  const headScope = doc.createElement('title');
  headScope.className = 'log';
  headScope.textContent = 'SM8AYA';
  doc.head.appendChild(headScope);
  frame.contentWindow.Callsign.searchCallsigns();
  expect(doc.querySelector('pre call-sign')).toBeNull();
  expect(headScope.querySelector('call-sign')).toBeNull();
  expect(doc.querySelector('div.log call-sign').textContent).toBe('K2ABC');
});

test('unmatched selectors do not search the body', () => {
  load('data-search="true" data-search-selector=".missing"', '<p>W1AW</p>');
  expect(frame.contentDocument.querySelector('p call-sign')).toBeNull();
});

test('invalid selectors report an error without searching the body', () => {
  load('data-search-selector="["', '<p>W1AW</p>');
  const error = jest.spyOn(frame.contentWindow.console, 'error').mockImplementation(() => {});
  frame.contentWindow.Callsign.searchCallsigns();
  expect(error).toHaveBeenCalledWith('Invalid callsign search selector:', '[');
  expect(frame.contentDocument.querySelector('p call-sign')).toBeNull();
  error.mockRestore();
});
