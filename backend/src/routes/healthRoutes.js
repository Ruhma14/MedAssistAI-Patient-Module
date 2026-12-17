import { Router } from 'express';
import { createHealthRecord, getMyHealthRecords } from '../controllers/healthController.js';
import { requireAuth } from '../middleware/authMiddleware.js';
const router = Router();
router.use(requireAuth);
router.get('/', getMyHealthRecords);
router.post('/', createHealthRecord);
export default router;