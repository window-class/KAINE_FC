import express from 'express';
import {
  createMatch,
  getMatches,
  getMatchById,
  updateMatch,
  deleteMatch,
  getMonthlyReport
} from '../controllers/matchController.js';
import { protect } from '../middleware/auth.js';
import { asyncHandler } from '../middleware/asyncHandler.js';

const router = express.Router();

router.post('/', protect, asyncHandler(createMatch));
router.get('/', protect, asyncHandler(getMatches));
router.get('/report/monthly', protect, asyncHandler(getMonthlyReport));
router.get('/:id', protect, asyncHandler(getMatchById));
router.put('/:id', protect, asyncHandler(updateMatch));
router.delete('/:id', protect, asyncHandler(deleteMatch));

export default router;