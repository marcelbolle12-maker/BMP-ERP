import { Router } from 'express';
import authRoutes from './authRoutes';
import userRoutes from './userRoutes';
import employeeRoutes from './employeeRoutes';
import taxRoutes from './taxRoutes';
import timeRoutes from './timeRoutes';
import payrollRoutes from './payrollRoutes';
import productRoutes from './productRoutes';
import inventoryRoutes from './inventoryRoutes';
import salesRoutes from './salesRoutes';
import costRoutes from './costRoutes';
import knowledgeRoutes from './knowledgeRoutes';

const router = Router();

router.use('/auth', authRoutes);
router.use('/admin', userRoutes);
router.use(employeeRoutes);
router.use(taxRoutes);
router.use(timeRoutes);
router.use(payrollRoutes);
router.use(productRoutes);
router.use(inventoryRoutes);
router.use(salesRoutes);
router.use(costRoutes);
router.use(knowledgeRoutes);

export default router;
