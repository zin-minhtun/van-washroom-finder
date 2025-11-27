import express from 'express';
import * as washroomController from '../controllers/washroomController.js';

const router = express.Router();

router.get('/', washroomController.getWashrooms);

export default router;

