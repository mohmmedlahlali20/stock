// routes/logRoutes.js
import express from 'express';
import { getAdminLogs } from '../controller/logController.js';
import { protect, admin } from '../middleware/authMiddleware.js';

const router = express.Router();

router.get('/', protect, admin, getAdminLogs);

export default router;