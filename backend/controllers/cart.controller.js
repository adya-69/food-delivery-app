const Cart = require("../models/Cart");
const MenuItem = require("../models/MenuItem");

async function getCart(req, res) {
  const cart = await Cart.findOne({ userId: req.user._id });
  res.json({ cart: cart || { userId: req.user._id, items: [] } });
}

async function addToCart(req, res) {
  const { menuItemId, qty = 1 } = req.body || {};
  if (!menuItemId) return res.status(400).json({ message: "menuItemId is required" });

  const item = await MenuItem.findById(menuItemId);
  if (!item) return res.status(404).json({ message: "Menu item not found" });

  const quantity = Math.max(1, Number(qty) || 1);

  const cart = (await Cart.findOne({ userId: req.user._id })) || (await Cart.create({ userId: req.user._id, items: [] }));
  const idx = cart.items.findIndex((x) => String(x.menuItemId) === String(item._id));

  if (idx >= 0) {
    cart.items[idx].qty += quantity;
  } else {
    cart.items.push({
      menuItemId: item._id,
      restaurantId: item.restaurantId,
      name: item.name,
      image: item.image,
      price: item.price,
      qty: quantity
    });
  }

  await cart.save();
  res.status(201).json({ cart });
}

async function removeFromCart(req, res) {
  const { menuItemId } = req.body || {};
  if (!menuItemId) return res.status(400).json({ message: "menuItemId is required" });

  const cart = await Cart.findOne({ userId: req.user._id });
  if (!cart) return res.json({ cart: { userId: req.user._id, items: [] } });

  cart.items = cart.items.filter((x) => String(x.menuItemId) !== String(menuItemId));
  await cart.save();
  res.json({ cart });
}

async function updateQty(req, res) {
  const { menuItemId, qty } = req.body || {};
  if (!menuItemId) return res.status(400).json({ message: "menuItemId is required" });

  const cart = await Cart.findOne({ userId: req.user._id });
  if (!cart) return res.status(404).json({ message: "Cart not found" });

  const idx = cart.items.findIndex((x) => String(x.menuItemId) === String(menuItemId));
  if (idx < 0) return res.status(404).json({ message: "Item not in cart" });

  const q = Number(qty) || 0;
  if (q <= 0) cart.items.splice(idx, 1);
  else cart.items[idx].qty = q;

  await cart.save();
  res.json({ cart });
}

module.exports = { getCart, addToCart, removeFromCart, updateQty };

