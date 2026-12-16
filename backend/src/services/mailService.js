const nodemailer = require('nodemailer');
const { env } = require('../config/env');
const { escapeHtml } = require('../utils/security');

let transporter = null;

function getTransporter() {
  if (!env.smtp.enabled || !env.smtp.host || !env.smtp.user || !env.smtp.pass) {
    return null;
  }
  if (!transporter) {
    transporter = nodemailer.createTransport({
      host: env.smtp.host,
      port: env.smtp.port,
      secure: env.smtp.secure,
      auth: {
        user: env.smtp.user,
        pass: env.smtp.pass,
      },
      connectionTimeout: 8000,
      greetingTimeout: 8000,
      socketTimeout: 10000,
    });
  }
  return transporter;
}

async function sendEnquiryNotification(enquiry) {
  const mailer = getTransporter();
  if (!mailer) {
    return { sent: false, reason: 'SMTP_NOT_CONFIGURED' };
  }

  const rows = [
    ['Reference', enquiry.referenceCode],
    ['Type', enquiry.enquiryType],
    ['Full Name', enquiry.fullName],
    ['Organisation', enquiry.organization || '—'],
    ['Email', enquiry.email],
    ['Phone', enquiry.phone],
    ['WhatsApp', enquiry.whatsapp || '—'],
    ['Country', enquiry.country || '—'],
    ['Interested Service', enquiry.interestedService || '—'],
    ['Training Program', enquiry.trainingProgram || '—'],
    ['Participants', enquiry.participantsCount ?? '—'],
    ['Preferred Format', enquiry.trainingFormat || '—'],
    ['Preferred Duration', enquiry.preferredDuration || '—'],
    ['Preferred Date', enquiry.preferredDate || '—'],
    ['Resume Attachment', enquiry.resume?.originalName || '—'],
    ['Source Page', enquiry.sourcePage || '—'],
    ['Message', enquiry.message || '—'],
  ];

  const htmlRows = rows
    .filter(([, value]) => value !== '—' && value !== '')
    .map(
      ([label, value]) =>
        `<tr><td style="padding:8px 12px;border:1px solid #e2e8f0;background:#f5f8fc;font-weight:600;color:#101f3d;width:180px;">${escapeHtml(label)}</td><td style="padding:8px 12px;border:1px solid #e2e8f0;color:#263449;white-space:pre-line;">${escapeHtml(value)}</td></tr>`,
    )
    .join('');

  const textBody = rows
    .filter(([, value]) => value !== '—' && value !== '')
    .map(([label, value]) => `${label}: ${value}`)
    .join('\n');

  const safeSubjectType = String(enquiry.enquiryType).replace(/[\r\n]/g, ' ');
  const safeSubjectRef = String(enquiry.referenceCode).replace(/[\r\n]/g, ' ');

  try {
    await mailer.sendMail({
      from: env.smtp.from,
      to: env.smtp.to,
      replyTo: enquiry.email,
      subject: `[Grexotix ${safeSubjectType}] New Enquiry ${safeSubjectRef}`,
      text: `New website enquiry received on grexotix.com\n\n${textBody}`,
      html: `
        <div style="font-family:'Segoe UI',Arial,sans-serif;max-width:640px;margin:0 auto;border:1px solid #dbe4f0;border-radius:8px;overflow:hidden;">
          <div style="background:#08172f;color:#ffffff;padding:18px 24px;border-bottom:3px solid #00c9e8;">
            <h2 style="margin:0;font-size:18px;">New ${escapeHtml(enquiry.enquiryType)} Enquiry</h2>
            <p style="margin:4px 0 0;color:#93e8f7;font-size:13px;">Reference: ${escapeHtml(enquiry.referenceCode)}</p>
          </div>
          <div style="padding:20px 24px;background:#ffffff;">
            <table style="width:100%;border-collapse:collapse;font-size:14px;">${htmlRows}</table>
          </div>
        </div>
      `,
    });
    return { sent: true };
  } catch (err) {
    console.error('[mailService] Failed to send enquiry notification:', err.code || err.message);
    return { sent: false, reason: 'SMTP_SEND_FAILED' };
  }
}

module.exports = { sendEnquiryNotification };
