import express from 'express';
import { getUserProfile, updateUserProfile } from '../controllers/profileController.js';
import { verifyToken } from '../middlewares/authMiddleware.js';

const router = express.Router();

// All routes require authentication
router.use(verifyToken);

// Profile routes
router.get('/profile', getUserProfile);
router.put('/profile', updateUserProfile);

export default router;
