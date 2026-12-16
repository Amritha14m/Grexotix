const express = require('express');
const { pingDatabase } = require('../database/pool');
const { enquirySubmitLimiter, authLoginLimiter } = require('../middleware/rateLimiters');
const { requireAuth } = require('../middleware/requireAuth');
const { parseCareerUpload } = require('../middleware/uploadResume');
const enquiryController = require('../controllers/enquiryController');
const authController = require('../controllers/authController');
const adminController = require('../controllers/adminController');

const router = express.Router();

// Health check
router.get('/health', async (_req, res) => {
  const db = await pingDatabase();
  const status = db.ok ? 200 : 503;
  return res.status(status).json({
    status: db.ok ? 'ok' : 'degraded',
    service: 'grexotix-api',
    database: db.ok ? 'connected' : 'unavailable',
    timestamp: new Date().toISOString(),
  });
});

// Public enquiry submission routes
router.post('/enquiries/contact', enquirySubmitLimiter, enquiryController.submitContact);
router.post('/enquiries/training', enquirySubmitLimiter, enquiryController.submitTraining);
router.post('/enquiries/event-registration', enquirySubmitLimiter, enquiryController.submitEventRegistration);
router.post('/enquiries/career', enquirySubmitLimiter, parseCareerUpload, enquiryController.submitCareer);
router.post('/enquiries/internship', enquirySubmitLimiter, enquiryController.submitInternship);
router.post('/enquiries/newsletter', enquirySubmitLimiter, enquiryController.submitNewsletter);

// Admin authentication routes
router.post('/auth/login', authLoginLimiter, authController.login);
router.post('/auth/logout', authController.logout);
router.get('/auth/me', authController.me);

// Protected admin management routes
router.use('/admin', requireAuth);
router.get('/admin/dashboard', adminController.dashboard);
router.get('/admin/enquiries', adminController.getEnquiries);
router.get('/admin/enquiries-export', adminController.exportCsv);
router.get('/admin/enquiries/:id', adminController.getSingleEnquiry);
router.get('/admin/enquiries/:id/resume', adminController.downloadResume);
router.patch('/admin/enquiries/:id', adminController.patchEnquiry);
router.delete('/admin/enquiries/:id', adminController.removeEnquiry);
router.get('/admin/subscribers', adminController.getSubscribers);

module.exports = router;
