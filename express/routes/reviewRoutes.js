import express from 'express';
import * as reviewController from '../controllers/reviewController.js';
import { 
    validateCreateReview, 
    validateGetReviews, 
    validateUpdateReview,
    validatePutReview 
} from '../middleware/validateReview.js';

const router = express.Router();

router.get('/washrooms/:washroom_id', validateGetReviews, reviewController.getReviews);
router.get('/:id', reviewController.getReviewById);
router.post('/', validateCreateReview, reviewController.createReview);
router.patch('/:id', validateUpdateReview, reviewController.updateReview);
router.put('/:id', validatePutReview, reviewController.updateReview);

export default router;

