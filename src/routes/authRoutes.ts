import { Router } from 'express';
import { handleLogin, handleMe } from '../controllers/authController';
import { authenticate } from '../middlewares/auth';

const router = Router();

router.post('/login', handleLogin);
router.get('/me', authenticate, handleMe);

export default router;
