import { fifoDeduct, rollbackSaleMovements } from '../src/services/inventoryService';
import { HttpError } from '../src/middlewares/error';

// Lightweight Prisma transaction client mock
const makeTx = () => {
  const batches: any[] = [];
  const movements: any[] = [];

  const tx: any = {
    inventoryBatch: {
      findMany: jest.fn(async () => batches),
      findUnique: jest.fn(async ({ where: { id } }: any) => batches.find((b) => b.id === id)),
      update: jest.fn(async ({ where: { id }, data }: any) => {
        const idx = batches.findIndex((b) => b.id === id);
        if (idx >= 0) {
          batches[idx] = { ...batches[idx], ...data };
          return batches[idx];
        }
        throw new Error('Batch not found');
      })
    },
    inventoryMovement: {
      create: jest.fn(async ({ data }: any) => {
        movements.push({ id: `mov-${movements.length}`, ...data });
        return movements[movements.length - 1];
      }),
      findMany: jest.fn(async ({ where: { referenceId, type } }: any) =>
        movements.filter((m) => m.referenceId === referenceId && m.type === type)
      ),
      deleteMany: jest.fn(async ({ where: { referenceId, type } }: any) => {
        for (let i = movements.length - 1; i >= 0; i--) {
          if (movements[i].referenceId === referenceId && movements[i].type === type) {
            movements.splice(i, 1);
          }
        }
      })
    }
  };

  return { tx, batches, movements };
};

describe('fifoDeduct', () => {
  it('deducts in receivedDate order and creates SALE movements', async () => {
    const { tx, batches, movements } = makeTx();
    batches.push(
      { id: 'b1', productId: 'p1', remainingQuantity: 5, receivedDate: new Date('2024-01-01'), createdAt: new Date() },
      { id: 'b2', productId: 'p1', remainingQuantity: 3, receivedDate: new Date('2024-02-01'), createdAt: new Date() }
    );

    const result = await fifoDeduct('p1', 6, 'sale-1', tx);

    expect(result).toHaveLength(2);
    expect(tx.inventoryBatch.update).toHaveBeenCalledTimes(2);
    expect(movements.filter((m) => m.type === 'SALE')).toHaveLength(2);
    // Batch 1 exhausted (5 -> 0), Batch 2 reduced (3 -> 2)
    expect(batches.find((b) => b.id === 'b1')?.remainingQuantity).toBe(0);
    expect(batches.find((b) => b.id === 'b2')?.remainingQuantity).toBe(1); // 3 - 2 consumed
  });

  it('throws when inventory is insufficient', async () => {
    const { tx, batches } = makeTx();
    batches.push({ id: 'b1', productId: 'p1', remainingQuantity: 2, receivedDate: new Date(), createdAt: new Date() });

    await expect(fifoDeduct('p1', 5, 'sale-2', tx)).rejects.toBeInstanceOf(HttpError);
  });
});

describe('rollbackSaleMovements', () => {
  it('restores remainingQuantity and records rollback movements', async () => {
    const { tx, batches, movements } = makeTx();
    batches.push({ id: 'b1', productId: 'p1', remainingQuantity: 5, receivedDate: new Date(), createdAt: new Date() });
    // Existing SALE movement that should be rolled back
    movements.push({
      id: 'mov-1',
      batchId: 'b1',
      productId: 'p1',
      quantityChange: -3,
      type: 'SALE',
      referenceId: 'sale-3'
    });

    await rollbackSaleMovements('sale-3', tx);

    expect(batches.find((b) => b.id === 'b1')?.remainingQuantity).toBe(8); // 5 - (-3)
    expect(movements.filter((m) => m.type === 'ROLLBACK')).toHaveLength(1);
    expect(tx.inventoryMovement.deleteMany).toHaveBeenCalledWith({ where: { referenceId: 'sale-3', type: 'SALE' } });
  });
});
