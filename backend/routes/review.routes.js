const express = require("express");
const router = express.Router();
const {
  getReviews,
  addReview,
  replyToReview,
} = require("../src/controllers/cms/review.controller");

router.get("/", getReviews);
router.post("/add", addReview);
router.patch("/:id/reply", replyToReview);

module.exports = router;
