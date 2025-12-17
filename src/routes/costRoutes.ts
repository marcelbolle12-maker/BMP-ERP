import { Router } from 'express';
import {
  createCost,
  createCostCategory,
  deleteCost,
  deleteCostCategory,
  listCostCategories,
  listCosts,
  updateCost,
  updateCostCategory
} from '../controllers/costController';
import { authenticate, requireModule } from '../middlewares/auth';

const router = Router();

router.use(authenticate, requireModule('COST'));

router.get('/cost-categories', listCostCategories);
router.post('/cost-categories', createCostCategory);
router.put('/cost-categories/:id', updateCostCategory);
router.delete('/cost-categories/:id', deleteCostCategory);

router.get('/costs', listCosts);
router.post('/costs', createCost);
router.put('/costs/:id', updateCost);
router.delete('/costs/:id', deleteCost);

export default router;
