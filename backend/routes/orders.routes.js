const router = require("express").Router();
const { requireAuth } = require("../middleware/auth.middleware");
const { placeOrder, getUserOrders } = require("../controllers/orders.controller");

router.post("/", requireAuth(), placeOrder);
router.get("/user", requireAuth(), getUserOrders);

module.exports = router;

