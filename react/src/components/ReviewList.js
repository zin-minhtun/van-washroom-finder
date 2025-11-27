import { useState, useEffect } from 'react';

const ReviewList = ({ washroomId, refreshKey }) => {
    const [reviews, setReviews] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    const fetchReviews = async () => {
        setLoading(true);
        setError('');
        try {
            const response = await fetch(`/reviews/washrooms/${washroomId}`);
            const data = await response.json();

            if (!response.ok || !data.success) {
                throw new Error(data.error || 'Failed to load reviews');
            }

            setReviews(Array.isArray(data.data) ? data.data : []);
        } catch (err) {
            setError(err.message || 'An error occurred while loading reviews');
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        if (washroomId) {
            fetchReviews();
        }
    }, [washroomId, refreshKey]);

    const formatDate = (dateString) => {
        const date = new Date(dateString);
        return date.toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'short',
            day: 'numeric'
        });
    };

    const renderStars = (rating) => {
        return '★'.repeat(rating) + '☆'.repeat(5 - rating);
    };

    if (loading) {
        return (
            <div className="reviews-section">
                <h4>Reviews</h4>
                <div className="loading-reviews">Loading reviews...</div>
            </div>
        );
    }

    if (error) {
        return (
            <div className="reviews-section">
                <h4>Reviews</h4>
                <div className="error-reviews" role="alert">
                    ⚠️ {error}
                </div>
            </div>
        );
    }

    return (
        <div className="reviews-section">
            <h4>Reviews ({reviews.length})</h4>
            {reviews.length === 0 ? (
                <div className="no-reviews">No reviews yet. Be the first to review!</div>
            ) : (
                <div className="reviews-list">
                    {reviews.map(review => (
                        <div key={review.id} className="review-item">
                            <div className="review-header">
                                <div className="review-author">{review.author_name}</div>
                                <div className="review-date">{formatDate(review.created_at)}</div>
                            </div>
                            <div className="review-rating" aria-label={`Rating: ${review.rating} out of 5`}>
                                {renderStars(review.rating)}
                            </div>
                            <div className="review-comment">{review.comment}</div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};

export default ReviewList;

