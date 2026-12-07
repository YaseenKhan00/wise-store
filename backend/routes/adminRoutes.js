
const express = require('express')
const router = express.Router()

const {
  getDashboardStats,
  updateOrderStatus
} = require('../controllers/adminController')

const { protect, adminOnly } = require('../middleware/authMiddleware')

router.get('/stats', protect, adminOnly, getDashboardStats)

router.patch('/orders/:id/status', protect, adminOnly, updateOrderStatus)

module.exports = router
