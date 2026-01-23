import express from 'express';
import asyncHandler from '../middleware/asyncHandler.js';
const router = express.Router();
import {authUser, registerUser, logoutUser, getUserProfile, updateUserProfile, getUsers, getUserById, deleteUser, updateUser} from '../controllers/userController.js';
import { admin, protect } from '../middleware/authMiddleware.js';


router.route('/').post(registerUser).get(protect, admin,getUsers);
router.post('/auth', authUser);
router.post('/logout', logoutUser);

router.route('/profile').get(protect, getUserProfile).put(protect, updateUserProfile);
router.route('/:id').get(getUserById).delete(protect, admin, deleteUser).put(protect, admin, updateUser);

export default router;