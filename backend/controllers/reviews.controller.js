const Review = require("../models/Review");
const Restaurant = require("../models/Restaurant");

async function addReview(req, res) {
  const { restaurantId, rating, comment = "" } = req.body || {};
  if (!restaurantId || !rating) return res.status(400).json({ message: "restaurantId and rating are required" });

  const restaurant = await Restaurant.findById(restaurantId);
  if (!restaurant) return res.status(404).json({ message: "Restaurant not found" });

  const review = await Review.findOneAndUpdate(
    { userId: req.user._id, restaurantId },
    { $set: { rating: Number(rating), comment: String(comment).slice(0, 500) } },
    { upsert: true, new: true, setDefaultsOnInsert: true }
  );

  const agg = await Review.aggregate([
    { $match: { restaurantId: restaurant._id } },
    { $group: { _id: "$restaurantId", avg: { $avg: "$rating" }, count: { $sum: 1 } } }
  ]);

  const avg = agg[0]?.avg || 0;
  const count = agg[0]?.count || 0;

  restaurant.rating = Math.round(avg * 10) / 10;
  restaurant.ratingCount = count;
  await restaurant.save();

  res.status(201).json({
    review,
    restaurant: { id: restaurant._id, rating: restaurant.rating, ratingCount: restaurant.ratingCount }
  });
}

async function getReviewsByRestaurant(req, res) {
  const { restaurantId } = req.params;
  const reviews = await Review.find({ restaurantId })
    .populate("userId", "name")
    .sort({ createdAt: -1 })
    .limit(200);

  res.json({ reviews });
}

module.exports = { addReview, getReviewsByRestaurant };

