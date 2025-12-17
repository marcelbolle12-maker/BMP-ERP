import { Request, Response, NextFunction } from 'express';
import { prisma } from '../db/client';
import { adjustInventory, createBatch } from '../services/inventoryService';

export async function listBatches(_req: Request, res: Response, next: NextFunction) {
  try {
    const batches = await prisma.inventoryBatch.findMany({ include: { product: true } });
    res.json(batches);
  } catch (err) {
    next(err);
  }
}

export async function createInventoryBatch(req: Request, res: Response, next: NextFunction) {
  try {
    const { productId, quantity, costPerUnit, receivedDate } = req.body;
    const batch = await createBatch({ productId, quantity, costPerUnit, receivedDate });
    res.status(201).json(batch);
  } catch (err) {
    next(err);
  }
}

export async function updateInventoryBatch(req: Request, res: Response, next: NextFunction) {
  try {
    const { id } = req.params;
    const { productId, quantity, remainingQuantity, costPerUnit, receivedDate } = req.body;
    const batch = await prisma.inventoryBatch.update({
      where: { id },
      data: {
        productId,
        quantity,
        remainingQuantity,
        costPerUnit,
        receivedDate: receivedDate ? new Date(receivedDate) : undefined
      }
    });
    res.json(batch);
  } catch (err) {
    next(err);
  }
}

export async function deleteInventoryBatch(req: Request, res: Response, next: NextFunction) {
  try {
    const { id } = req.params;
    await prisma.inventoryBatch.delete({ where: { id } });
    res.status(204).send();
  } catch (err) {
    next(err);
  }
}

export async function createAdjustment(req: Request, res: Response, next: NextFunction) {
  try {
    const { batchId, productId, quantityChange, notes } = req.body;
    const movement = await adjustInventory({ batchId, productId, quantityChange, notes });
    res.status(201).json(movement);
  } catch (err) {
    next(err);
  }
}
