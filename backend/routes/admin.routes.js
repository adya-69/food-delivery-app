const router = require("express").Router();
const { requireAuth, requireAdmin } = require("../middleware/auth.middleware");
const {
  adminAddRestaurant,
  adminAddMenuItem,
  adminUpdateOrderStatus,
  adminListOrders
} = require("../controllers/admin.controller");

router.post("/restaurants", requireAuth(), requireAdmin(), adminAddRestaurant);
router.post("/menu-items", requireAuth(), requireAdmin(), adminAddMenuItem);

router.get("/orders", requireAuth(), requireAdmin(), adminListOrders);
router.patch("/orders/:orderId/status", requireAuth(), requireAdmin(), adminUpdateOrderStatus);

module.exports = router;

