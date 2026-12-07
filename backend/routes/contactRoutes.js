
const express = require('express')
const router = express.Router()

const {
  createMessage,
  getAllMessages,
  markMessageRead,
  deleteMessage
} = require('../controllers/contactController')

const { protect, adminOnly } = require('../middleware/authMiddleware')

router.post('/', createMessage)

router.get('/', protect, adminOnly, getAllMessages)

router.patch('/:id/read', protect, adminOnly, markMessageRead)

router.delete('/:id', protect, adminOnly, deleteMessage)

module.exports = router
