
const Order = require('../models/Order')
const Product = require('../models/Product')

const createOrder = async (req, res) => {
  try {
    const {
      items,
      customerName,
      phone,
      address,
      city
    } = req.body

    if (
      !items ||
      !items.length ||
      !customerName ||
      !phone ||
      !address ||
      !city
    ) {
      return res.status(400).json({
        success: false,
        message: 'Please provide all required information.'
      })
    }

    let totalAmount = 0
    const orderItems = []

    for (const item of items) {
      const product = await Product.findById(item.product)

      if (!product) {
        return res.status(404).json({
          success: false,
          message: 'Product not found.'
        })
      }

      const quantity = Number(item.quantity)

      if (!Number.isInteger(quantity) || quantity < 1) {
        return res.status(400).json({
          success: false,
          message: 'Invalid product quantity.'
        })
      }

      if (product.stock < quantity) {
        return res.status(400).json({
          success: false,
          message: `Not enough stock for ${product.name}.`
        })
      }

      totalAmount += product.price * quantity

      orderItems.push({
        product: product._id,
        name: product.name,
        price: product.price,
        quantity,
        image: product.image
      })
    }

    const order = await Order.create({
      user: req.user._id,
      items: orderItems,
      customerName,
      phone,
      address,
      city,
      totalAmount,
      paymentMethod: 'Cash on Delivery'
    })

    for (const item of orderItems) {
      await Product.findByIdAndUpdate(item.product, {
        $inc: { stock: -item.quantity }
      })
    }

    res.status(201).json({
      success: true,
      message: 'Order placed successfully!',
      order
    })

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    })
  }
}

const getMyOrders = async (req, res) => {
  try {
    const orders = await Order.find({
      user: req.user._id
    }).sort({ createdAt: -1 })

    res.json({
      success: true,
      count: orders.length,
      orders
    })

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    })
  }
}

module.exports = {
  createOrder,
  getMyOrders
}
