const path = require('node:path');
const { createRequire } = require('node:module');
const backendRequire = createRequire(path.resolve(__dirname, '../../../backend/package.json'));
const mysql = backendRequire('mysql2/promise');
const { ZodError, z } = backendRequire('zod');
const { AppError } = require('../../../backend/src/utils/errors');
const poolModule = require('../../../backend/src/database/pool');
const { requireAuth } = require('../../../backend/src/middleware/requireAuth');
const { notFoundHandler, errorHandler } = require('../../../backend/src/middleware/errorHandler');
const { env } = require('../../../backend/src/config/env');

function makeRes() {
  const res = { statusCode: 200, body: null };
  res.status = vi.fn((code) => {
    res.statusCode = code;
    return res;
  });
  res.json = vi.fn((payload) => {
    res.body = payload;
    return res;
  });
  return res;
}

describe('errorHandler and notFoundHandler', () => {
  let consoleSpy;

  beforeEach(() => {
    consoleSpy = vi.spyOn(console, 'error').mockImplementation(() => {});
  });

  afterEach(() => {
    consoleSpy.mockRestore();
  });

  it('notFoundHandler returns 404 ROUTE_NOT_FOUND', () => {
    const res = makeRes();
    notFoundHandler({}, res);
    expect(res.statusCode).toBe(404);
    expect(res.body.error.code).toBe('ROUTE_NOT_FOUND');
  });

  it('handles AppError with exact status, code, message, and details', () => {
    const res = makeRes();
    errorHandler(new AppError(409, 'IDEMPOTENCY_CONFLICT', 'Conflict', { key: 'abc' }), {}, res, vi.fn());
    expect(res.statusCode).toBe(409);
    expect(res.body).toEqual({
      error: { code: 'IDEMPOTENCY_CONFLICT', message: 'Conflict', details: { key: 'abc' } },
    });
  });

  it('handles ZodError with 422 and fieldErrors', () => {
    const res = makeRes();
    let zodErr;
    try {
      z.object({ email: z.string().email() }).parse({ email: 'bad' });
    } catch (err) {
      zodErr = err;
    }
    expect(zodErr).toBeInstanceOf(ZodError);
    errorHandler(zodErr, {}, res, vi.fn());
    expect(res.statusCode).toBe(422);
    expect(res.body.error.code).toBe('VALIDATION_ERROR');
    expect(res.body.error.details.email).toBeDefined();
  });

  it('handles malformed JSON entity.parse.failed with 400', () => {
    const res = makeRes();
    errorHandler({ type: 'entity.parse.failed', message: 'Unexpected token' }, {}, res, vi.fn());
    expect(res.statusCode).toBe(400);
    expect(res.body.error.code).toBe('INVALID_JSON');
  });

  it('handles CORS_ORIGIN_DENIED with 403', () => {
    const res = makeRes();
    errorHandler(new Error('CORS_ORIGIN_DENIED'), {}, res, vi.fn());
    expect(res.statusCode).toBe(403);
    expect(res.body.error.code).toBe('CORS_DENIED');
  });

  it('handles database connection failures with 503 without leaking secrets', () => {
    const res = makeRes();
    errorHandler({ code: 'ECONNREFUSED', message: 'connect ECONNREFUSED 127.0.0.1:3306' }, {}, res, vi.fn());
    expect(res.statusCode).toBe(503);
    expect(res.body.error.code).toBe('SERVICE_UNAVAILABLE');
    expect(JSON.stringify(res.body)).not.toContain('3306');
  });

  it('handles unexpected errors with 500 generic message', () => {
    const res = makeRes();
    errorHandler(new Error('super secret stack'), {}, res, vi.fn());
    expect(res.statusCode).toBe(500);
    expect(res.body.error.code).toBe('INTERNAL_ERROR');
    expect(res.body.error.message).not.toContain('secret');
  });
});

describe('requireAuth middleware', () => {
  let fakePool;

  beforeEach(async () => {
    await poolModule.closePool();
    fakePool = {
      execute: vi.fn(),
      query: vi.fn(),
      end: vi.fn().mockResolvedValue(undefined),
    };
    vi.spyOn(mysql, 'createPool').mockReturnValue(fakePool);
  });

  afterEach(async () => {
    await poolModule.closePool();
    vi.restoreAllMocks();
  });

  it('returns 401 when session cookie is missing', async () => {
    const req = { cookies: {} };
    const res = makeRes();
    const next = vi.fn();

    await requireAuth(req, res, next);
    expect(res.statusCode).toBe(401);
    expect(res.body.error.code).toBe('UNAUTHORIZED');
    expect(next).not.toHaveBeenCalled();
  });

  it('returns 401 when session token is not found in database', async () => {
    fakePool.execute.mockResolvedValueOnce([[]]);
    const req = { cookies: { [env.session.cookieName]: 'valid-length-unknown-session-token-123456' } };
    const res = makeRes();
    const next = vi.fn();

    await requireAuth(req, res, next);
    expect(res.statusCode).toBe(401);
    expect(next).not.toHaveBeenCalled();
  });

  it('attaches req.adminUser and calls next() when session is active', async () => {
    fakePool.execute.mockResolvedValueOnce([
      [
        {
          id: 7,
          full_name: 'Admin User',
          email: 'admin@grexotix.com',
          role: 'SUPER_ADMIN',
          is_active: 1,
          last_login_at: null,
          session_id: 99,
        },
      ],
    ]);
    const req = { cookies: { [env.session.cookieName]: 'active-session-token-value-1234567890' } };
    const res = makeRes();
    const next = vi.fn();

    await requireAuth(req, res, next);
    expect(next).toHaveBeenCalledTimes(1);
    expect(next).toHaveBeenCalledWith();
    expect(req.adminUser).toEqual({
      id: 7,
      fullName: 'Admin User',
      email: 'admin@grexotix.com',
      role: 'SUPER_ADMIN',
      lastLoginAt: null,
    });
    expect(req.sessionId).toBe(99);
  });

  it('forwards database errors to next(err)', async () => {
    const dbErr = Object.assign(new Error('DB down'), { code: 'ECONNREFUSED' });
    fakePool.execute.mockRejectedValueOnce(dbErr);
    const req = { cookies: { [env.session.cookieName]: 'active-session-token-value-1234567890' } };
    const res = makeRes();
    const next = vi.fn();

    await requireAuth(req, res, next);
    expect(next).toHaveBeenCalledWith(dbErr);
  });
});
