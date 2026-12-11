import { Router } from 'express';
import * as bookingController from '../controllers/bookingController.js';
import { authenticate } from '../middleware/auth.js';

const router = Router();
router.use(authenticate);
router.get('/me', bookingController.mine);
router.post('/:id/cancel', bookingController.cancel);
export default router;

