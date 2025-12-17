import { Prisma } from '@prisma/client';
import { prisma } from '../db/client';
import { HttpError } from '../middlewares/error';

type Tx = Prisma.TransactionClient;

// Creates a new purchase batch and sets remainingQuantity to the initial quantity.
export async function createBatch(data: {
  productId: string;
  quantity: number;
  costPerUnit: number;
  receivedDate: string;
}) {
  return prisma.inventoryBatch.create({
    data: {
      productId: data.productId,
      quantity: data.quantity,
      remainingQuantity: data.quantity,
      costPerUnit: data.costPerUnit,
      receivedDate: new Date(data.receivedDate)
    }
  });
}

// Generic adjustment (e.g., correction) that optionally targets a specific batch.
// Positive quantityChange increases stock; negative decreases it.
export async function adjustInventory(data: {
  batchId?: string;
  productId: string;
  quantityChange: number;
  notes?: string;
}) {
  return prisma.$transaction(async (tx) => {
    let batchId = data.batchId;
    if (batchId) {
      const batch = await tx.inventoryBatch.findUnique({ where: { id: batchId } });
      if (!batch) {
        throw new HttpError(404, 'Batch not found');
      }
      await tx.inventoryBatch.update({
        where: { id: batchId },
        data: { remainingQuantity: batch.remainingQuantity + data.quantityChange }
      });
    }

    const movement = await tx.inventoryMovement.create({
      data: {
        batchId,
        productId: data.productId,
        quantityChange: data.quantityChange,
        type: 'ADJUSTMENT',
        notes: data.notes
      }
    });
    return movement;
  });
}

// FIFO deduction: walks batches by receivedDate and reduces remainingQuantity until
// the requested quantity is fulfilled. Throws when stock is insufficient.
export async function fifoDeduct(
  productId: string,
  quantity: number,
  referenceId: string,
  client: Tx = prisma
) {
  let remaining = quantity;
  const batches = await client.inventoryBatch.findMany({
    where: { productId, remainingQuantity: { gt: 0 } },
    orderBy: [{ receivedDate: 'asc' }, { createdAt: 'asc' }]
  });

  const movements = [];
  for (const batch of batches) {
    if (remaining <= 0) break;
    const consume = Math.min(batch.remainingQuantity, remaining);
    await client.inventoryBatch.update({
      where: { id: batch.id },
      data: { remainingQuantity: batch.remainingQuantity - consume }
    });
    const movement = await client.inventoryMovement.create({
      data: {
        batchId: batch.id,
        productId,
        quantityChange: -consume,
        type: 'SALE',
        referenceId
      }
    });
    movements.push(movement);
    remaining -= consume;
  }

  if (remaining > 0) {
    throw new HttpError(400, 'Insufficient inventory for FIFO deduction');
  }

  return movements;
}

// Reverts SALE movements for a given reference (sale ID) and restores batch stock.
export async function rollbackSaleMovements(referenceId: string, client: Tx = prisma) {
  const movements = await client.inventoryMovement.findMany({
    where: { referenceId, type: 'SALE' }
  });

  for (const move of movements) {
    if (move.batchId) {
      const batch = await client.inventoryBatch.findUnique({ where: { id: move.batchId } });
      if (batch) {
        await client.inventoryBatch.update({
          where: { id: move.batchId },
          data: { remainingQuantity: batch.remainingQuantity - move.quantityChange }
        });
      }
    }
    await client.inventoryMovement.create({
      data: {
        batchId: move.batchId,
        productId: move.productId,
        quantityChange: -move.quantityChange,
        type: 'ROLLBACK',
        referenceId
      }
    });
  }

  await client.inventoryMovement.deleteMany({ where: { referenceId, type: 'SALE' } });
}
