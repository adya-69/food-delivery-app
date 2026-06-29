const router = require("express").Router();
const { requireAuth } = require("../middleware/auth.middleware");
const { addReview, getReviewsByRestaurant } = require("../controllers/reviews.controller");

router.post("/", requireAuth(), addReview);
router.get("/:restaurantId", getReviewsByRestaurant);

module.exports = router;

