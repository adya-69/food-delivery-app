const router = require("express").Router();
const { requireAuth } = require("../middleware/auth.middleware");
const { getMe, updateMe, toggleFavorite } = require("../controllers/users.controller");

router.get("/me", requireAuth(), getMe);
router.put("/me", requireAuth(), updateMe);
router.post("/favorites/:restaurantId", requireAuth(), toggleFavorite);

module.exports = router;

