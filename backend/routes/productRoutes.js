import express from 'express';
const router = express.Router();
// import asyncHandler from '../middleware/asyncHandler.js';
// import Product from '../models/productModel.js';
import { getProducts, getProductById } from '../controllers/productController.js';


//@ route   GET /api/products
//@ desc    Fetch all products
//@ access  Public
router.get('/', getProducts);

//@ route   GET /api/products/:id
//@ desc    Fetch single product
//@ access  Public
router.get('/:id', getProductById);

export default router;
