import express from 'express';
import * as areaController from '../controllers/areaController.js';

const router = express.Router();

router.get('/', areaController.getAreas);

export default router;

