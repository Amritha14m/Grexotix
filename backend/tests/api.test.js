const { test, describe } = require('node:test');
const assert = require('node:assert/strict');
const http = require('node:http');
const { createApp } = require('../src/app');
const { sanitizeCsvCell, escapeHtml, generateReferenceCode, hashToken } = require('../src/utils/security');
const {
  contactEnquirySchema,
  trainingEnquirySchema,
  quoteRequestSchema,
  eventRegistrationSchema,
  newsletterSchema,
} = require('../src/utils/validators');

describe('Security helpers', () => {
  test('neutralizes spreadsheet formula injection in CSV export', () => {
    assert.equal(sanitizeCsvCell('=CMD|"/C calc"!A0'), '"\'=CMD|""/C calc""!A0"');
    assert.equal(sanitizeCsvCell('+1+1'), '"\'+1+1"');
    assert.equal(sanitizeCsvCell('-2+3'), '"\'-2+3"');
    assert.equal(sanitizeCsvCell('@SUM(A1)'), '"\'@SUM(A1)"');
    assert.equal(sanitizeCsvCell('Normal Name'), '"Normal Name"');
  });

  test('escapes HTML entities in email notifications', () => {
    assert.equal(escapeHtml('<script>alert("x")</script>'), '&lt;script&gt;alert(&quot;x&quot;)&lt;/script&gt;');
  });

  test('generates unique prefixed reference codes and deterministic token hashes', () => {
    const a = generateReferenceCode('TRN');
    const b = generateReferenceCode('TRN');
    assert.match(a, /^TRN-\d{6}-[A-F0-9]{6}$/);
    assert.notEqual(a, b);
    assert.equal(hashToken('sample').length, 64);
  });
});

describe('Zod validation schemas', () => {
  test('accepts valid contact enquiry and lowercases email', () => {
    const parsed = contactEnquirySchema.parse({
      fullName: 'Arjun Kumar',
      organization: 'ABC College',
      email: 'ARJUN@EXAMPLE.COM',
      phone: '+91 98765 43210',
      country: 'India',
      enquiryType: 'Campus to Corporate',
      message: 'We want to arrange a placement readiness program for 120 students.',
    });
    assert.equal(parsed.email, 'arjun@example.com');
  });

  test('rejects invalid phone and short message on training enquiry', () => {
    const res = trainingEnquirySchema.safeParse({
      institutionName: 'Nilgiris Arts College',
      contactPerson: 'Priya S',
      email: 'priya@college.edu',
      phone: 'abc',
      trainingRequirement: 'Placement Training',
      trainingFormat: 'Hybrid',
    });
    assert.equal(res.success, false);
    assert.ok(res.error.flatten().fieldErrors.phone);
  });

  test('requires Terms agreement on event registration', () => {
    const res = eventRegistrationSchema.safeParse({
      fullName: 'Karthik M',
      email: 'k@example.com',
      phone: '9876543210',
      whatsapp: '9876543210',
      institutionName: 'Demo Inst',
      designation: 'HOD',
      trainingCategories: ['Technical'],
      preferredMode: 'Offline',
      participantsCount: 60,
      preferredDuration: '2-Days Workshop',
      referralSource: 'Social Media',
      agreeTerms: false,
    });
    assert.equal(res.success, false);
    assert.ok(res.error.flatten().fieldErrors.agreeTerms);
  });

  test('validates quote and newsletter payloads', () => {
    assert.equal(
      quoteRequestSchema.safeParse({
        fullName: 'Divya R',
        email: 'divya@biz.in',
        phone: '+919876543210',
        interestedService: 'Web Development',
        message: 'Looking for a responsive corporate website redesign.',
      }).success,
      true,
    );
    assert.equal(newsletterSchema.safeParse({ email: 'not-an-email' }).success, false);
  });
});

describe('Express API security and boundary contracts', () => {
  async function withServer(fn) {
    const app = createApp();
    const server = http.createServer(app);
    await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
    const { port } = server.address();
    try {
      await fn(`http://127.0.0.1:${port}`);
    } finally {
      await new Promise((resolve) => server.close(resolve));
    }
  }

  test('sets Helmet security headers and protects /api/admin/* with 401', async () => {
    await withServer(async (base) => {
      const res = await fetch(`${base}/api/admin/dashboard`);
      assert.equal(res.status, 401);
      assert.equal(res.headers.get('x-content-type-options'), 'nosniff');
      assert.equal(res.headers.get('x-powered-by'), null);
      const body = await res.json();
      assert.equal(body.error.code, 'UNAUTHORIZED');
    });
  });

  test('returns 422 structured error on invalid contact payload', async () => {
    await withServer(async (base) => {
      const res = await fetch(`${base}/api/enquiries/contact`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ fullName: 'X', email: 'bad', phone: '1', message: 'short' }),
      });
      assert.equal(res.status, 422);
      const body = await res.json();
      assert.equal(body.error.code, 'VALIDATION_ERROR');
      assert.ok(body.error.details.email);
    });
  });

  test('rejects spam honeypot submissions without saving', async () => {
    await withServer(async (base) => {
      const res = await fetch(`${base}/api/enquiries/contact`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          fullName: 'Bot User',
          email: 'bot@example.com',
          phone: '9876543210',
          message: 'Automated spam submission message for testing.',
          website: 'http://spam.invalid',
        }),
      });
      assert.equal(res.status, 400);
      const body = await res.json();
      assert.equal(body.error.code, 'INVALID_SUBMISSION');
    });
  });

  test('returns 404 standardized error for unknown API endpoint', async () => {
    await withServer(async (base) => {
      const res = await fetch(`${base}/api/does-not-exist`);
      assert.equal(res.status, 404);
      const body = await res.json();
      assert.equal(body.error.code, 'ROUTE_NOT_FOUND');
    });
  });
});
