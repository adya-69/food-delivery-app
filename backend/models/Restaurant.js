const mongoose = require("mongoose");

const restaurantSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true, index: true },
    image: { type: String, default: "" },
    rating: { type: Number, default: 4.2, min: 0, max: 5 },
    ratingCount: { type: Number, default: 0, min: 0 },
    cuisine: { type: String, required: true, trim: true, index: true },
    deliveryTime: { type: Number, required: true, min: 10 }
  },
  { timestamps: true }
);

module.exports = mongoose.model("Restaurant", restaurantSchema);

