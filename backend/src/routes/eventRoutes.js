import { Router } from 'express';
import * as eventController from '../controllers/eventController.js';
import * as bookingController from '../controllers/bookingController.js';
import { authenticate, authorize } from '../middleware/auth.js';

const router = Router();
router.get('/', eventController.list);
router.get('/search', eventController.search);
router.get('/:id', eventController.get);
router.use(authenticate);
router.post('/', authorize('admin'), eventController.create);
router.put('/:id', authorize('admin'), eventController.update);
router.delete('/:id', authorize('admin'), eventController.remove);
router.post('/:id/add-seats', authorize('admin'), eventController.addSeats);
router.post('/:id/book', bookingController.book);
export default router;

