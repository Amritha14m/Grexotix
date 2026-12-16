const fs = require('node:fs');
const { listEnquiriesQuerySchema, updateEnquirySchema } = require('../utils/validators');
const { AppError } = require('../utils/errors');
const { hashIp } = require('../utils/security');
const { resolveSafeResumePath, sanitizeOriginalFilename } = require('../middleware/uploadResume');
const {
  getDashboardStats,
  listEnquiries,
  getEnquiryById,
  getResumeDownloadInfo,
  updateEnquiry,
  deleteEnquiry,
  exportEnquiriesCsv,
  listSubscribers,
} = require('../services/enquiryService');

function parsePositiveId(raw) {
  const id = Number.parseInt(raw, 10);
  if (!Number.isSafeInteger(id) || id <= 0) {
    throw new AppError(400, 'INVALID_ID', 'Enquiry ID must be a positive integer.');
  }
  return id;
}

async function dashboard(_req, res, next) {
  try {
    const stats = await getDashboardStats();
    return res.json({ data: stats });
  } catch (err) {
    return next(err);
  }
}

async function getEnquiries(req, res, next) {
  try {
    const filters = listEnquiriesQuerySchema.parse(req.query);
    const result = await listEnquiries(filters);
    return res.json(result);
  } catch (err) {
    return next(err);
  }
}

async function getSingleEnquiry(req, res, next) {
  try {
    const id = parsePositiveId(req.params.id);
    const enquiry = await getEnquiryById(id);
    return res.json({ data: enquiry });
  } catch (err) {
    return next(err);
  }
}

async function patchEnquiry(req, res, next) {
  try {
    const id = parsePositiveId(req.params.id);
    const updates = updateEnquirySchema.parse(req.body);
    const updated = await updateEnquiry(id, updates, req.adminUser.id, hashIp(req.ip));
    return res.json({ data: updated, message: 'Enquiry updated.' });
  } catch (err) {
    return next(err);
  }
}

async function removeEnquiry(req, res, next) {
  try {
    const id = parsePositiveId(req.params.id);
    await deleteEnquiry(id, req.adminUser.id, hashIp(req.ip));
    return res.json({ data: { deleted: true } });
  } catch (err) {
    return next(err);
  }
}

async function exportCsv(req, res, next) {
  try {
    const filters = listEnquiriesQuerySchema.parse(req.query);
    const csv = await exportEnquiriesCsv(filters);
    const dateStamp = new Date().toISOString().slice(0, 10);
    res.setHeader('Content-Type', 'text/csv; charset=utf-8');
    res.setHeader('Content-Disposition', `attachment; filename="grexotix-enquiries-${dateStamp}.csv"`);
    res.setHeader('Cache-Control', 'no-store');
    return res.send(csv);
  } catch (err) {
    return next(err);
  }
}

async function getSubscribers(_req, res, next) {
  try {
    const data = await listSubscribers();
    return res.json({ data });
  } catch (err) {
    return next(err);
  }
}

async function downloadResume(req, res, next) {
  try {
    const id = parsePositiveId(req.params.id);
    const info = await getResumeDownloadInfo(id);
    const fullPath = resolveSafeResumePath(info.storageKey);
    if (!fullPath || !fs.existsSync(fullPath)) {
      throw new AppError(404, 'RESUME_NOT_FOUND', 'Resume file is unavailable on the server.');
    }
    const safeName = sanitizeOriginalFilename(info.originalName).replace(/"/g, '');
    res.setHeader('Content-Type', info.mimeType);
    res.setHeader('Content-Disposition', `attachment; filename="${safeName}"`);
    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.setHeader('Cache-Control', 'no-store');
    return res.sendFile(fullPath);
  } catch (err) {
    return next(err);
  }
}

module.exports = {
  dashboard,
  getEnquiries,
  getSingleEnquiry,
  downloadResume,
  patchEnquiry,
  removeEnquiry,
  exportCsv,
  getSubscribers,
};
