const {
  contactEnquirySchema,
  trainingEnquirySchema,
  eventRegistrationSchema,
  careerApplicationSchema,
  internshipApplicationSchema,
  newsletterSchema,
  adminLoginSchema,
  updateEnquirySchema,
  listEnquiriesQuerySchema,
} = require('../../../backend/src/utils/validators');

describe('validators', () => {
  describe('contactEnquirySchema', () => {
    it('accepts valid payload and normalizes email & empty optional fields', () => {
      const parsed = contactEnquirySchema.parse({
        fullName: '  Arjun Kumar  ',
        organization: '   ',
        email: 'ARJUN@Example.COM ',
        phone: '+91 98765 43210',
        message: 'We need help with a new corporate website build.',
      });
      expect(parsed.fullName).toBe('Arjun Kumar');
      expect(parsed.organization).toBeUndefined();
      expect(parsed.email).toBe('arjun@example.com');
      expect(parsed.country).toBe('India');
      expect(parsed.enquiryType).toBe('General Enquiry');
    });

    it('rejects invalid email, phone, and short message', () => {
      const res = contactEnquirySchema.safeParse({
        fullName: 'A',
        email: 'not-an-email',
        phone: '12',
        message: 'short',
      });
      expect(res.success).toBe(false);
      const fields = res.error.flatten().fieldErrors;
      expect(fields.fullName).toBeDefined();
      expect(fields.email).toBeDefined();
      expect(fields.phone).toBeDefined();
      expect(fields.message).toBeDefined();
    });
  });

  describe('trainingEnquirySchema', () => {
    it('coerces empty participant string to undefined and keeps valid numbers', () => {
      const r1 = trainingEnquirySchema.parse({
        institutionName: 'Heritage College',
        contactPerson: 'Dr. Kavitha',
        email: 'kavitha@college.edu',
        phone: '9443011223',
        trainingRequirement: 'Placement-Oriented Training Program',
        participantsCount: '',
        trainingFormat: 'Hybrid',
      });
      expect(r1.participantsCount).toBeUndefined();
      expect(r1.trainingFormat).toBe('Hybrid');

      const r2 = trainingEnquirySchema.parse({
        institutionName: 'Heritage College',
        contactPerson: 'Dr. Kavitha',
        email: 'kavitha@college.edu',
        phone: '9443011223',
        trainingRequirement: 'AI Awareness Program',
        participantsCount: 120,
      });
      expect(r2.participantsCount).toBe(120);
      expect(r2.trainingFormat).toBe('Offline');
    });

    it('rejects invalid format enum', () => {
      const res = trainingEnquirySchema.safeParse({
        institutionName: 'Heritage College',
        contactPerson: 'Dr. Kavitha',
        email: 'kavitha@college.edu',
        phone: '9443011223',
        trainingRequirement: 'AI Awareness',
        trainingFormat: 'Teleport',
      });
      expect(res.success).toBe(false);
    });
  });

  describe('eventRegistrationSchema', () => {
    const base = {
      fullName: 'Meera S',
      email: 'meera@college.edu',
      phone: '+91 9876543210',
      whatsapp: '+91 9876543210',
      institutionName: 'Nilgiris Arts College',
      designation: 'HOD Computer Science',
      trainingCategories: ['AI & Future Technology'],
      preferredMode: 'Offline',
      participantsCount: 80,
      preferredDuration: '2 Days',
      referralSource: 'Website',
      agreeTerms: true,
    };

    it('accepts valid event registration', () => {
      const parsed = eventRegistrationSchema.parse(base);
      expect(parsed.venueAvailable).toBe('Not Sure');
      expect(parsed.agreeUpdates).toBe(false);
    });

    it('requires agreeTerms to be strictly true and non-empty trainingCategories', () => {
      const res = eventRegistrationSchema.safeParse({
        ...base,
        agreeTerms: false,
        trainingCategories: [],
      });
      expect(res.success).toBe(false);
      const fields = res.error.flatten().fieldErrors;
      expect(fields.agreeTerms).toBeDefined();
      expect(fields.trainingCategories).toBeDefined();
    });
  });

  describe('careerApplicationSchema & internshipApplicationSchema', () => {
    it('validates portfolio URL protocol (http/https only)', () => {
      const badCareer = careerApplicationSchema.safeParse({
        fullName: 'Karthik R',
        email: 'karthik@example.com',
        phone: '9876543210',
        position: 'React Developer',
        experienceLevel: 'Experienced',
        portfolioUrl: 'javascript:alert(1)',
        message: 'I have three years of production React experience.',
      });
      expect(badCareer.success).toBe(false);

      const goodCareer = careerApplicationSchema.parse({
        fullName: 'Karthik R',
        email: 'karthik@example.com',
        phone: '9876543210',
        position: 'React Developer',
        experienceLevel: 'Experienced',
        portfolioUrl: 'https://portfolio.example.com',
        message: 'I have three years of production React experience.',
      });
      expect(goodCareer.portfolioUrl).toBe('https://portfolio.example.com');
    });

    it('validates internship duration enum and portfolio URL', () => {
      const parsed = internshipApplicationSchema.parse({
        fullName: 'Divya P',
        email: 'divya@college.edu',
        phone: '9876543210',
        internshipType: 'With Training',
        institutionName: 'PSG Tech',
        degree: 'B.E.',
        department: 'CSE',
        yearOfStudy: '3rd Year',
        coreTrack: 'Full Stack Web Development',
        duration: '60 days',
        joiningTimeline: 'Within 10 days',
        referredThrough: 'Individual Approach',
      });
      expect(parsed.proficientSkills).toEqual([]);

      const badDuration = internshipApplicationSchema.safeParse({
        ...parsed,
        duration: '5 days',
      });
      expect(badDuration.success).toBe(false);
    });
  });

  describe('newsletter, admin auth, and query schemas', () => {
    it('validates newsletter email and default source', () => {
      const parsed = newsletterSchema.parse({ email: 'USER@GREXOTIX.COM' });
      expect(parsed.email).toBe('user@grexotix.com');
      expect(parsed.source).toBe('footer');
    });

    it('validates adminLoginSchema', () => {
      expect(adminLoginSchema.safeParse({ email: 'a@b.com', password: '123' }).success).toBe(false);
      expect(adminLoginSchema.parse({ email: 'ADMIN@B.COM', password: 'password123' }).email).toBe('admin@b.com');
    });

    it('requires at least one field in updateEnquirySchema', () => {
      expect(updateEnquirySchema.safeParse({}).success).toBe(false);
      expect(updateEnquirySchema.parse({ status: 'CONTACTED' })).toEqual({ status: 'CONTACTED' });
      expect(updateEnquirySchema.parse({ adminNotes: 'Called client' })).toEqual({ adminNotes: 'Called client' });
    });

    it('coerces pagination params and applies defaults in listEnquiriesQuerySchema', () => {
      const parsed = listEnquiriesQuerySchema.parse({ page: '2', pageSize: '50', type: 'TRAINING', status: 'NEW' });
      expect(parsed).toEqual({ page: 2, pageSize: 50, search: '', type: 'TRAINING', status: 'NEW' });
      const defaults = listEnquiriesQuerySchema.parse({});
      expect(defaults).toEqual({ page: 1, pageSize: 20, search: '', type: 'ALL', status: 'ALL' });
      expect(listEnquiriesQuerySchema.safeParse({ pageSize: 500 }).success).toBe(false);
    });
  });
});
