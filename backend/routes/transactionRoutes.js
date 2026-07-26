// routes/transactionRoutes.js
import express from 'express';
import {
  createTransaction,
  getTransactions,
} from '../controller/transactionController.js';
import { protect } from '../middleware/authMiddleware.js';

const router = express.Router();

router.route('/')
  .get(protect, getTransactions)
  .post(protect, createTransaction);

export default router;