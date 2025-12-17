import { Router } from 'express';
import {
  createSaleHandler,
  deleteSaleHandler,
  getSaleHandler,
  listSalesHandler
} from '../controllers/salesController';
import { authenticate, requireModule } from '../middlewares/auth';

const router = Router();

router.use(authenticate, requireModule('SALES'));

router.post('/sales', createSaleHandler);
router.get('/sales', listSalesHandler);
router.get('/sales/:id', getSaleHandler);
router.delete('/sales/:id', deleteSaleHandler);

export default router;
