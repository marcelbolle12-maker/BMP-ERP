import { Router } from 'express';
import {
  addInsurance,
  addRate,
  createEmployee,
  deleteEmployee,
  listEmployees,
  listInsurance,
  listRates,
  updateEmployee
} from '../controllers/employeeController';
import { authenticate, requireModule } from '../middlewares/auth';

const router = Router();

router.use(authenticate, requireModule('EMPLOYEE'));

router.get('/employees', listEmployees);
router.post('/employees', createEmployee);
router.put('/employees/:id', updateEmployee);
router.delete('/employees/:id', deleteEmployee);
router.get('/employees/:id/rates', listRates);
router.post('/employees/:id/rates', addRate);
router.get('/employees/:id/insurance', listInsurance);
router.post('/employees/:id/insurance', addInsurance);

export default router;
