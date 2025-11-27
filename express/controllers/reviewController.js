import * as reviewModel from '../models/ReviewModel.js';

export const createReview = async (req, res) => {
    try {
        // Use validated data from middleware
        const review = reviewModel.create(req.validatedData);
        
        res.status(201).json({
            success: true,
            data: review
        });
    } catch (error) {
        res.status(500).json({ 
            success: false,
            error: error.message 
        });
    }
};

export const getReviews = async (req, res) => {
    try {
        // Use validated washroom ID from middleware
        const reviews = reviewModel.findByWashroomId(req.validatedWashroomId);
        
        res.status(200).json({
            success: true,
            data: reviews
        });
    } catch (error) {
        res.status(500).json({ 
            success: false,
            error: error.message 
        });
    }
};

export const updateReview = async (req, res) => {
    try {
        const review = reviewModel.update(req.validatedReviewId, req.validatedUpdateData);
        
        if (!review) {
            return res.status(404).json({
                success: false,
                error: 'Review not found'
            });
        }
        
        res.status(200).json({
            success: true,
            data: review
        });
    } catch (error) {
        res.status(500).json({ 
            success: false,
            error: error.message 
        });
    }
};

export const getReviewById = async (req, res) => {
    try {
        const { id } = req.params;
        const reviewId = parseInt(id);
        
        if (isNaN(reviewId)) {
            return res.status(400).json({
                success: false,
                error: 'Invalid review ID'
            });
        }
        
        const review = reviewModel.findById(reviewId);
        
        if (!review) {
            return res.status(404).json({
                success: false,
                error: 'Review not found'
            });
        }
        
        res.status(200).json({
            success: true,
            data: review
        });
    } catch (error) {
        res.status(500).json({ 
            success: false,
            error: error.message 
        });
    }
};

