
import React, { useState } from "react";
import { RxCross2 } from "react-icons/rx";

function Reviews() {
  const [reviews, setReviews] = useState([
    { _id: "review-1", customerName: "Ahmad", rating: 5, orderId: "5455", comment: "Great food and fast delivery.", replied: false, createdAt: new Date().toISOString() },
    { _id: "review-2", customerName: "Sara", rating: 4, orderId: "5448", comment: "Very tasty, thank you.", replied: true, reply: "Thank you for your feedback!", createdAt: new Date().toISOString() },
  ]);

  const [stats, setStats] = useState({
    totalReviews: 2, averageRating: "4.5", awaitingReply: 1,
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // Reply modal state
  const [selectedReview, setSelectedReview] = useState(null);
  const [replyText, setReplyText] = useState("");
  const [submitting, setSubmitting] = useState(false);

  // Open Reply Modal
  function openReplyModal(review) {
    setSelectedReview(review);
    setReplyText(review.reply || "");
    setError("");
  }

  // Close Reply Modal
  function closeReplyModal() {
    if (submitting) return;

    setSelectedReview(null);
    setReplyText("");
    setError("");
  }

  // Submit Reply
  function handleReplySubmit(e) {
    e.preventDefault();

    if (!replyText.trim() || !selectedReview) {
      setError("Please write a reply before submitting.");
      return;
    }

    setSubmitting(true);
    setError("");
    const updatedList = reviews.map((review) =>
      review._id === selectedReview._id
        ? { ...review, reply: replyText.trim(), replied: true }
        : review
    );
    setReviews(updatedList);
    setStats((prev) => ({
      ...prev,
      awaitingReply: updatedList.filter((review) => !review.replied).length,
    }));
    setSelectedReview(null);
    setReplyText("");
    setSubmitting(false);
  }

  // Format Review Date
  function formatDate(dateStr) {
    if (!dateStr) return "";

    const date = new Date(dateStr);

    if (Number.isNaN(date.getTime())) return "";

    const today = new Date();

    if (date.toDateString() === today.toDateString()) {
      return "Today";
    }

    const yesterday = new Date();
    yesterday.setDate(today.getDate() - 1);

    if (date.toDateString() === yesterday.toDateString()) {
      return "Yesterday";
    }

    return date.toLocaleDateString("en-GB", {
      day: "numeric",
      month: "short",
    });
  }

  // Render Rating Stars
  function renderStars(rating = 5) {
    const validRating = Math.max(
      0,
      Math.min(5, Math.floor(Number(rating) || 0))
    );

    return Array.from({ length: validRating })
      .map(() => "⭐")
      .join(" ");
  }

  // Reply Button
  function ReplyButton({ item }) {
    return (
      <button
        type="button"
        onClick={() => openReplyModal(item)}
        className={`mt-2 cursor-pointer rounded-full border-0 px-2.5 py-1 text-xs ${item.replied
            ? "bg-(--border-color) text-(--muted)"
            : "bg-(--brand-soft) text-(--brand)"
          }`}
      >
        {item.replied ? "Replied" : "Reply"}
      </button>
    );
  }

  return (
    <main className="content">

      {/* Error Message */}
      {error && (
        <p className="mb-3 text-sm font-semibold text-red-600">
          {error}
        </p>
      )}

      {/* DESKTOP VIEW */}
      <div className="hidden grid-cols-[250px_minmax(0,1fr)] items-start gap-5 md:grid">

        {/* Review Statistics */}
        <div className="font-inter rounded-xl border border-(--border-color) bg-(--white) p-3.5 leading-5">

          <h2 className="mb-2.5 text-2xl font-bold text-(--dark)">
            {stats.averageRating}
          </h2>

          <span className="text-[13px] text-(--dark)">
            {stats.totalReviews} Reviews
          </span>

          <p className="mt-1 text-sm text-(--muted)">
            {stats.awaitingReply}{" "}
            {stats.awaitingReply === 1 ? "review" : "reviews"}{" "}
            waiting for a reply.
          </p>
        </div>

        {/* Reviews List */}
        <div className="flex flex-col gap-2.5">

          {loading ? (
            <p className="text-sm text-(--muted)">
              Loading reviews...
            </p>
          ) : reviews.length === 0 ? (
            <p className="text-sm text-(--muted)">
              No reviews found yet.
            </p>
          ) : (
            reviews.map((item) => (
              <div
                key={item._id}
                className="font-inter flex items-start justify-between gap-4 rounded-xl border border-(--border-color) bg-(--white) p-3.5"
              >

                <div className="flex min-w-0 flex-col items-start">

                  <div className="flex flex-wrap items-center gap-1.5">

                    <h4 className="font-semibold text-(--dark)">
                      {item.customerName}
                    </h4>

                    <span>
                      {renderStars(item.rating)}
                    </span>

                    <span className="text-xs text-(--muted)">
                      #{item.orderId}
                    </span>

                  </div>

                  <p className="mt-1 text-[13px] text-(--muted)">
                    {item.comment}
                  </p>

                  {/* Existing Reply */}
                  {item.replied && item.reply && (
                    <p className="mt-1.5 rounded-lg bg-slate-50 px-2.5 py-1.5 text-xs text-slate-700">
                      <span className="font-semibold">
                        Your reply:
                      </span>{" "}
                      {item.reply}
                    </p>
                  )}

                  <ReplyButton item={item} />

                </div>

                <span className="shrink-0 text-[13px] text-(--muted)">
                  {formatDate(item.createdAt)}
                </span>

              </div>
            ))
          )}

        </div>
      </div>

      {/* MOBILE VIEW */}
      <div className="font-inter flex flex-col gap-4 md:hidden">

        {/* Mobile Statistics */}
        <div className="flex items-center gap-5 rounded-xl border border-(--border-color) bg-(--white) px-3 py-4">

          <h2 className="text-2xl font-bold text-(--dark)">
            {stats.averageRating}
          </h2>

          <p className="mt-1 text-sm text-(--muted)">
            <span>{stats.totalReviews} reviews</span>
            {" • "}
            {stats.awaitingReply} waiting for a reply.
          </p>

        </div>

        {/* Mobile Reviews List */}
        <div className="font-inter flex flex-col gap-2.5">

          {loading ? (
            <p className="text-sm text-(--muted)">
              Loading reviews...
            </p>
          ) : reviews.length === 0 ? (
            <p className="text-sm text-(--muted)">
              No reviews found yet.
            </p>
          ) : (
            reviews.map((item) => (
              <div
                key={item._id}
                className="flex items-start justify-between gap-3 rounded-xl border border-(--border-color) bg-(--white) p-3"
              >

                <div className="flex min-w-0 flex-col items-start">

                  <div className="flex flex-wrap items-center gap-1">

                    <h4 className="font-semibold text-(--dark)">
                      {item.customerName}
                    </h4>

                    <span>
                      {renderStars(item.rating)}
                    </span>

                  </div>

                  <p className="mt-1 text-[13px] text-(--muted)">
                    {item.comment}
                  </p>

                  {/* Existing Reply */}
                  {item.replied && item.reply && (
                    <p className="mt-1.5 rounded-lg bg-slate-50 px-2 py-1 text-xs text-slate-700">
                      <span className="font-semibold">
                        Reply:
                      </span>{" "}
                      {item.reply}
                    </p>
                  )}

                  <ReplyButton item={item} />

                </div>

                <span className="shrink-0 text-[13px] text-(--muted)">
                  {formatDate(item.createdAt)}
                </span>

              </div>
            ))
          )}

        </div>
      </div>

      {/* REPLY MODAL */}
      {selectedReview && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-gray-500/50 p-4">

          <form
            onSubmit={handleReplySubmit}
            className="w-full max-w-md rounded-xl bg-white p-5 shadow-xl"
          >

            {/* Modal Header */}
            <div className="mb-3 flex items-center justify-between">

              <h3 className="text-base font-bold text-(--dark)">
                Reply to {selectedReview.customerName}
              </h3>

              <button
                type="button"
                onClick={closeReplyModal}
                disabled={submitting}
                className="rounded-full bg-(--danger-bg) p-1 text-lg text-(--danger) disabled:opacity-50"
              >
                <RxCross2 />
              </button>

            </div>

            {/* Customer Comment */}
            <div className="mb-4 rounded-lg bg-slate-50 p-3">

              <p className="mb-1 text-xs font-semibold text-(--muted)">
                Customer Review
              </p>

              <p className="text-sm text-(--dark)">
                {selectedReview.comment}
              </p>

            </div>

            {/* Reply Input */}
            <div className="mb-4">

              <label className="mb-2 block text-sm font-semibold text-(--dark)">
                Your Reply
              </label>

              <textarea
                rows={4}
                placeholder="Write your response to the customer..."
                value={replyText}
                onChange={(e) => setReplyText(e.target.value)}
                disabled={submitting}
                className="w-full resize-none rounded-lg border border-gray-300 p-3 text-sm outline-none focus:border-(--brand) disabled:opacity-50"
              />

            </div>

            {/* Modal Buttons */}
            <div className="flex justify-end gap-2">

              <button
                type="button"
                onClick={closeReplyModal}
                disabled={submitting}
                className="cursor-pointer rounded-full border border-(--border-color) px-4 py-2 text-sm font-semibold text-(--muted) disabled:opacity-50"
              >
                Cancel
              </button>

              <button
                type="submit"
                disabled={submitting || !replyText.trim()}
                className="cursor-pointer rounded-full bg-(--brand) px-5 py-2 text-sm font-semibold text-(--white) disabled:cursor-not-allowed disabled:opacity-50"
              >
                {submitting ? "Sending..." : "Send Reply"}
              </button>

            </div>

          </form>
        </div>
      )}

    </main>
  );
}

export default Reviews;
