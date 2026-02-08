import express from 'express';
const router = express.Router();
// import asyncHandler from '../middleware/asyncHandler.js';
// import Product from '../models/productModel.js';
import { getProducts, getProductById, createProduct, updateProduct, deleteProduct, createProductReview, getTopProducts } from '../controllers/productController.js';
import { protect, admin } from '../middleware/authMiddleware.js';


//@ route   GET /api/products
//@ desc    Fetch all products
//@ access  Public
router.get('/', getProducts);


//@ route   GET /api/products/top
//@ desc    Fetch top rated products
//@ access  Public
router.get('/top', getTopProducts);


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


//@ route   DELETE /api/products/:id
//@ desc    Delete a product
//@ access  Private/Admin
router.delete('/:id', protect, admin, deleteProduct);



//@ route   POST /api/products/:id/reviews
//@ desc    Create a review
//@ access  Private
router.post('/:id/reviews', protect, createProductReview);

export default router;
