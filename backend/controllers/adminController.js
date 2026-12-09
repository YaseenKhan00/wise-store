
const Order = require('../models/Order')
const Product = require('../models/Product')
const User = require('../models/User')

const getDashboardStats = async (req, res) => {
  try {
    const totalOrders = await Order.countDocuments()
    const totalProducts = await Product.countDocuments()
    const totalCustomers = await User.countDocuments({
      role: 'customer'
    })

    const sales = await Order.aggregate([
      {
        $match: {
          status: { $ne: 'Cancelled' }
        }
      },
      {
        $group: {
          _id: null,
          totalSales: { $sum: '$totalAmount' }
        }
      }
    ])

    const totalSales = sales.length > 0
      ? sales[0].totalSales
      : 0

    const recentOrders = await Order.find()
      .populate('user', 'name email')
      .populate('items.product', 'name')
      .sort({ createdAt: -1 })

    res.json({
      success: true,
      stats: {
        totalOrders,
        totalProducts,
        totalCustomers,
        totalSales
      },
      recentOrders
    })
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    })
  }
}

const updateOrderStatus = async (req, res) => {
  try {
    const { status } = req.body

    const allowedStatuses = [
      'Pending',
      'Confirmed',
      'Shipped',
      'Delivered',
      'Cancelled'
    ]

    if (!allowedStatuses.includes(status)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid order status'
      })
    }

    const order = await Order.findById(req.params.id)

    if (!order) {
      return res.status(404).json({
        success: false,
        message: 'Order not found'
      })
    }

    order.status = status
    await order.save()

    res.json({
      success: true,
      message: 'Order status updated successfully',
      order
    })
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    })
  }
}

module.exports = {
  getDashboardStats,
  updateOrderStatus
}
