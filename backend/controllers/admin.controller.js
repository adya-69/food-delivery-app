const Restaurant = require("../models/Restaurant");
const MenuItem = require("../models/MenuItem");
const Order = require("../models/Order");

async function adminAddRestaurant(req, res) {
  const { name, image = "", cuisine, deliveryTime, rating } = req.body || {};
  if (!name || !cuisine || !deliveryTime) return res.status(400).json({ message: "name, cuisine, deliveryTime required" });

  const restaurant = await Restaurant.create({
    name,
    image,
    cuisine,
    deliveryTime: Number(deliveryTime),
    ...(rating != null ? { rating: Number(rating) } : {})
  });

  res.status(201).json({ restaurant });
}

async function adminAddMenuItem(req, res) {
  const { restaurantId, name, price, image = "", category = "Popular" } = req.body || {};
  if (!restaurantId || !name || !price) return res.status(400).json({ message: "restaurantId, name, price required" });

  const item = await MenuItem.create({ restaurantId, name, price: Number(price), image, category });
  res.status(201).json({ item });
}

async function adminUpdateOrderStatus(req, res) {
  const { orderId } = req.params;
  const { status } = req.body || {};
  if (!status) return res.status(400).json({ message: "status required" });

  const order = await Order.findByIdAndUpdate(orderId, { $set: { status } }, { new: true });
  if (!order) return res.status(404).json({ message: "Order not found" });

  res.json({ order });
}

async function adminListOrders(req, res) {
  const orders = await Order.find({}).sort({ createdAt: -1 }).limit(300);
  res.json({ orders });
}

module.exports = { adminAddRestaurant, adminAddMenuItem, adminUpdateOrderStatus, adminListOrders };

