const express = require('express')
const router = express.Router()
const rateLimit = require('express-rate-limit')
const { body, validationResult } = require('express-validator')
const nodemailer = require('nodemailer')
const Contact = require('../models/Contact')

// Strict limiter for contact form
const contactLimiter = rateLimit({
  windowMs: 60 * 60 * 1000, // 1 hour
  max: 5,
  message: { success: false, message: 'Too many messages sent. Please try again after 1 hour.' },
})

// Validation rules
const validateContact = [
  body('name').trim().notEmpty().withMessage('Name is required').isLength({ max: 100 }),
  body('email').trim().isEmail().withMessage('Valid email is required').normalizeEmail(),
  body('message').trim().notEmpty().withMessage('Message is required').isLength({ max: 2000 }),
]

// POST /api/contact
router.post('/', contactLimiter, validateContact, async (req, res) => {
  const errors = validationResult(req)
  if (!errors.isEmpty()) {
    return res.status(400).json({ success: false, message: errors.array()[0].msg })
  }

  const { name, email, message } = req.body
  const ip = req.headers['x-forwarded-for'] || req.socket.remoteAddress

  try {
    // Save to MongoDB
    const contact = await Contact.create({ name, email, message, ipAddress: ip })

    // Send email notification
    await sendEmailNotification({ name, email, message })

    res.status(201).json({
      success: true,
      message: 'Message received! I\'ll get back to you soon.',
      id: contact._id,
    })
  } catch (err) {
    console.error('Contact form error:', err.message)
    res.status(500).json({ success: false, message: 'Failed to send message. Please try again.' })
  }
})

async function sendEmailNotification({ name, email, message }) {
  if (!process.env.EMAIL_USER || !process.env.EMAIL_PASS) {
    console.log('📧 Email credentials not configured – skipping email notification')
    return
  }

  const transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: {
      user: process.env.EMAIL_USER,
      pass: process.env.EMAIL_PASS,
    },
  })

  // Notify Siddharth
  await transporter.sendMail({
    from: `"Portfolio Contact" <${process.env.EMAIL_USER}>`,
    to: process.env.EMAIL_TO || process.env.EMAIL_USER,
    subject: `📬 New Portfolio Message from ${name}`,
    html: `
      <div style="font-family:Inter,sans-serif;max-width:600px;margin:0 auto;background:#0f0f1a;color:#f8fafc;padding:32px;border-radius:16px;">
        <h2 style="color:#6366f1;margin-bottom:8px;">📬 New Contact Message</h2>
        <p style="color:#94a3b8;margin-bottom:24px;">Someone reached out via your portfolio!</p>
        <div style="background:rgba(255,255,255,0.05);border-radius:12px;padding:20px;margin-bottom:16px;">
          <p style="margin:0 0 8px;"><strong>Name:</strong> ${name}</p>
          <p style="margin:0 0 8px;"><strong>Email:</strong> <a href="mailto:${email}" style="color:#6366f1;">${email}</a></p>
          <p style="margin:0;"><strong>Message:</strong></p>
          <p style="background:rgba(99,102,241,0.05);padding:12px;border-radius:8px;border-left:3px solid #6366f1;margin-top:8px;">${message}</p>
        </div>
        <a href="mailto:${email}" style="display:inline-block;padding:12px 24px;background:linear-gradient(135deg,#6366f1,#8b5cf6);color:#fff;text-decoration:none;border-radius:8px;font-weight:bold;">Reply to ${name}</a>
      </div>
    `,
  })

  // Auto-reply to sender
  await transporter.sendMail({
    from: `"Siddharth Keshari" <${process.env.EMAIL_USER}>`,
    to: email,
    subject: `Thanks for reaching out, ${name}! 🚀`,
    html: `
      <div style="font-family:Inter,sans-serif;max-width:600px;margin:0 auto;background:#0f0f1a;color:#f8fafc;padding:32px;border-radius:16px;">
        <h2 style="color:#6366f1;">Hi ${name}! 👋</h2>
        <p style="color:#94a3b8;">Thank you for reaching out through my portfolio! I've received your message and will get back to you within 24–48 hours.</p>
        <div style="background:rgba(99,102,241,0.1);border-radius:12px;padding:16px;margin:24px 0;border-left:4px solid #6366f1;">
          <p style="margin:0;font-style:italic;color:#c4b5fd;">"${message}"</p>
        </div>
        <p style="color:#94a3b8;">Looking forward to connecting!</p>
        <p style="color:#fff;font-weight:bold;">Siddharth Keshari<br/><span style="color:#6366f1;">Full Stack Developer</span></p>
      </div>
    `,
  })
}

module.exports = router
