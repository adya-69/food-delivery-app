const Restaurant = require("../models/Restaurant");
const MenuItem = require("../models/MenuItem");

async function listRestaurants(req, res) {
  const { search = "", cuisine = "", minRating = "" } = req.query;

  const q = {};
  if (search) q.name = { $regex: String(search), $options: "i" };
  if (cuisine) q.cuisine = { $regex: String(cuisine), $options: "i" };
  if (minRating) q.rating = { $gte: Number(minRating) || 0 };

  const restaurants = await Restaurant.find(q).sort({ rating: -1, createdAt: -1 }).limit(100);
  res.json({ restaurants });
}

async function getRestaurant(req, res) {
  const { id } = req.params;
  const restaurant = await Restaurant.findById(id);
  if (!restaurant) return res.status(404).json({ message: "Restaurant not found" });

  const menu = await MenuItem.find({ restaurantId: restaurant._id }).sort({ category: 1, name: 1 });
  res.json({ restaurant, menu });
}

module.exports = { listRestaurants, getRestaurant };

