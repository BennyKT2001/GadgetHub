import express from 'express';
const router = express.Router();
// import asyncHandler from '../middleware/asyncHandler.js';
// import Product from '../models/productModel.js';
import { getProducts, getProductById, createProduct, updateProduct } from '../controllers/productController.js';
import { protect, admin } from '../middleware/authMiddleware.js';


//@ route   GET /api/products
//@ desc    Fetch all products
//@ access  Public
router.get('/', getProducts);

//@ route   GET /api/products/:id
//@ desc    Fetch single product
//@ access  Public
router.get('/:id', getProductById);


//@ route   POST /api/products
//@ desc    Create a product
//@ access  Private/Admin
router.post('/', protect, admin, createProduct);


//@ route   PUT /api/products/:id
//@ desc    Update a product
//@ access  Private/Admin
router.put('/:id', protect, admin, updateProduct);

export default router;
