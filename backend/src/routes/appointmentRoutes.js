import { Router } from 'express';
import { createAppointment, getMyAppointments, cancelAppointment } from '../controllers/appointmentController.js';
import { requireAuth } from '../middleware/authMiddleware.js';
const router = Router();
router.use(requireAuth);
router.get('/', getMyAppointments);
router.post('/', createAppointment);
router.patch('/:id/cancel', cancelAppointment);
export default router;