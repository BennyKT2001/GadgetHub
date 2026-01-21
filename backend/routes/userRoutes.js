import express from 'express';
import asyncHandler from '../middleware/asyncHandler.js';
const router = express.Router();
import {authUser, registerUser, logoutUser, getUserProfile, updateUserProfile, getUsers, getUserById, deleteUser, updateUser} from '../controllers/userController.js';


router.route('/').post(registerUser).get(getUsers);
router.post('/login', authUser);
router.post('/logout', logoutUser);

router.route('/profile').get(getUserProfile).put(updateUserProfile);
router.route('/:id').get(getUserById).delete(deleteUser).put(updateUser);

export default router;