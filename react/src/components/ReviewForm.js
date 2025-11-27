import { useState } from 'react';

const ReviewForm = ({ washroomId, onReviewSubmitted }) => {
    const [formData, setFormData] = useState({
        author_name: '',
        rating: 5,
        comment: ''
    });
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const [success, setSuccess] = useState(false);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: name === 'rating' ? parseInt(value) : value
        }));
        // clear error when user starts typing
        if (error) setError('');
        if (success) setSuccess(false);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError('');
        setSuccess(false);

        try {
            const response = await fetch('/reviews', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({
                    washroom_id: washroomId,
                    ...formData
                })
            });

            const data = await response.json();

            if (!response.ok || !data.success) {
                throw new Error(data.error || 'Failed to submit review');
            }

            // success
            setSuccess(true);
            setFormData({
                author_name: '',
                rating: 5,
                comment: ''
            });

            // notify parent component to refresh reviews
            if (onReviewSubmitted) {
                onReviewSubmitted();
            }

            // clear success message after 3 seconds
            setTimeout(() => {
                setSuccess(false);
            }, 3000);
        } catch (err) {
            setError(err.message || 'An error occurred while submitting your review');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="review-form-container">
            <h4>Write a Review</h4>
            <form onSubmit={handleSubmit} className="review-form">
                <div className="form-group">
                    <label htmlFor="author_name">Your Name:</label>
                    <input
                        type="text"
                        id="author_name"
                        name="author_name"
                        value={formData.author_name}
                        onChange={handleChange}
                        required
                        disabled={loading}
                        placeholder="Enter your name"
                    />
                </div>

                <div className="form-group">
                    <label htmlFor="rating">Rating:</label>
                    <select
                        id="rating"
                        name="rating"
                        value={formData.rating}
                        onChange={handleChange}
                        required
                        disabled={loading}
                    >
                        <option value={5}>5 - Excellent</option>
                        <option value={4}>4 - Very Good</option>
                        <option value={3}>3 - Good</option>
                        <option value={2}>2 - Fair</option>
                        <option value={1}>1 - Poor</option>
                    </select>
                </div>

                <div className="form-group">
                    <label htmlFor="comment">Comment:</label>
                    <textarea
                        id="comment"
                        name="comment"
                        value={formData.comment}
                        onChange={handleChange}
                        required
                        disabled={loading}
                        rows="4"
                        placeholder="Share your experience..."
                    />
                </div>

                {error && (
                    <div className="message error-message" role="alert">
                        <span className="message-icon">⚠️</span>
                        {error}
                    </div>
                )}

                {success && (
                    <div className="message success-message" role="alert">
                        <span className="message-icon">✓</span>
                        Review submitted successfully!
                    </div>
                )}

                <button 
                    type="submit" 
                    className="submit-button"
                    disabled={loading}
                >
                    {loading ? (
                        <>
                            <span className="spinner"></span>
                            Submitting...
                        </>
                    ) : (
                        'Submit Review'
                    )}
                </button>
            </form>
        </div>
    );
};

export default ReviewForm;

