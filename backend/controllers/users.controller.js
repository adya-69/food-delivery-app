const User = require("../models/User");

async function getMe(req, res) {
  res.json({ user: req.user });
}

async function updateMe(req, res) {
  const { name, address, phone } = req.body || {};
  const user = await User.findByIdAndUpdate(
    req.user._id,
    {
      $set: {
        ...(name ? { name } : {}),
        ...(address != null ? { address } : {}),
        ...(phone != null ? { phone } : {})
      }
    },
    { new: true }
  ).select("_id name email address phone isAdmin favorites");

  res.json({ user });
}

async function toggleFavorite(req, res) {
  const { restaurantId } = req.params;
  const user = await User.findById(req.user._id);

  const has = user.favorites.some((id) => String(id) === String(restaurantId));
  if (has) user.favorites = user.favorites.filter((id) => String(id) !== String(restaurantId));
  else user.favorites.push(restaurantId);

  await user.save();
  res.json({ favorites: user.favorites });
}

module.exports = { getMe, updateMe, toggleFavorite };

