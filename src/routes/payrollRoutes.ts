import { Router } from 'express';
import { authenticate, requireModule } from '../middlewares/auth';
import { createRun, getRun, listRuns } from '../controllers/payrollController';

const router = Router();

router.use(authenticate, requireModule('PAYROLL'));

router.post('/payroll/runs', createRun);
router.get('/payroll/runs', listRuns);
router.get('/payroll/runs/:id', getRun);

export default router;
