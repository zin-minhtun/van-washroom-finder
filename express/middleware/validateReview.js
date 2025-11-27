export const validateCreateReview = (req, res, next) => {
    const { washroom_id, author_name, rating, comment } = req.body;
    
    // Check if all required fields are present
    if (!washroom_id || !author_name || !rating || !comment) {
        return res.status(400).json({ 
            success: false,
            error: 'All fields are required' 
        });
    }
    
    // Validate rating is a number and within range
    const ratingNum = typeof rating === 'string' ? parseInt(rating) : rating;
    if (isNaN(ratingNum) || ratingNum < 1 || ratingNum > 5) {
        return res.status(400).json({ 
            success: false,
            error: 'Rating must be a number between 1 and 5' 
        });
    }
    
    // Validate that author_name and comment are not empty after trimming
    if (typeof author_name !== 'string' || author_name.trim().length === 0) {
        return res.status(400).json({ 
            success: false,
            error: 'Author name cannot be empty' 
        });
    }
    
    if (typeof comment !== 'string' || comment.trim().length === 0) {
        return res.status(400).json({ 
            success: false,
            error: 'Comment cannot be empty' 
        });
    }
    
    // Sanitize and attach validated data to request
    req.validatedData = {
        washroom_id: parseInt(washroom_id),
        author_name: author_name.trim(),
        rating: ratingNum,
        comment: comment.trim()
    };
    
    next();
};

export const validateGetReviews = (req, res, next) => {
    const { washroom_id } = req.params;
    
    if (!washroom_id) {
        return res.status(400).json({ 
            success: false,
            error: 'Washroom ID is required' 
        });
    }
    
    const washroomIdNum = parseInt(washroom_id);
    if (isNaN(washroomIdNum)) {
        return res.status(400).json({ 
            success: false,
            error: 'Washroom ID must be a valid number' 
        });
    }
    
    req.validatedWashroomId = washroomIdNum;
    next();
};

export const validateUpdateReview = (req, res, next) => {
    const { author_name, rating, comment } = req.body;
    const { id } = req.params;
    
    // Check if review ID is valid
    const reviewIdNum = parseInt(id);
    if (isNaN(reviewIdNum)) {
        return res.status(400).json({ 
            success: false,
            error: 'Review ID must be a valid number' 
        });
    }
    
    // For PATCH, at least one field must be provided
    // For PUT, all fields are required (handled separately)
    const hasFields = author_name !== undefined || rating !== undefined || comment !== undefined;
    
    if (!hasFields) {
        return res.status(400).json({ 
            success: false,
            error: 'At least one field (author_name, rating, or comment) must be provided' 
        });
    }
    
    const updateData = {};
    
    // Validate and sanitize provided fields
    if (author_name !== undefined) {
        if (typeof author_name !== 'string' || author_name.trim().length === 0) {
            return res.status(400).json({ 
                success: false,
                error: 'Author name cannot be empty' 
            });
        }
        updateData.author_name = author_name.trim();
    }
    
    if (rating !== undefined) {
        const ratingNum = typeof rating === 'string' ? parseInt(rating) : rating;
        if (isNaN(ratingNum) || ratingNum < 1 || ratingNum > 5) {
            return res.status(400).json({ 
                success: false,
                error: 'Rating must be a number between 1 and 5' 
            });
        }
        updateData.rating = ratingNum;
    }
    
    if (comment !== undefined) {
        if (typeof comment !== 'string' || comment.trim().length === 0) {
            return res.status(400).json({ 
                success: false,
                error: 'Comment cannot be empty' 
            });
        }
        updateData.comment = comment.trim();
    }
    
    req.validatedReviewId = reviewIdNum;
    req.validatedUpdateData = updateData;
    next();
};

export const validatePutReview = (req, res, next) => {
    const { author_name, rating, comment } = req.body;
    const { id } = req.params;
    
    // Check if review ID is valid
    const reviewIdNum = parseInt(id);
    if (isNaN(reviewIdNum)) {
        return res.status(400).json({ 
            success: false,
            error: 'Review ID must be a valid number' 
        });
    }
    
    // For PUT, all fields are required
    if (!author_name || rating === undefined || !comment) {
        return res.status(400).json({ 
            success: false,
            error: 'All fields (author_name, rating, comment) are required' 
        });
    }
    
    // Validate rating
    const ratingNum = typeof rating === 'string' ? parseInt(rating) : rating;
    if (isNaN(ratingNum) || ratingNum < 1 || ratingNum > 5) {
        return res.status(400).json({ 
            success: false,
            error: 'Rating must be a number between 1 and 5' 
        });
    }
    
    // Validate strings
    if (typeof author_name !== 'string' || author_name.trim().length === 0) {
        return res.status(400).json({ 
            success: false,
            error: 'Author name cannot be empty' 
        });
    }
    
    if (typeof comment !== 'string' || comment.trim().length === 0) {
        return res.status(400).json({ 
            success: false,
            error: 'Comment cannot be empty' 
        });
    }
    
    req.validatedReviewId = reviewIdNum;
    req.validatedUpdateData = {
        author_name: author_name.trim(),
        rating: ratingNum,
        comment: comment.trim()
    };
    next();
};

