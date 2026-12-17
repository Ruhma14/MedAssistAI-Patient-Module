import { Router } from 'express';
import { requireAuth } from '../middleware/authMiddleware.js';
import { submitSymptoms, getSymptomHistory } from '../controllers/symptomController.js';
const router = Router();
router.use(requireAuth);
router.get('/', getSymptomHistory);
router.post('/', submitSymptoms);
export default router;
