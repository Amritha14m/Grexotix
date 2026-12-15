const { z } = require('zod');

const phoneRegex = /^[+]?[\d\s\-().]{7,25}$/;

const optionalTrimmed = (max) =>
  z
    .string()
    .trim()
    .max(max)
    .optional()
    .transform((v) => (v && v.length > 0 ? v : undefined));

const honeypotField = z.string().max(200).optional().default('');
const formStartedAtField = z.number().finite().optional();
const sourcePageField = z.string().trim().max(200).optional();

const contactEnquirySchema = z.object({
  fullName: z.string().trim().min(2, 'Please enter your full name').max(150),
  organization: optionalTrimmed(200),
  email: z.string().trim().email('Please enter a valid email address').max(180).toLowerCase(),
  phone: z.string().trim().regex(phoneRegex, 'Please enter a valid phone number'),
  country: z.string().trim().min(2).max(100).default('India'),
  enquiryType: z
    .enum(['General Enquiry', 'Technology Services', 'Education & Training', 'Campus to Corporate', 'Consulting', 'Innovation Lab', 'Partnership', 'Other'])
    .default('General Enquiry'),
  interestedService: optionalTrimmed(180),
  message: z.string().trim().min(10, 'Please share a brief message (at least 10 characters)').max(3000),
  sourcePage: sourcePageField,
  website: honeypotField,
  formStartedAt: formStartedAtField,
});

const quoteRequestSchema = z.object({
  fullName: z.string().trim().min(2, 'Please enter your full name').max(150),
  organization: optionalTrimmed(200),
  email: z.string().trim().email('Please enter a valid email address').max(180).toLowerCase(),
  phone: z.string().trim().regex(phoneRegex, 'Please enter a valid phone number'),
  country: z.string().trim().min(2).max(100).default('India'),
  interestedService: z.string().trim().min(2, 'Please select a service').max(180),
  budgetRange: optionalTrimmed(100),
  timeline: optionalTrimmed(100),
  message: z.string().trim().min(10, 'Please describe your project requirements').max(3000),
  sourcePage: sourcePageField,
  website: honeypotField,
  formStartedAt: formStartedAtField,
});

const trainingEnquirySchema = z.object({
  institutionName: z.string().trim().min(2, 'Please enter your institution or organisation name').max(200),
  contactPerson: z.string().trim().min(2, 'Please enter the contact person name').max(150),
  email: z.string().trim().email('Please enter a valid email address').max(180).toLowerCase(),
  phone: z.string().trim().regex(phoneRegex, 'Please enter a valid phone number'),
  trainingRequirement: z.string().trim().min(2, 'Please specify the training requirement').max(220),
  participantsCount: z
    .union([z.number().int().min(1).max(100000), z.string().trim().length(0), z.null(), z.undefined()])
    .transform((v) => (typeof v === 'number' ? v : undefined)),
  trainingFormat: z.enum(['Online', 'Offline', 'Hybrid']).default('Offline'),
  additionalRequirements: z.string().trim().max(3000).optional().default(''),
  sourcePage: sourcePageField,
  website: honeypotField,
  formStartedAt: formStartedAtField,
});

const eventRegistrationSchema = z.object({
  fullName: z.string().trim().min(2, 'Please enter your full name').max(150),
  email: z.string().trim().email('Please enter a valid email address').max(180).toLowerCase(),
  phone: z.string().trim().regex(phoneRegex, 'Please enter a valid mobile number'),
  whatsapp: z.string().trim().regex(phoneRegex, 'Please enter a valid WhatsApp number'),
  institutionName: z.string().trim().min(2, 'Please enter institution or company name').max(200),
  designation: z.string().trim().min(2, 'Please enter department, role, or designation').max(160),
  yearOfStudy: optionalTrimmed(60),
  trainingCategories: z.array(z.string().trim().min(2).max(100)).min(1, 'Select at least one training category').max(10),
  preferredMode: z.enum(['Offline', 'Online', 'Hybrid']),
  preferredDate: optionalTrimmed(80),
  participantsCount: z.number().int().min(1, 'Expected participants must be at least 1').max(100000),
  preferredDuration: z.string().trim().min(2).max(100),
  venueAvailable: z.enum(['Yes', 'No', 'Not Sure']).default('Not Sure'),
  referralSource: z.string().trim().min(2).max(80),
  agreeTerms: z.literal(true, { message: 'Please agree to the Terms & Conditions' }),
  agreeUpdates: z.boolean().optional().default(false),
  additionalNotes: z.string().trim().max(3000).optional().default(''),
  sourcePage: sourcePageField,
  website: honeypotField,
  formStartedAt: formStartedAtField,
});

const careerApplicationSchema = z.object({
  fullName: z.string().trim().min(2, 'Please enter your full name').max(150),
  email: z.string().trim().email('Please enter a valid email address').max(180).toLowerCase(),
  phone: z.string().trim().regex(phoneRegex, 'Please enter a valid phone number'),
  position: z.string().trim().min(2, 'Please enter the position').max(160),
  experienceLevel: z.enum(['Fresher', 'Experienced']),
  yearsOfExperience: optionalTrimmed(40),
  portfolioUrl: z
    .string()
    .trim()
    .max(300)
    .optional()
    .refine((v) => !v || /^https?:\/\//i.test(v), 'Portfolio or resume link must start with http:// or https://'),
  message: z.string().trim().min(10, 'Please include a short note about your skills and experience').max(3000),
  sourcePage: sourcePageField,
  website: honeypotField,
  formStartedAt: formStartedAtField,
});

const internshipApplicationSchema = z.object({
  fullName: z.string().trim().min(2, 'Please enter your full name').max(150),
  email: z.string().trim().email('Please enter a valid email address').max(180).toLowerCase(),
  phone: z.string().trim().regex(phoneRegex, 'Please enter a valid phone number'),
  dateOfBirth: optionalTrimmed(40),
  internshipType: z.enum(['With Training', 'Without Training']),
  institutionName: z.string().trim().min(2, 'Please enter your college or institution').max(200),
  degree: z.string().trim().min(2).max(100),
  department: z.string().trim().min(2).max(120),
  yearOfStudy: z.string().trim().min(1).max(60),
  coreTrack: z.string().trim().min(2).max(120),
  proficientSkills: z.array(z.string().trim().max(80)).max(15).optional().default([]),
  duration: z.enum(['15 days', '30 days', '45 days', '60 days', '90 days', '6 months']),
  joiningTimeline: z.enum(['Within 10 days', 'More than 10 days']),
  referredThrough: z.enum(['Colleges / Educational Institutions', 'Individual Approach']),
  portfolioUrl: z
    .string()
    .trim()
    .max(300)
    .optional()
    .refine((v) => !v || /^https?:\/\//i.test(v), 'Resume/Portfolio URL must start with http:// or https://'),
  message: z.string().trim().max(3000).optional().default(''),
  sourcePage: sourcePageField,
  website: honeypotField,
  formStartedAt: formStartedAtField,
});

const newsletterSchema = z.object({
  email: z.string().trim().email('Please enter a valid email address').max(180).toLowerCase(),
  source: z.string().trim().max(80).optional().default('footer'),
  website: honeypotField,
});

const adminLoginSchema = z.object({
  email: z.string().trim().email('Enter a valid email').max(180).toLowerCase(),
  password: z.string().min(6, 'Password is required').max(200),
});

const updateEnquirySchema = z
  .object({
    status: z.enum(['NEW', 'IN_PROGRESS', 'CONTACTED', 'RESOLVED', 'ARCHIVED']).optional(),
    adminNotes: z.string().trim().max(4000).optional(),
  })
  .refine((data) => data.status !== undefined || data.adminNotes !== undefined, {
    message: 'Provide status or adminNotes to update',
  });

const listEnquiriesQuerySchema = z.object({
  page: z.coerce.number().int().min(1).default(1),
  pageSize: z.coerce.number().int().min(1).max(100).default(20),
  search: z.string().trim().max(120).optional().default(''),
  type: z.enum(['ALL', 'CONTACT', 'QUOTE', 'TRAINING', 'EVENT', 'CAREER', 'INTERNSHIP']).optional().default('ALL'),
  status: z.enum(['ALL', 'NEW', 'IN_PROGRESS', 'CONTACTED', 'RESOLVED', 'ARCHIVED']).optional().default('ALL'),
});

module.exports = {
  contactEnquirySchema,
  quoteRequestSchema,
  trainingEnquirySchema,
  eventRegistrationSchema,
  careerApplicationSchema,
  internshipApplicationSchema,
  newsletterSchema,
  adminLoginSchema,
  updateEnquirySchema,
  listEnquiriesQuerySchema,
};
