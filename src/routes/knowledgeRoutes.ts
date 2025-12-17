import { Router } from 'express';
import {
  createKnowHow,
  createSupportExample,
  deleteKnowHow,
  deleteSupportExample,
  listKnowHow,
  listSupportExamples,
  searchKnowledge,
  updateKnowHow,
  updateSupportExample
} from '../controllers/knowledgeController';
import { authenticate, requireModule } from '../middlewares/auth';

const router = Router();

router.use(authenticate, requireModule('KB'));

router.get('/kb/support', listSupportExamples);
router.post('/kb/support', createSupportExample);
router.put('/kb/support/:id', updateSupportExample);
router.delete('/kb/support/:id', deleteSupportExample);

router.get('/kb/knowhow', listKnowHow);
router.post('/kb/knowhow', createKnowHow);
router.put('/kb/knowhow/:id', updateKnowHow);
router.delete('/kb/knowhow/:id', deleteKnowHow);

router.get('/kb/search', searchKnowledge);

export default router;
