import express from 'express';
import * as areaController from '../controllers/areaController.js';
import * as washroomController from '../controllers/washroomController.js';
import * as reviewController from '../controllers/reviewController.js';
import { 
    validateCreateReview, 
    validateGetReviews
} from '../middleware/validateReview.js';

const router = express.Router();

router.get('/areas', areaController.getAreas);
router.get('/washrooms', washroomController.getWashrooms);
router.get('/reviews/washrooms/:washroom_id', validateGetReviews, reviewController.getReviews);
router.post('/reviews', validateCreateReview, reviewController.createReview);

export default router;

