import { Router } from 'express';
import {
  approveTimeEntry,
  createTimeEntry,
  deleteTimeEntry,
  listTimeEntries,
  updateTimeEntry
} from '../controllers/timeController';
import { authenticate, requireModule } from '../middlewares/auth';

const router = Router();

router.use(authenticate, requireModule('TIME'));

router.get('/time-entries', listTimeEntries);
router.post('/time-entries', createTimeEntry);
router.put('/time-entries/:id', updateTimeEntry);
router.delete('/time-entries/:id', deleteTimeEntry);
router.post('/time-entries/:id/approve', approveTimeEntry);

export default router;
