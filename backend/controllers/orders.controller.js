const Cart = require("../models/Cart");
const Order = require("../models/Order");

function computeTotals(items) {
  const subtotal = items.reduce((sum, it) => sum + it.price * it.qty, 0);
  const deliveryFee = subtotal >= 499 ? 0 : 40;
  const totalPrice = subtotal + deliveryFee;
  return { subtotal, deliveryFee, totalPrice };
}

async function placeOrder(req, res) {
  const { address, paymentMethod = "COD" } = req.body || {};
  if (!address) return res.status(400).json({ message: "address is required" });

  const cart = await Cart.findOne({ userId: req.user._id });
  if (!cart || cart.items.length === 0) return res.status(400).json({ message: "Cart is empty" });

  const { subtotal, deliveryFee, totalPrice } = computeTotals(cart.items);

  const order = await Order.create({
    userId: req.user._id,
    items: cart.items,
    subtotal,
    deliveryFee,
    totalPrice,
    address,
    paymentMethod
  });

  cart.items = [];
  await cart.save();

  res.status(201).json({ order });
}

async function getUserOrders(req, res) {
  const orders = await Order.find({ userId: req.user._id }).sort({ createdAt: -1 }).limit(200);
  res.json({ orders });
}

module.exports = { placeOrder, getUserOrders };

