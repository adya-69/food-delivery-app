const mongoose = require("mongoose");

const menuItemSchema = new mongoose.Schema(
  {
    restaurantId: { type: mongoose.Schema.Types.ObjectId, ref: "Restaurant", required: true, index: true },
    name: { type: String, required: true, trim: true },
    category: { type: String, default: "Popular", trim: true },
    price: { type: Number, required: true, min: 1 },
    image: { type: String, default: "" }
  },
  { timestamps: true }
);

module.exports = mongoose.model("MenuItem", menuItemSchema);

