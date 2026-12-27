import { Router } from 'express';
import {
  createCategory,
  deleteCategory,
  getCategories,
  updateCategory
} from '../controllers/categoryController.js';
import { authenticate } from '../middleware/authenticate.js';
import { authorize } from '../middleware/authorize.js';
import { asyncHandler } from '../utils/asyncHandler.js';

const router = Router();
router.use(authenticate);
router.get('/', asyncHandler(getCategories));
router.post('/', authorize('ADMIN'), asyncHandler(createCategory));
router.put('/:id', authorize('ADMIN'), asyncHandler(updateCategory));
router.delete('/:id', authorize('ADMIN'), asyncHandler(deleteCategory));

export default router;
