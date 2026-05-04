import express from 'express';
import {
  createAdversary,
  getAdversaries,
  getAdversaryById,
  updateAdversary,
  deleteAdversary
} from '../controllers/adversaryController.js';
import { asyncHandler } from '../middleware/asyncHandler.js';

const router = express.Router();

router.post('/', asyncHandler(createAdversary));
router.get('/', asyncHandler(getAdversaries));
router.get('/:id', asyncHandler(getAdversaryById));
router.put('/:id', asyncHandler(updateAdversary));
router.delete('/:id', asyncHandler(deleteAdversary));

export default router;