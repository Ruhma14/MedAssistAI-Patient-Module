import { Router } from 'express';
import { getMyProfile, updateMyProfile } from '../controllers/patientController.js';
import { requireAuth } from '../middleware/authMiddleware.js';
const router = Router();
router.use(requireAuth);
router.get('/me', getMyProfile);
router.patch('/me', updateMyProfile);
export default router;