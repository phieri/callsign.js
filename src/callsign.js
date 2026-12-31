/**
 * @file Highlight radio call signs (including amateur) in web pages with this JavaScript library.
 * @version 1.3.0
 * @author Philip Eriksson <https://www.philiperiksson.se>
 * @see {@link https://github.com/phieri/callsign.js|Repository at GitHub}
 */

/** @constant */
const PHONETIC_TABLE = new Map([
  ['A', 'Alfa'],
  ['B', 'Bravo'],
  ['C', 'Charlie'],
  ['D', 'Delta'],
  ['E', 'Echo'],
  ['F', 'Foxtrot'],
  ['G', 'Golf'],
  ['H', 'Hotel'],
  ['I', 'India'],
  ['J', 'Juliett'],
  ['K', 'Kilo'],
  ['L', 'Lima'],
  ['M', 'Mike'],
  ['N', 'November'],
  ['O', 'Oscar'],
  ['P', 'Papa'],
  ['Q', 'Quebec'],
  ['R', 'Romeo'],
  ['S', 'Sierra'],
  ['T', 'Tango'],
  ['U', 'Uniform'],
  ['V', 'Victor'],
  ['W', 'Whiskey'],
  ['X', 'X-ray'],
  ['Y', 'Yankee'],
  ['Z', 'Zulu'],
  ['0', 'Ziro'],
  ['1', 'One'],
  ['2', 'Two'],
  ['3', 'Tree'],
  ['4', 'Four'],
  ['5', 'Five'],
  ['6', 'Six'],
  ['7', 'Seven'],
  ['8', 'Eight'],
  ['9', 'Niner'],
]);

/** @constant */
const PREFIX_TABLE = new Map([
  ['AD', ['C3']],
  ['AE', ['A6']],
  ['AF', ['YA', 'T6']],
  ['AG', ['V2']],
  ['AL', ['ZA']],
  ['AO', ['D2', 'D3']],
  ['AR', ['AY', 'AZ', 'LO', 'LP', 'LQ', 'LR', 'LS', 'LT', 'LU', 'LV', 'LW']],
  ['AT', ['OE']],
  ['AU', ['AX', 'VH', 'VI', 'VJ', 'VK', 'VN', 'VZ']],
  ['BA', ['E7', 'T9']],
  ['BB', ['8P']],
  ['BD', ['S2', 'S3']],
  ['BE', ['ON', 'OO', 'OP', 'OQ', 'OR', 'OS', 'OT']],
  ['BF', ['XT']],
  ['BG', ['LZ']],
  ['BH', ['A9']],
  ['BJ', ['TY']],
  ['BO', ['CP']],
  ['BR', ['PP', 'PQ', 'PR', 'PS', 'PT', 'PU', 'PV', 'PW', 'PX', 'PY', 'ZV', 'ZW', 'ZX', 'ZY', 'ZZ']],
  ['BS', ['C6']],
  ['BT', ['A5']],
  ['BW', ['A2']],
  ['BY', ['EU', 'EV', 'EW']],
  ['BZ', ['V3']],
  ['CA', ['CF', 'CG', 'CH', 'CI', 'CJ', 'CK', 'CY', 'CZ', 'VA', 'VB', 'VC', 'VD', 'VE', 'VF', 'VG', 'VO', 'VX', 'VY', 'XJ', 'XK', 'XL', 'XM', 'XN', 'XO']],
  ['CD', ['9Q']],
  ['CF', ['TL']],
  ['CG', ['TN']],
  ['CH', ['HB', 'HE']],
  ['CI', ['TU']],
  ['CL', ['CA', 'CB', 'CC', 'CD', 'CE', 'XQ', 'XR', '3G']],
  ['CM', ['TJ']],
  ['CN', ['B', 'XS', 'XX']],
  ['CO', ['HJ', 'HK', '5J', '5K']],
  ['CR', ['TE', 'TI']],
  ['CU', ['CM', 'CO', 'T4']],
  ['CY', ['5B', 'C4', 'H2', 'P3']],
  ['CZ', ['OK', 'OL']],
  ['DE', ['DA', 'DB', 'DC', 'DD', 'DE', 'DF', 'DG', 'DH', 'DI', 'DJ', 'DK', 'DL', 'DM', 'DN', 'DO', 'DP', 'DQ', 'DR']],
  ['DK', ['OU', 'OV', 'OW', 'OX', 'OY', 'OZ', 'XP']],
  ['DM', ['J7']],
  ['DO', ['HI']],
  ['DZ', ['7X']],
  ['EC', ['HC', 'HD']],
  ['EE', ['ES']],
  ['EG', ['SU']],
  ['ES', ['AM', 'AN', 'AO', 'EA', 'EB', 'EC', 'ED', 'EE', 'EF', 'EG', 'EH']],
  ['ET', ['ET']],
  ['FI', ['OF', 'OG', 'OH', 'OI', 'OJ']],
  ['FJ', ['3D']],
  ['FR', ['F', 'HW', 'HX', 'HY', 'TH', 'TM', 'TO', 'TP', 'TQ', 'TV', 'TW', 'TX']],
  ['GA', ['TR']],
  ['GB', ['G', 'M', 'VP', 'VQ', 'VS', 'ZB', 'ZC', 'ZD', 'ZE', 'ZF', 'ZG', 'ZH', 'ZI', 'ZJ', 'ZN', 'ZO', 'ZQ']],
  ['GD', ['J3']],
  ['GF', ['FY']],
  ['GH', ['9G']],
  ['GQ', ['3C']],
  ['GR', ['J4', 'SV', 'SW', 'SX', 'SY', 'SZ']],
  ['GT', ['TD', 'TG']],
  ['GY', ['8R']],
  ['HK', ['VR']],
  ['HN', ['HQ', 'HR']],
  ['HR', ['9A']],
  ['HT', ['4V', 'HH']],
  ['HU', ['HA', 'HG']],
  ['ID', ['YB', 'YC', 'YD', 'YE', 'YF', 'YG', 'YH', '7A', '7B', '7C', '7D', '7E', '7F', '7G', '7H', '7I', '8A', '8B', '8C', '8D', '8E', '8F', '8G', '8H', '8I']],
  ['IE', ['EI', 'EJ']],
  ['IL', ['4X', '4Z']],
  ['IN', ['AT', 'AU', 'AV', 'AW', 'VT', 'VU', 'VV', 'VW']],
  ['IQ', ['HN', 'YI']],
  ['IR', ['EP', 'EQ']],
  ['IS', ['TF']],
  ['IT', ['I', 'IZ']],
  ['JM', ['6Y']],
  ['JO', ['JY']],
  ['JP', ['JA', 'JB', 'JC', 'JD', 'JE', 'JF', 'JG', 'JH', 'JI', 'JJ', 'JK', 'JL', 'JM', 'JN', 'JO', 'JP', 'JQ', 'JR', 'JS']],
  ['KE', ['5Z']],
  ['KH', ['XU']],
  ['KN', ['V4']],
  ['KP', ['HM', 'P5', 'P6', 'P7', 'P8', 'P9']],
  ['KR', ['DS', 'DT', 'HL']],
  ['KW', ['9K']],
  ['LA', ['XW']],
  ['LB', ['OD']],
  ['LC', ['J6']],
  ['LI', ['HB0']],
  ['LK', ['4P', '4Q', '4R', '4S']],
  ['LS', ['7P']],
  ['LT', ['LY']],
  ['LU', ['LX']],
  ['LV', ['YL']],
  ['LY', ['5A']],
  ['MA', ['CN']],
  ['MC', ['3A']],
  ['MD', ['ER']],
  ['ME', ['4O']],
  ['MG', ['5R', '5S']],
  ['MK', ['Z3']],
  ['ML', ['TZ']],
  ['MM', ['XY', 'XZ']],
  ['MN', ['JT', 'JU', 'JV']],
  ['MO', ['XX9']],
  ['MT', ['9H']],
  ['MU', ['3B']],
  ['MW', ['7Q']],
  ['MX', ['XA', 'XB', 'XC', 'XD', 'XE', 'XF', 'XG', 'XH', 'XI', '4A', '4B', '4C', '6D', '6E', '6F', '6G', '6H', '6I', '6J']],
  ['MY', ['9M']],
  ['MZ', ['C9']],
  ['NA', ['V5']],
  ['NE', ['5U']],
  ['NG', ['5N']],
  ['NI', ['H6', 'H7', 'HT', 'YN']],
  ['NL', ['PA', 'PB', 'PC', 'PD', 'PE', 'PF', 'PG', 'PH', 'PI', 'PJ']],
  ['NO', ['LA', 'LB', 'LC', 'LD', 'LE', 'LF', 'LG', 'LH', 'LI', 'LJ', 'LK', 'LL', 'LM', 'LN']],
  ['NP', ['9N']],
  ['NZ', ['ZK', 'ZL', 'ZM']],
  ['OM', ['A4']],
  ['PA', ['HO', 'HP', '3E', '3F']],
  ['PE', ['OA', 'OB', 'OC', '4T']],
  ['PH', ['DU', 'DV', 'DW', 'DX', 'DY', 'DZ', '4D', '4E', '4F', '4G', '4H', '4I']],
  ['PK', ['AP', 'AQ', 'AR', 'AS', '6P', '6Q', '6R', '6S']],
  ['PL', ['HF', 'SN', 'SO', 'SP', 'SQ', 'SR', '3Z']],
  ['PR', ['KP', 'NP', 'WP']],
  ['PT', ['CR', 'CS', 'CT', 'CU']],
  ['PY', ['ZP']],
  ['QA', ['A7']],
  ['RE', ['FR']],
  ['RO', ['YO', 'YP', 'YQ', 'YR']],
  ['RS', ['YT', 'YU']],
  ['RU', ['R', 'UA', 'UB', 'UC', 'UD', 'UE', 'UF', 'UG', 'UH', 'UI']],
  ['SA', ['HZ', '7Z', '8Z']],
  ['SC', ['S7', 'S79']],
  ['SE', ['SA', 'SB', 'SC', 'SD', 'SE', 'SF', 'SG', 'SH', 'SI', 'SJ', 'SK', 'SL', 'SM', '7S']],
  ['SG', ['9V']],
  ['SI', ['S5']],
  ['SK', ['OM']],
  ['SM', ['T7']],
  ['SN', ['6V', '6W']],
  ['SR', ['PZ']],
  ['SV', ['HU', 'YS']],
  ['SY', ['YK']],
  ['SZ', ['3DA']],
  ['TD', ['TT']],
  ['TH', ['HS']],
  ['TN', ['3V', 'TS']],
  ['TR', ['TA', 'TB', 'TC', 'YM']],
  ['TT', ['9Y', '9Z']],
  ['TW', ['BM', 'BN', 'BO', 'BP', 'BQ', 'BU', 'BV', 'BW', 'BX']],
  ['TZ', ['5H', '5I']],
  ['UA', ['EM', 'EN', 'EO', 'UR', 'US', 'UT', 'UU', 'UV', 'UW', 'UX', 'UY', 'UZ']],
  ['UG', ['5X']],
  ['US', ['AA', 'AB', 'AC', 'AD', 'AE', 'AF', 'AG', 'AH', 'AI', 'AJ', 'AK', 'AL', 'K', 'N', 'W']],
  ['UY', ['CV', 'CW', 'CX']],
  ['VA', ['HV']],
  ['VC', ['J8']],
  ['VE', ['4M', 'YV', 'YW', 'YX', 'YY']],
  ['VN', ['3W', 'XV']],
  ['VU', ['YJ']],
  ['YE', ['7O']],
  ['ZA', ['ZR', 'ZS', 'ZT', 'ZU']],
  ['ZM', ['9J']],
  ['ZW', ['Z2']],
]);

/** @constant */
const SEARCH_REGEX = /(?<![\p{L}\p{N}\p{M}_/])([A-Z\d]{1,3}\d[A-Z]{1,3}(?:\/(?:\d|P|M|MM|AM|QRP))?)(?![\p{L}\p{N}\p{M}_/])/u;

/** @constant */
const PARTS_REGEX = /^([A-Z\d]{1,3})(\d)([A-Z]{1,3})(\/(?:\d|P|M|MM|AM|QRP))?$/;

/** @constant */
const DEFAULT_CSS_PATH = 'callsign.css';

/** @constant */
const REVERSE_PREFIX_MAP = new Map();
for (const [iso, prefixes] of PREFIX_TABLE) {
  for (const prefix of prefixes) {
    REVERSE_PREFIX_MAP.set(prefix, iso);
  }
}

/** @constant */
const SKIPPED_TEXT_NODE_TAGS = new Set([
  'SCRIPT', 'STYLE', 'CALL-SIGN', 'CODE', 'PRE', 'TEXTAREA', 'SELECT',
  'OPTION', 'NOSCRIPT', 'TEMPLATE', 'SVG', 'MATH'
]);

/** @constant */
const DEFAULT_CONFIG = {
  flag: true,
  monospace: true,
  phonetic: true,
  search: false,
  searchSelector: 'body',
  cssPath: DEFAULT_CSS_PATH
};

// Cache script element and configuration
let scriptElement = document.currentScript;
let config = null;

/**
 * Gets the script element and caches it.
 * @returns {HTMLScriptElement|null}
 */
function getScriptElement() {
  if (!scriptElement) {
    scriptElement = document.getElementById('callsign-js');
  }
  return scriptElement;
}

/**
 * Returns whether an attribute represents an enabled boolean value.
 * @param {DOMStringMap} dataset The dataset to read from.
 * @param {string} key The dataset key to read.
 * @param {boolean} fallback The default value.
 * @returns {boolean}
 */
function getBooleanConfigValue(dataset, key, fallback) {
  const value = dataset[key];
  return typeof value === 'string' ? value === 'true' : fallback;
}

/**
 * Normalizes a CSS path so only safe values are used.
 * @param {string|undefined} value The configured stylesheet path.
 * @returns {string}
 */
function sanitizeCssPath(value) {
  const script = getScriptElement();
  const fallback = script?.src
    ? new URL(DEFAULT_CSS_PATH, script.src).href
    : DEFAULT_CSS_PATH;
  if (typeof value !== 'string') {
    return fallback;
  }

  const trimmedValue = value.trim();
  if (!trimmedValue) {
    return fallback;
  }

  try {
    const cssUrl = new URL(trimmedValue, document.baseURI);
    if (!['http:', 'https:'].includes(cssUrl.protocol) ||
        cssUrl.origin !== window.location.origin ||
        cssUrl.username || cssUrl.password) {
      return fallback;
    }
    return cssUrl.href;
  } catch {
    return fallback;
  }
}

/**
 * Parses a call sign into its structural parts.
 * @param {string} text The text to parse.
 * @returns {{raw: string, prefix: string, digit: string, suffix: string, portable: string}|null}
 */
function parseCallsign(text) {
  const trimmedText = (text || '').trim();
  // Reject non-ASCII characters before uppercasing, which can change them into ASCII letters.
  if (!trimmedText || /[^A-Za-z0-9/]/.test(trimmedText)) {
    return null;
  }

  const match = trimmedText.toUpperCase().match(PARTS_REGEX);
  if (!match) {
    return null;
  }

  return {
    raw: match[0],
    prefix: match[1],
    digit: match[2],
    suffix: match[3],
    portable: match[4] || ''
  };
}

/**
 * Determines whether a text node should be skipped during auto-detection.
 * @param {Text} node The text node to inspect.
 * @returns {boolean}
 */
function shouldSkipTextNode(node) {
  let parent = node.parentElement;
  if (!parent) {
    return true;
  }
  while (parent) {
    if (SKIPPED_TEXT_NODE_TAGS.has(parent.tagName.toUpperCase()) ||
        (parent.hasAttribute('contenteditable') &&
         parent.getAttribute('contenteditable').toLowerCase() !== 'false')) {
      return true;
    }
    parent = parent.parentElement;
  }
  return false;
}

/**
 * Gets configuration from script element dataset.
 * @returns {Object}
 */
function getConfig() {
  if (!config) {
    const script = getScriptElement();
    if (!script) {
      config = { ...DEFAULT_CONFIG };
      return config;
    }

    const { dataset } = script;
    config = {
      flag: getBooleanConfigValue(dataset, 'flag', DEFAULT_CONFIG.flag),
      monospace: getBooleanConfigValue(dataset, 'monospace', DEFAULT_CONFIG.monospace),
      phonetic: getBooleanConfigValue(dataset, 'phonetic', DEFAULT_CONFIG.phonetic),
      search: getBooleanConfigValue(dataset, 'search', DEFAULT_CONFIG.search),
      searchSelector: dataset.searchSelector ?? DEFAULT_CONFIG.searchSelector,
      cssPath: sanitizeCssPath(dataset.cssPath)
    };
  }
  return config;
}

/**
 * Custom element for rendering radio call signs with country flags and phonetic information.
 * @extends HTMLElement
 */
class Callsign extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: 'open' });
    this.observer = new MutationObserver(() => this.render());
  }

  connectedCallback() {
    this.render();
    this.observer.observe(this, {
      childList: true,
      characterData: true,
      subtree: true
    });
  }

  disconnectedCallback() {
    this.observer.disconnect();
  }

  render() {
    const configuration = getConfig();
    const parsedCallsign = parseCallsign(this.textContent);
    if (!parsedCallsign) {
      this.shadowRoot.replaceChildren(document.createElement('slot'));
      return;
    }

    const wrapper = this.createWrapper(parsedCallsign, configuration);
    const linkElement = this.createStylesheetElement(configuration.cssPath);
    this.shadowRoot.replaceChildren(linkElement, wrapper);
  }

  /**
   * Creates the styled call-sign wrapper.
   * @param {{raw: string, prefix: string, digit: string, suffix: string, portable: string}} parsedCallsign
   * @param {Object} configuration
   * @returns {HTMLSpanElement}
   */
  createWrapper(parsedCallsign, configuration) {
    const wrapper = document.createElement('span');
    wrapper.classList.add('cs-wrapper');
    if (configuration.monospace) {
      wrapper.classList.add('monospace');
    }

    if (configuration.phonetic) {
      const phonetic = this.getPhoneticLabel(parsedCallsign.raw);
      wrapper.setAttribute('role', 'img');
      wrapper.setAttribute('aria-label', phonetic);
      wrapper.setAttribute('title', phonetic);
    }

    if (configuration.flag) {
      const flagElement = this.createFlagElement(parsedCallsign.prefix + parsedCallsign.digit);
      if (flagElement) {
        wrapper.appendChild(flagElement);
      }
    }

    const parts = [
      ['prefix', parsedCallsign.prefix],
      ['digit', parsedCallsign.digit],
      ['suffix', parsedCallsign.suffix + parsedCallsign.portable]
    ];
    for (const [key, value] of parts) {
      const partElement = document.createElement('span');
      partElement.textContent = value;
      partElement.className = `cs-${key}`;
      if (configuration.phonetic) {
        partElement.setAttribute('aria-hidden', 'true');
      }
      wrapper.appendChild(partElement);
    }

    return wrapper;
  }

  /**
   * Creates the shadow-DOM stylesheet link.
   * @param {string} cssPath
   * @returns {HTMLLinkElement}
   */
  createStylesheetElement(cssPath) {
    const linkElement = document.createElement('link');
    linkElement.setAttribute('rel', 'stylesheet');
    linkElement.setAttribute('href', cssPath);
    return linkElement;
  }

  /**
   * Builds the accessible phonetic label, including portable separators.
   * @param {string} raw
   * @returns {string}
   */
  getPhoneticLabel(raw) {
    return raw
      .split('/')
      .map((part) => Callsign.getPhonetics(part))
      .join(' Slash ');
  }

  /**
   * Creates a flag element for the given prefix.
   * @param {string} prefix - The call sign prefix.
   * @returns {HTMLSpanElement|null}
   */
  createFlagElement(prefix) {
    const iso = Callsign.getCountry(prefix);
    if (iso) {
      const flagElement = document.createElement('span');
      flagElement.className = 'cs-flag';
      flagElement.title = iso;
      flagElement.setAttribute('aria-hidden', 'true');
      flagElement.textContent = Callsign.getFlag(iso);
      return flagElement;
    }
    return null;
  }

  /**
   * Converts an ISO country code to a Unicode Regional Indicator Symbol (emoji flag).
   * @param {!string} code The ISO 3166-1 alpha-2 code.
   * @returns {string}
   */
  static getFlag(code) {
    return String.fromCodePoint(...[...code].map((letter) => letter.charCodeAt() + 127397));
  }

  /**
   * @param {string} letters The string of letters to expand.
   * @returns {string}
   */
  static getPhonetics(letters) {
    return Array.from(letters.toUpperCase())
      .map((letter) => PHONETIC_TABLE.get(letter))
      .filter(Boolean)
      .join(' ');
  }

  /**
   * Validates if a prefix is registered in the PREFIX_TABLE.
   * @param {string} prefix - The call sign prefix to validate.
   * @returns {boolean}
   */
  static isValidPrefix(prefix) {
    return REVERSE_PREFIX_MAP.has(prefix);
  }

  /**
   * Resolves the most specific allocated prefix, including an area digit.
   * @param {string} prefix The prefix and optional area digit.
   * @returns {string|undefined}
   */
  static getCountry(prefix) {
    for (let length = prefix.length; length > 0; length--) {
      const iso = REVERSE_PREFIX_MAP.get(prefix.slice(0, length));
      if (iso) {
        return iso;
      }
    }
  }

  /**
   * Adds markup to untagged call signs within the configured search scope.
   * Uses TreeWalker to safely traverse text nodes without modifying innerHTML.
   */
  static searchCallsigns() {
    if (!document.body) {
      return;
    }
    let roots;
    try {
      roots = document.querySelectorAll(getConfig().searchSelector);
    } catch (error) {
      if (!(error instanceof DOMException) || error.name !== 'SyntaxError') {
        throw error;
      }
      console.error('Invalid callsign search selector:', getConfig().searchSelector);
      return;
    }

    for (const root of roots) {
      if (!document.body.contains(root)) {
        continue;
      }
      Callsign.searchWithin(root);
    }
  }

  /**
   * Searches an element and its descendants without modifying innerHTML.
   * @param {Element} root The element to search.
   */
  static searchWithin(root) {
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
      acceptNode(node) {
        // Adjacent text nodes can split a single token, so scan each run once
        // from its first node rather than evaluating the individual nodes.
        if (node.previousSibling?.nodeType === Node.TEXT_NODE ||
            shouldSkipTextNode(node)) {
          return NodeFilter.FILTER_REJECT;
        }
        return SEARCH_REGEX.test(node.wholeText)
          ? NodeFilter.FILTER_ACCEPT
          : NodeFilter.FILTER_REJECT;
      }
    });

    // Collect first: the tree can't be modified while walking
    const textNodes = [];
    let currentNode;
    while ((currentNode = walker.nextNode())) {
      textNodes.push(currentNode);
    }

    for (const node of textNodes) {
      const text = node.wholeText;
      const matches = Callsign.findCallsigns(text);
      if (matches.length > 0) {
        // The replacement fragment contains the entire adjacent text-node run.
        while (node.nextSibling?.nodeType === Node.TEXT_NODE) {
          node.nextSibling.remove();
        }
        node.parentNode.replaceChild(buildFragmentWithCallsigns(text, matches), node);
      }
    }
  }

  /**
   * Finds call signs with a known country prefix in a text.
   * @param {string} text The text to scan.
   * @returns {{callsign: string, index: number}[]}
   */
  static findCallsigns(text) {
    const matches = [];
    const regex = new RegExp(SEARCH_REGEX.source, 'gu');
    let match;
    while ((match = regex.exec(text)) !== null) {
      const callsign = match[1];
      const parsedCallsign = parseCallsign(callsign);
      if (parsedCallsign && Callsign.getCountry(parsedCallsign.prefix + parsedCallsign.digit)) {
        matches.push({ callsign, index: match.index });
      }
    }
    return matches;
  }
}

/**
 * Splits text around matched call signs, wrapping each in a call-sign element.
 * @param {string} text The original text.
 * @param {{callsign: string, index: number}[]} matches Ordered, non-overlapping matches.
 * @returns {DocumentFragment}
 */
function buildFragmentWithCallsigns(text, matches) {
  const fragment = document.createDocumentFragment();
  let lastIndex = 0;

  for (const { callsign, index } of matches) {
    if (index > lastIndex) {
      fragment.appendChild(document.createTextNode(text.substring(lastIndex, index)));
    }
    const callsignElement = document.createElement('call-sign');
    callsignElement.textContent = callsign;
    fragment.appendChild(callsignElement);
    lastIndex = index + callsign.length;
  }

  if (lastIndex < text.length) {
    fragment.appendChild(document.createTextNode(text.substring(lastIndex)));
  }
  return fragment;
}

/**
 * Initializes the library once the DOM is ready.
 */
function initialize() {
  if (!customElements.get('call-sign')) {
    customElements.define('call-sign', Callsign);
  }

  if (getConfig().search) {
    Callsign.searchCallsigns();
  }
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initialize);
} else {
  initialize();
}

if (typeof window !== 'undefined') {
  window.Callsign = Callsign;
}
