import { Router } from 'express';
import {
  calculateTaxPlaceholder,
  createFederalTax,
  createStateTax,
  listFederalTaxes,
  listStateTaxes,
  updateFederalTax,
  updateStateTax
} from '../controllers/taxController';
import { authenticate, requireModule } from '../middlewares/auth';

const router = Router();

router.use(authenticate, requireModule('TAX'));

router.get('/tax/state', listStateTaxes);
router.post('/tax/state', createStateTax);
router.put('/tax/state/:id', updateStateTax);

router.get('/tax/federal', listFederalTaxes);
router.post('/tax/federal', createFederalTax);
router.put('/tax/federal/:id', updateFederalTax);

router.post('/tax/calc', calculateTaxPlaceholder);

export default router;
