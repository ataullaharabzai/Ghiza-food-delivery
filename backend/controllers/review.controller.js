const Review = require("../../model/review.model");

// 1. GET all reviews + summary stats
async function getReviews(req, res) {
  try {
    const reviews = await Review.find().sort({ createdAt: -1 });

    const totalReviews = reviews.length;
    const averageRating =
      totalReviews > 0
        ? (
            reviews.reduce((sum, r) => sum + (r.rating || 0), 0) / totalReviews
          ).toFixed(1)
        : "0.0";
    const awaitingReply = reviews.filter((r) => !r.replied).length;

    return res.status(200).json({
      message: "Reviews fetched successfully",
      reviews,
      stats: {
        totalReviews,
        averageRating,
        awaitingReply,
      },
    });
  } catch (error) {
    console.error("Get reviews error:", error);
    return res.status(500).json({ message: "Internal server error" });
  }
}

// 2. ADD a review (useful for testing or customer app submission)
async function addReview(req, res) {
  try {
    const { customerName, orderId, rating, comment } = req.body;

    if (!customerName || !orderId || !comment) {
      return res.status(400).json({
        message: "Customer name, order ID, and comment are required",
      });
    }

    const newReview = await Review.create({
      customerName,
      orderId,
      rating: rating ? Number(rating) : 5,
      comment,
    });

    return res.status(201).json({
      message: "Review added successfully",
      review: newReview,
    });
  } catch (error) {
    console.error("Add review error:", error);
    return res.status(500).json({ message: "Internal server error" });
  }
}

// 3. REPLY to a review
async function replyToReview(req, res) {
  try {
    const { id } = req.params;
    const { reply } = req.body;

    if (!reply || !reply.trim()) {
      return res.status(400).json({ message: "Reply message is required" });
    }

    const updatedReview = await Review.findByIdAndUpdate(
      id,
      { reply: reply.trim(), replied: true },
      { new: true }
    );

    if (!updatedReview) {
      return res.status(404).json({ message: "Review not found" });
    }

    return res.status(200).json({
      message: "Reply submitted successfully",
      review: updatedReview,
    });
  } catch (error) {
    console.error("Reply review error:", error);
    return res.status(500).json({ message: "Internal server error" });
  }
}

module.exports = {
  getReviews,
  addReview,
  replyToReview,
};
