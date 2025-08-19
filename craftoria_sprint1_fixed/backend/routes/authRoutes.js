import { Router } from 'express';
import { requestReset, verifyOtp, setPassword } from '../controllers/authController.js';

const router = Router();

// POST /auth/request-reset   { email }
router.post('/request-reset', requestReset);

// POST /auth/verify-otp      { email, code }
router.post('/verify-otp', verifyOtp);

// POST /auth/set-password    { email, resetToken, newPassword }
router.post('/set-password', setPassword);

export default router;

