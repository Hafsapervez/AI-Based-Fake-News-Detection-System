import React, { useState } from 'react';
import './Feedback.css';

const Feedback = () => {
  const [feedback, setFeedback] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!feedback.trim()) return;

    setIsSubmitting(true);

    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitted(true);
      setFeedback('');
    }, 1000);
  };

  return (
    <div className="feedback-wrapper">
      {!submitted && (
        <div className="feedback-box">
          <h4> Was this verdict helpful?</h4>
          <form onSubmit={handleSubmit}>
            <textarea
              placeholder="Let us know your thoughts..."
              value={feedback}
              onChange={(e) => setFeedback(e.target.value)}
              disabled={isSubmitting}
            />
            <button
              type="submit"
              className={`submit-button ${isSubmitting ? 'loading' : ''}`}
              disabled={!feedback.trim() || isSubmitting}
            >
              {isSubmitting ? 'Submitting...' : 'Submit'}
            </button>
          </form>
        </div>
      )}

      {submitted && (
        <div className="feedback-box">
          <p className="thank-you">✅ Thank you for your feedback!</p>
        </div>
      )}
    </div>
  );
};

export default Feedback;


