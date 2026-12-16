const fs = require('node:fs');
const {
  sanitizeOriginalFilename,
  getValidatedMeta,
  resolveSafeResumePath,
  saveResumeFile,
  deleteResumeFile,
} = require('../../../backend/src/middleware/uploadResume');

describe('uploadResume middleware utilities', () => {
  it('sanitizes filenames and strips directory components', () => {
    expect(sanitizeOriginalFilename('../../etc/passwd')).toBe('passwd');
    expect(sanitizeOriginalFilename('My Resume <2026>!.pdf')).toBe('My Resume _2026_.pdf');
  });

  it('validates real PDF, DOC, and DOCX magic bytes and rejects spoofed or invalid files', () => {
    const pdfBuf = Buffer.from('%PDF-1.7 test content');
    expect(getValidatedMeta({ originalname: 'cv.pdf', mimetype: 'application/pdf', buffer: pdfBuf }).mimeType).toBe(
      'application/pdf',
    );

    const docBuf = Buffer.from([0xd0, 0xcf, 0x11, 0xe0, 0xa1, 0xb1, 0x1a, 0xe1, 0x00, 0x00]);
    expect(getValidatedMeta({ originalname: 'cv.doc', mimetype: 'application/msword', buffer: docBuf }).mimeType).toBe(
      'application/msword',
    );

    const docxBuf = Buffer.from([0x50, 0x4b, 0x03, 0x04, 0x14, 0x00]);
    expect(
      getValidatedMeta({
        originalname: 'cv.docx',
        mimetype: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
        buffer: docxBuf,
      }).ext,
    ).toBe('.docx');

    // Spoofed PDF
    expect(() =>
      getValidatedMeta({ originalname: 'fake.pdf', mimetype: 'application/pdf', buffer: Buffer.from('not a pdf') }),
    ).toThrow(/signature|valid/i);

    // Unsupported extension
    expect(() =>
      getValidatedMeta({ originalname: 'script.exe', mimetype: 'application/octet-stream', buffer: Buffer.from('MZ') }),
    ).toThrow(/PDF, DOC, or DOCX/i);

    // Empty file
    expect(() =>
      getValidatedMeta({ originalname: 'empty.pdf', mimetype: 'application/pdf', buffer: Buffer.alloc(0) }),
    ).toThrow(/empty/i);
  });

  it('prevents path traversal in resolveSafeResumePath', () => {
    expect(resolveSafeResumePath('../../package.json')).toBeNull();
    expect(resolveSafeResumePath('not-a-uuid.pdf')).toBeNull();
    const valid = resolveSafeResumePath('123e4567-e89b-12d3-a456-426614174000.pdf');
    expect(valid).toContain('123e4567-e89b-12d3-a456-426614174000.pdf');
  });

  it('saves and deletes a validated resume file cleanly on disk', async () => {
    const saved = await saveResumeFile({
      originalname: 'test-cv.pdf',
      mimetype: 'application/pdf',
      buffer: Buffer.from('%PDF-1.4 sample resume'),
    });
    expect(saved.storageKey).toMatch(/^[a-f0-9-]{36}\.pdf$/);
    const fullPath = resolveSafeResumePath(saved.storageKey);
    expect(fs.existsSync(fullPath)).toBe(true);

    await deleteResumeFile(saved.storageKey);
    expect(fs.existsSync(fullPath)).toBe(false);
  });
});
