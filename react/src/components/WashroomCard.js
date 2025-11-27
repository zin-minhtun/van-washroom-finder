import { useState } from 'react';
import ReviewModal from './ReviewModal.js';

const WashroomCard = ({ washroom }) => {
    const [showModal, setShowModal] = useState(false);

    return (
        <>
            <div className="washroom-card">
                <div className="washroom-header">
                    <h3>{washroom.park_name}</h3>
                    {washroom.wheelchair_access === 'Yes' && (
                        <span className="badge" title="Wheelchair accessible.">W/C Accessible</span>
                    )}
                </div>
                <div className="washroom-details">
                    <p><strong>Type:</strong> {washroom.type}</p>
                    <p><strong>Area:</strong> {washroom.local_area}</p>
                    {washroom.location && (
                        <p><strong>Location:</strong> {washroom.location}</p>
                    )}
                    {washroom.summer_hours && (
                        <p className="hours">
                            <strong>Summer Hours:</strong> 
                            <span className="hours-text">{washroom.summer_hours}</span>
                        </p>
                    )}
                    {washroom.winter_hours && (
                        <p className="hours">
                            <strong>Winter Hours:</strong> 
                            <span className="hours-text">{washroom.winter_hours}</span>
                        </p>
                    )}
                    {washroom.note && (
                        <p className="note"><strong>Note:</strong> {washroom.note}</p>
                    )}
                </div>
                
                <div className="reviews-toggle">
                    <button 
                        className="toggle-reviews-button"
                        onClick={() => setShowModal(true)}
                    >
                        View Reviews
                    </button>
                </div>
            </div>
            
            <ReviewModal 
                washroom={washroom} 
                isOpen={showModal} 
                onClose={() => setShowModal(false)} 
            />
        </>
    );
};

export default WashroomCard;
