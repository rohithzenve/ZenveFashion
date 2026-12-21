import { useState } from "react";
import { Star } from "lucide-react";
import { submitProductReview } from "../../api/reviewSubmitApi";
import useAuth from "../../hooks/useAuth";
import useSubmitAction from "../../hooks/useSubmitAction";
import { getItemOptionLabels } from "../../utils/cartUtils";
import { outlineDarkButton, primaryButton } from "../../utils/uiStyles";
import Modal from "../common/Modal";

const inputClasses =
  "w-full rounded-sm border border-line px-3 py-2.5 text-sm outline-none transition focus:border-forest-900 focus:ring-[3px] focus:ring-gold-400/40";

function WriteReviewModal({ order, item, onClose, onDone }) {
  const { user } = useAuth();
  const [rating, setRating] = useState(0);
  const [hoveredRating, setHoveredRating] = useState(0);
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");
  const [validationError, setValidationError] = useState("");
  const { submit, isSubmitting, errorMessage } = useSubmitAction(onDone);

  const visibleRating = hoveredRating || rating;

  const handleSubmit = () => {
    if (rating === 0) {
      setValidationError("Select a star rating");
      return;
    }
    if (title.trim().length < 3) {
      setValidationError("Add a short review title");
      return;
    }
    if (body.trim().length < 10) {
      setValidationError("Write at least 10 characters in your review");
      return;
    }

    submit(() =>
      submitProductReview({
        orderId: order.orderId,
        productId: item.productId,
        rating,
        title: title.trim(),
        body: body.trim(),
        author: user?.fullName || "Customer",
        city: order.address?.city,
        tag: ["Verified Buyer", ...getItemOptionLabels(item)].join(" · "),
      }),
    );
  };

  return (
    <Modal title="Write a review" onClose={onClose}>
      <div className="mb-5 flex gap-3 bg-ivory p-3">
        <div className="h-16 w-14 shrink-0 overflow-hidden bg-white">
          <img
            src={item.image}
            alt={item.name}
            className="h-full w-full object-cover"
          />
        </div>
        <p className="self-center text-sm font-medium text-forest-900">
          {item.name}
        </p>
      </div>

      <p className="mb-2 text-sm font-medium text-forest-900">Your rating</p>
      <div className="flex gap-1" onMouseLeave={() => setHoveredRating(0)}>
        {[1, 2, 3, 4, 5].map((value) => (
          <button
            key={value}
            type="button"
            aria-label={`${value} star`}
            onMouseEnter={() => setHoveredRating(value)}
            onClick={() => {
              setRating(value);
              setValidationError("");
            }}
          >
            <Star
              size={32}
              className={
                value <= visibleRating
                  ? "fill-gold-400 text-gold-400"
                  : "text-line"
              }
            />
          </button>
        ))}
      </div>

      <label
        htmlFor="reviewTitle"
        className="mb-1.5 mt-5 block text-sm font-medium text-forest-900"
      >
        Review title
      </label>
      <input
        id="reviewTitle"
        type="text"
        value={title}
        onChange={(event) => {
          setTitle(event.target.value);
          setValidationError("");
        }}
        placeholder="Sum it up in a few words"
        className={inputClasses}
      />

      <label
        htmlFor="reviewBody"
        className="mb-1.5 mt-4 block text-sm font-medium text-forest-900"
      >
        Your review
      </label>
      <textarea
        id="reviewBody"
        value={body}
        onChange={(event) => {
          setBody(event.target.value);
          setValidationError("");
        }}
        rows={4}
        placeholder="How was the fit, fabric and finish?"
        className={inputClasses}
      />

      {(validationError || errorMessage) && (
        <p className="mt-2 text-sm text-red-600">
          {validationError || errorMessage}
        </p>
      )}

      <div className="mt-6 grid grid-cols-2 gap-3">
        <button type="button" onClick={onClose} className={outlineDarkButton}>
          Close
        </button>
        <button
          type="button"
          disabled={isSubmitting}
          onClick={handleSubmit}
          className={`${primaryButton} disabled:cursor-not-allowed disabled:opacity-60`}
        >
          {isSubmitting ? "Submitting..." : "Submit review"}
        </button>
      </div>
    </Modal>
  );
}

export default WriteReviewModal;
