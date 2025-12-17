import { Router } from 'express';
import {
  createAdjustment,
  createInventoryBatch,
  deleteInventoryBatch,
  listBatches,
  updateInventoryBatch
} from '../controllers/inventoryController';
import { authenticate, requireModule } from '../middlewares/auth';

const router = Router();

router.use(authenticate, requireModule('INVENTORY'));

router.get('/inventory/batches', listBatches);
router.post('/inventory/batches', createInventoryBatch);
router.put('/inventory/batches/:id', updateInventoryBatch);
router.delete('/inventory/batches/:id', deleteInventoryBatch);

router.post('/inventory/adjustments', createAdjustment);

export default router;
