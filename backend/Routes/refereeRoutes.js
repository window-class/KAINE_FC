import express from 'express';
import {
  createReferee,
  getReferees,
  getRefereeById,
  updateReferee,
  deleteReferee
} from '../controllers/refereeController.js';
import { asyncHandler } from '../middleware/asyncHandler.js';

const router = express.Router();

router.post('/', asyncHandler(createReferee));
router.get('/', asyncHandler(getReferees));
router.get('/:id', asyncHandler(getRefereeById));
router.put('/:id', asyncHandler(updateReferee));
router.delete('/:id', asyncHandler(deleteReferee));

export default router;