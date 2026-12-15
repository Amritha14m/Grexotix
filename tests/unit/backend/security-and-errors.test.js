const {
  hashToken,
  generateSessionToken,
  hashIp,
  generateReferenceCode,
  escapeHtml,
  sanitizeCsvCell,
  safePayloadHash,
} = require('../../../backend/src/utils/security');
const { AppError, sendError } = require('../../../backend/src/utils/errors');

describe('security utilities', () => {
  it('hashToken produces deterministic SHA-256 hex digest', () => {
    const a = hashToken('my-secret-token');
    const b = hashToken('my-secret-token');
    const c = hashToken('different-token');
    expect(a).toMatch(/^[a-f0-9]{64}$/);
    expect(a).toBe(b);
    expect(a).not.toBe(c);
  });

  it('generateSessionToken produces unique URL-safe high-entropy tokens', () => {
    const t1 = generateSessionToken();
    const t2 = generateSessionToken();
    expect(t1.length).toBeGreaterThanOrEqual(60);
    expect(t1).toMatch(/^[A-Za-z0-9_-]+$/);
    expect(t1).not.toBe(t2);
  });

  it('hashIp returns null for empty input and HMAC hex for IP string', () => {
    expect(hashIp('')).toBeNull();
    expect(hashIp(null)).toBeNull();
    expect(hashIp(undefined)).toBeNull();
    const hashed = hashIp('127.0.0.1');
    expect(hashed).toMatch(/^[a-f0-9]{64}$/);
    expect(hashed).toBe(hashIp('127.0.0.1'));
    expect(hashed).not.toBe(hashIp('10.0.0.1'));
  });

  it('generateReferenceCode formats prefix, date, and random hex segment', () => {
    const code = generateReferenceCode('CNT');
    expect(code).toMatch(/^CNT-\d{6}-[A-F0-9]{6}$/);
    const defaultCode = generateReferenceCode();
    expect(defaultCode).toMatch(/^GX-\d{6}-[A-F0-9]{6}$/);
  });

  it('escapeHtml escapes all HTML special characters safely', () => {
    expect(escapeHtml(`<script>alert("x" & 'y')</script>`)).toBe(
      '&lt;script&gt;alert(&quot;x&quot; &amp; &#39;y&#39;)&lt;/script&gt;',
    );
    expect(escapeHtml(null)).toBe('');
    expect(escapeHtml(undefined)).toBe('');
  });

  it('sanitizeCsvCell neutralizes spreadsheet formula injection and newlines', () => {
    expect(sanitizeCsvCell(null)).toBe('""');
    expect(sanitizeCsvCell(undefined)).toBe('""');
    expect(sanitizeCsvCell('=CMD("calc")')).toBe('"\'=CMD(""calc"")"');
    expect(sanitizeCsvCell('+1+1')).toBe('"\'+1+1"');
    expect(sanitizeCsvCell('-2+3')).toBe('"\'-2+3"');
    expect(sanitizeCsvCell('@SUM(A1)')).toBe('"\'@SUM(A1)"');
    expect(sanitizeCsvCell('\t=1+1')).toBe('"\'\t=1+1"');
    expect(sanitizeCsvCell('line1\r\nline2')).toBe('"line1 line2"');
    expect(sanitizeCsvCell('Normal "quoted" text')).toBe('"Normal ""quoted"" text"');
  });

  it('safePayloadHash hashes JSON payloads deterministically', () => {
    const h1 = safePayloadHash({ a: 1, b: 'two' });
    const h2 = safePayloadHash({ a: 1, b: 'two' });
    const h3 = safePayloadHash({ a: 2, b: 'two' });
    expect(h1).toBe(h2);
    expect(h1).not.toBe(h3);
    expect(h1).toMatch(/^[a-f0-9]{64}$/);
  });
});

describe('error utilities', () => {
  it('AppError stores statusCode, code, message, and details', () => {
    const err = new AppError(409, 'CONFLICT', 'Already exists', { field: 'email' });
    expect(err).toBeInstanceOf(Error);
    expect(err.name).toBe('AppError');
    expect(err.statusCode).toBe(409);
    expect(err.code).toBe('CONFLICT');
    expect(err.message).toBe('Already exists');
    expect(err.details).toEqual({ field: 'email' });
  });

  it('sendError omits details when undefined and includes it when provided', () => {
    const createRes = () => {
      const res = { statusCode: null, body: null };
      res.status = (code) => {
        res.statusCode = code;
        return res;
      };
      res.json = (payload) => {
        res.body = payload;
        return res;
      };
      return res;
    };

    const r1 = createRes();
    sendError(r1, 404, 'NOT_FOUND', 'Missing');
    expect(r1.statusCode).toBe(404);
    expect(r1.body).toEqual({ error: { code: 'NOT_FOUND', message: 'Missing' } });

    const r2 = createRes();
    sendError(r2, 422, 'VALIDATION_ERROR', 'Invalid', { email: ['Bad email'] });
    expect(r2.statusCode).toBe(422);
    expect(r2.body).toEqual({
      error: { code: 'VALIDATION_ERROR', message: 'Invalid', details: { email: ['Bad email'] } },
    });
  });
});
