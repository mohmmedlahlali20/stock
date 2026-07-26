// routes/categoryRoutes.js
import express from 'express';
import {
  getCategories,
  createCategory,
  deleteCategory,
} from '../controller/categoryController.js';
import { protect, admin } from '../middleware/authMiddleware.js';

const router = express.Router();

router.route('/')
  .get(protect, getCategories)
  .post(protect, admin, createCategory);

router.route('/:id')
  .delete(protect, admin, deleteCategory);

export default router;