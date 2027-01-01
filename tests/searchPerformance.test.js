import '../src/callsign.js';

describe('searchCallsigns on large documents', () => {
  afterEach(() => {
    document.body.innerHTML = '';
  });

  test('finds all call signs in a large document', () => {
    const paragraphs = Array.from({ length: 250 }, (_, index) => {
      return `<p>Contact W1AW about ${index}, then SM8AYA and DL1ABC before wrapping up.</p>`;
    }).join('');

    document.body.innerHTML = paragraphs;

    const scriptElement = document.createElement('script');
    scriptElement.id = 'callsign-js';
    scriptElement.dataset.search = 'true';
    document.body.appendChild(scriptElement);

    window.Callsign.searchCallsigns();

    expect(document.querySelectorAll('call-sign').length).toBe(750);
  });
});
