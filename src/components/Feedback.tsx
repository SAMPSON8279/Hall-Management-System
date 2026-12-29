import './Feedback.css';
import { MessageSquare, Star } from 'lucide-react';

export function Feedback() {
  return (
    <div className="feedback-section">
      <div className="section-heading">
        <MessageSquare size={22} />
        <h3>Feedback</h3>
      </div>

      <p className="feedback-description">
        How was your complaint handled? Share your experience with us.
      </p>

      <div className="feedback-rating">
        <span>Rate your experience</span>

        <div className="rating-stars">
          {[1, 2, 3, 4, 5].map((star) => (
            <Star key={star} size={24} />
          ))}
        </div>
      </div>

      <textarea
        className="feedback-input"
        placeholder="Write your feedback here..."
        rows={4}
      />

      <button className="feedback-submit">
        Submit Feedback
      </button>
    </div>
  );
}