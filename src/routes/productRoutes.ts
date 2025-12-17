import { Router } from 'express';
import {
  createProduct,
  deleteProduct,
  listProducts,
  updateProduct
} from '../controllers/productController';
import { authenticate, requireModule } from '../middlewares/auth';

const router = Router();

router.use(authenticate, requireModule('PRODUCT'));

router.get('/products', listProducts);
router.post('/products', createProduct);
router.put('/products/:id', updateProduct);
router.delete('/products/:id', deleteProduct);

export default router;
