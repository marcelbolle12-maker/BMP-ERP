import { Router } from 'express';
import { createUser, listUsers, updateUserModules } from '../controllers/userController';
import { authenticate, requireModule } from '../middlewares/auth';

const router = Router();

router.use(authenticate, requireModule('USERS'));

router.get('/users', listUsers);
router.post('/users', createUser);
router.put('/users/:id/modules', updateUserModules);

export default router;
