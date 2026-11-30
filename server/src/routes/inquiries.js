const express = require('express');
const router = express.Router();
const { createInquiry, getInquiries, updateInquiryStatus, deleteInquiry } = require('../db');

// In-memory rate limiting map for basic spam mitigation
const requestIpHistory = new Map();

function rateLimiter(req, res, next) {
  const ip = req.ip || req.connection.remoteAddress || 'unknown';
  const now = Date.now();
  const windowMs = 60 * 1000; // 1 minute
  const maxRequests = 5;

  const history = requestIpHistory.get(ip) || [];
  const validRequests = history.filter(time => now - time < windowMs);

  if (validRequests.length >= maxRequests) {
    return res.status(429).json({
      success: false,
      error: 'Too many requests. Please wait a minute before submitting again.'
    });
  }

  validRequests.push(now);
  requestIpHistory.set(ip, validRequests);
  next();
}

// POST /api/inquiries - Submit an inquiry
router.post('/', rateLimiter, (req, res) => {
  try {
    const {
      fullName,
      businessName,
      email,
      phone,
      service,
      budget,
      description,
      honeypot // Bot trap
    } = req.body;

    // Check honeypot: if filled, quietly succeed without writing to db
    if (honeypot) {
      console.warn('[Spam Detected] Honeypot field filled by', req.ip);
      return res.status(200).json({
        success: true,
        referenceCode: 'KX-SPAM-FILTERED',
        message: 'Your inquiry has been received.'
      });
    }

    // Validation
    const errors = {};
    if (!fullName || !fullName.trim()) {
      errors.fullName = 'Full name is required';
    } else if (fullName.trim().length < 2) {
      errors.fullName = 'Please enter a valid full name';
    }

    if (!email || !email.trim()) {
      errors.email = 'Email address is required';
    } else {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(email.trim())) {
        errors.email = 'Please provide a valid email address';
      }
    }

    if (!service || !service.trim()) {
      errors.service = 'Please select a service';
    }

    if (!description || !description.trim()) {
      errors.description = 'Please provide a brief project description';
    } else if (description.trim().length < 10) {
      errors.description = 'Project description should be at least 10 characters';
    }

    if (Object.keys(errors).length > 0) {
      return res.status(400).json({
        success: false,
        error: 'Please fix the errors in your submission.',
        validationErrors: errors
      });
    }

    // Generate unique reference code
    const datePrefix = new Date().getFullYear();
    const randomSuffix = Math.floor(1000 + Math.random() * 9000);
    const referenceCode = `KX-${datePrefix}-${randomSuffix}`;

    const ipAddress = req.ip || req.connection.remoteAddress || 'unknown';

    const saved = createInquiry({
      referenceCode,
      fullName: fullName.trim(),
      businessName: (businessName || '').trim(),
      email: email.trim().toLowerCase(),
      phone: (phone || '').trim(),
      service: service.trim(),
      budget: budget || 'Not specified',
      description: description.trim(),
      ipAddress
    });

    console.log(`[Inquiry Created] Ref: ${referenceCode} from ${fullName} (${email}) for service "${service}"`);

    return res.status(201).json({
      success: true,
      referenceCode,
      message: 'Thank you for contacting KINETIX Systems. Your inquiry has been logged, and our team will get back to you within 24 hours.'
    });
  } catch (error) {
    console.error('[Inquiry Error]', error);
    return res.status(500).json({
      success: false,
      error: 'An internal server error occurred while processing your inquiry. Please try again or contact us directly via WhatsApp/Email.'
    });
  }
});

// GET /api/inquiries - List inquiries for admin lead inspection
router.get('/', (req, res) => {
  try {
    const adminKey = req.headers['x-admin-key'] || req.query.adminKey;
    const expectedKey = process.env.ADMIN_KEY || 'kinetix2026';

    if (adminKey !== expectedKey) {
      return res.status(401).json({
        success: false,
        error: 'Unauthorized. Valid admin key required.'
      });
    }

    const inquiries = getInquiries(100);
    return res.status(200).json({
      success: true,
      count: inquiries.length,
      inquiries
    });
  } catch (error) {
    console.error('[Get Inquiries Error]', error);
    return res.status(500).json({
      success: false,
      error: 'Failed to retrieve inquiries'
    });
  }
});

// PATCH /api/inquiries/:id/status - Update lead status
router.patch('/:id/status', (req, res) => {
  try {
    const adminKey = req.headers['x-admin-key'] || req.query.adminKey;
    const expectedKey = process.env.ADMIN_KEY || 'kinetix2026';

    if (adminKey !== expectedKey) {
      return res.status(401).json({
        success: false,
        error: 'Unauthorized'
      });
    }

    const { id } = req.params;
    const { status } = req.body;
    const validStatuses = ['New', 'Contacted', 'In Progress', 'Closed'];

    if (!validStatuses.includes(status)) {
      return res.status(400).json({
        success: false,
        error: 'Invalid status'
      });
    }

    updateInquiryStatus(Number(id), status);
    return res.status(200).json({
      success: true,
      message: `Status updated to ${status}`
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      error: 'Failed to update status'
    });
  }
});

// DELETE /api/inquiries/:id - Remove test lead
router.delete('/:id', (req, res) => {
  try {
    const adminKey = req.headers['x-admin-key'] || req.query.adminKey;
    const expectedKey = process.env.ADMIN_KEY || 'kinetix2026';

    if (adminKey !== expectedKey) {
      return res.status(401).json({
        success: false,
        error: 'Unauthorized'
      });
    }

    const { id } = req.params;
    deleteInquiry(Number(id));
    return res.status(200).json({
      success: true,
      message: 'Inquiry deleted'
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      error: 'Failed to delete inquiry'
    });
  }
});

module.exports = router;
