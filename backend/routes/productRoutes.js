import express from 'express';
import {
    createProduct,
    deleteProduct,
    getProducts,
    updateProduct
} from '../controller/productController.js';
import { protect, admin } from '../middleware/authMiddleware.js';
const router = express.Router()

router.route('/')
    .get(protect, getProducts)
    .post(protect, admin, createProduct)

router.route('/:id')
    .put(protect, admin, updateProduct)
    .delete(protect, admin, deleteProduct)


export default router