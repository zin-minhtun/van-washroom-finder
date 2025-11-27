import { useState, useEffect } from 'react';
import ReviewForm from './ReviewForm.js';
import ReviewList from './ReviewList.js';

const ReviewModal = ({ washroom, isOpen, onClose }) => {
    const [refreshKey, setRefreshKey] = useState(0);

    const handleReviewSubmitted = () => {
        // trigger refresh of review list
        setRefreshKey(prev => prev + 1);
    };

    useEffect(() => {
        const handleEscape = (e) => {
            if (e.key === 'Escape' && isOpen) {
                onClose();
            }
        };

        if (isOpen) {
            document.addEventListener('keydown', handleEscape);
            // prevent body scroll when modal is open
            document.body.style.overflow = 'hidden';
        }

        return () => {
            document.removeEventListener('keydown', handleEscape);
            document.body.style.overflow = 'unset';
        };
    }, [isOpen, onClose]);

    if (!isOpen) return null;

    return (
        <div className="modal-overlay" onClick={onClose}>
            <div className="modal-content" onClick={(e) => e.stopPropagation()}>
                <div className="modal-header">
                    <h2>Reviews - {washroom.park_name}</h2>
                    <button className="modal-close-button" onClick={onClose} aria-label="Close">
                        ×
                    </button>
                </div>
                <div className="modal-body">
                    <ReviewList washroomId={washroom.id} refreshKey={refreshKey} />
                    <ReviewForm 
                        washroomId={washroom.id} 
                        onReviewSubmitted={handleReviewSubmitted}
                    />
                </div>
            </div>
        </div>
    );
};

export default ReviewModal;

