const crypto = require('node:crypto');
const fs = require('node:fs');
const path = require('node:path');
const multer = require('multer');
const { AppError } = require('../utils/errors');

const MAX_RESUME_BYTES = 5 * 1024 * 1024; // 5 MB
const UPLOAD_DIR = path.resolve(__dirname, '../../uploads/resumes');
const STORAGE_KEY_RE = /^[a-f0-9-]{36}\.(pdf|doc|docx)$/i;

const ALLOWED_TYPES = {
  '.pdf': {
    mimes: ['application/pdf'],
    checkMagic: (buf) => buf.length >= 5 && buf.subarray(0, 5).toString('ascii') === '%PDF-',
  },
  '.doc': {
    mimes: ['application/msword', 'application/octet-stream'],
    checkMagic: (buf) =>
      buf.length >= 8 &&
      buf[0] === 0xd0 &&
      buf[1] === 0xcf &&
      buf[2] === 0x11 &&
      buf[3] === 0xe0 &&
      buf[4] === 0xa1 &&
      buf[5] === 0xb1 &&
      buf[6] === 0x1a &&
      buf[7] === 0xe1,
  },
  '.docx': {
    mimes: [
      'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
      'application/zip',
      'application/octet-stream',
    ],
    checkMagic: (buf) =>
      buf.length >= 4 &&
      buf[0] === 0x50 &&
      buf[1] === 0x4b &&
      (buf[2] === 0x03 || buf[2] === 0x05) &&
      (buf[3] === 0x04 || buf[3] === 0x06),
  },
};

function sanitizeOriginalFilename(rawName) {
  const base = path.basename(String(rawName || 'resume.pdf'));
  return base.replace(/[^\w.\-() ]+/g, '_').replace(/\s+/g, ' ').trim().slice(0, 180) || 'resume';
}

function getValidatedMeta(file) {
  const originalName = sanitizeOriginalFilename(file.originalname);
  const ext = path.extname(originalName).toLowerCase();
  const rule = ALLOWED_TYPES[ext];
  if (!rule) {
    throw new AppError(422, 'INVALID_FILE_TYPE', 'Resume must be a PDF, DOC, or DOCX file.');
  }
  const mime = String(file.mimetype || '').toLowerCase();
  if (!rule.mimes.includes(mime)) {
    throw new AppError(422, 'INVALID_FILE_TYPE', 'Unsupported resume file type. Please upload PDF, DOC, or DOCX.');
  }
  if (!file.buffer || file.buffer.length === 0) {
    throw new AppError(422, 'EMPTY_FILE', 'Uploaded resume file appears to be empty.');
  }
  if (file.buffer.length > MAX_RESUME_BYTES) {
    throw new AppError(413, 'FILE_TOO_LARGE', 'Resume file size must be 5 MB or smaller.');
  }
  if (!rule.checkMagic(file.buffer)) {
    throw new AppError(422, 'INVALID_FILE_SIGNATURE', 'The uploaded file content does not match a valid PDF, DOC, or DOCX document.');
  }
  const canonicalMime =
    ext === '.pdf'
      ? 'application/pdf'
      : ext === '.doc'
        ? 'application/msword'
        : 'application/vnd.openxmlformats-officedocument.wordprocessingml.document';
  return { originalName, ext, mimeType: canonicalMime, sizeBytes: file.buffer.length };
}

const memoryUpload = multer({
  storage: multer.memoryStorage(),
  limits: {
    fileSize: MAX_RESUME_BYTES,
    files: 1,
    fields: 20,
    fieldSize: 32 * 1024,
  },
  fileFilter: (_req, file, cb) => {
    const ext = path.extname(String(file.originalname || '')).toLowerCase();
    if (!ALLOWED_TYPES[ext]) {
      return cb(new AppError(422, 'INVALID_FILE_TYPE', 'Resume must be a PDF, DOC, or DOCX file.'));
    }
    return cb(null, true);
  },
});

function parseCareerUpload(req, res, next) {
  if (!req.is('multipart/form-data')) {
    return next();
  }
  return memoryUpload.single('resume')(req, res, (err) => {
    if (!err) return next();
    if (err instanceof multer.MulterError) {
      if (err.code === 'LIMIT_FILE_SIZE') {
        return next(new AppError(413, 'FILE_TOO_LARGE', 'Resume file size must be 5 MB or smaller.'));
      }
      return next(new AppError(400, 'UPLOAD_ERROR', 'Could not process the uploaded file. Please try again.'));
    }
    return next(err);
  });
}

function resolveSafeResumePath(storageKey) {
  if (!storageKey || !STORAGE_KEY_RE.test(String(storageKey))) {
    return null;
  }
  const candidate = path.resolve(UPLOAD_DIR, String(storageKey));
  if (!candidate.startsWith(`${UPLOAD_DIR}${path.sep}`)) {
    return null;
  }
  return candidate;
}

async function saveResumeFile(file) {
  if (!file) return null;
  const meta = getValidatedMeta(file);
  const storageKey = `${crypto.randomUUID()}${meta.ext}`;
  const fullPath = resolveSafeResumePath(storageKey);
  if (!fullPath) {
    throw new AppError(500, 'UPLOAD_ERROR', 'Could not store the uploaded file.');
  }
  await fs.promises.mkdir(UPLOAD_DIR, { recursive: true });
  await fs.promises.writeFile(fullPath, file.buffer, { mode: 0o600 });
  return {
    originalName: meta.originalName,
    storageKey,
    mimeType: meta.mimeType,
    sizeBytes: meta.sizeBytes,
  };
}

async function deleteResumeFile(storageKey) {
  const fullPath = resolveSafeResumePath(storageKey);
  if (!fullPath) return;
  try {
    await fs.promises.unlink(fullPath);
  } catch (err) {
    if (err.code !== 'ENOENT') {
      console.error('[uploadResume] Failed to clean up file:', err.code);
    }
  }
}

module.exports = {
  MAX_RESUME_BYTES,
  UPLOAD_DIR,
  parseCareerUpload,
  saveResumeFile,
  deleteResumeFile,
  resolveSafeResumePath,
  sanitizeOriginalFilename,
  getValidatedMeta,
};
