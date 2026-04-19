const express = require('express')
const router = express.Router()
const jwt = require('jsonwebtoken')
const { body, validationResult } = require('express-validator')
const Admin = require('../models/Admin')
const Contact = require('../models/Contact')

// Middleware to protect admin routes
function authMiddleware(req, res, next) {
  const token = req.headers.authorization?.split(' ')[1]
  if (!token) return res.status(401).json({ success: false, message: 'Unauthorized: No token' })
  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET)
    req.admin = decoded
    next()
  } catch {
    res.status(401).json({ success: false, message: 'Unauthorized: Invalid token' })
  }
}

// POST /api/admin/login
router.post(
  '/login',
  [
    body('username').trim().notEmpty(),
    body('password').notEmpty(),
  ],
  async (req, res) => {
    const errors = validationResult(req)
    if (!errors.isEmpty()) {
      return res.status(400).json({ success: false, message: 'Username and password are required' })
    }

    const { username, password } = req.body
    try {
      const admin = await Admin.findOne({ username })
      if (!admin || !(await admin.comparePassword(password))) {
        return res.status(401).json({ success: false, message: 'Invalid credentials' })
      }

      const token = jwt.sign({ id: admin._id, username: admin.username }, process.env.JWT_SECRET, {
        expiresIn: '24h',
      })

      res.json({ success: true, token, message: 'Logged in successfully' })
    } catch (err) {
      res.status(500).json({ success: false, message: 'Server error' })
    }
  }
)

// GET /api/admin/messages (protected)
router.get('/messages', authMiddleware, async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1
    const limit = parseInt(req.query.limit) || 20
    const skip = (page - 1) * limit

    const [messages, total] = await Promise.all([
      Contact.find().sort({ createdAt: -1 }).skip(skip).limit(limit).lean(),
      Contact.countDocuments(),
    ])

    res.json({
      success: true,
      data: messages,
      pagination: { page, limit, total, pages: Math.ceil(total / limit) },
    })
  } catch (err) {
    res.status(500).json({ success: false, message: 'Failed to fetch messages' })
  }
})

// PATCH /api/admin/messages/:id/read (protected)
router.patch('/messages/:id/read', authMiddleware, async (req, res) => {
  try {
    await Contact.findByIdAndUpdate(req.params.id, { isRead: true })
    res.json({ success: true, message: 'Message marked as read' })
  } catch (err) {
    res.status(500).json({ success: false, message: 'Failed to update message' })
  }
})

// DELETE /api/admin/messages/:id (protected)
router.delete('/messages/:id', authMiddleware, async (req, res) => {
  try {
    await Contact.findByIdAndDelete(req.params.id)
    res.json({ success: true, message: 'Message deleted' })
  } catch (err) {
    res.status(500).json({ success: false, message: 'Failed to delete message' })
  }
})

// POST /api/admin/setup (one-time admin setup - disable in production)
router.post('/setup', async (req, res) => {
  if (process.env.NODE_ENV === 'production') {
    return res.status(403).json({ success: false, message: 'Setup disabled in production' })
  }
  try {
    const exists = await Admin.findOne({ username: req.body.username })
    if (exists) return res.status(400).json({ success: false, message: 'Admin already exists' })
    const admin = await Admin.create(req.body)
    res.status(201).json({ success: true, message: 'Admin created', id: admin._id })
  } catch (err) {
    res.status(500).json({ success: false, message: err.message })
  }
})

module.exports = router
