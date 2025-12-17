import { prisma } from '../db/client';
import { fifoDeduct, rollbackSaleMovements } from './inventoryService';

type SaleItemInput = { productId: string; quantity: number; unitPrice: number };

// Creates a sale, inserts line items, and triggers FIFO deductions within a single transaction.
export async function createSale(data: {
  date: string;
  channel?: string;
  items: SaleItemInput[];
}) {
  return prisma.$transaction(async (tx) => {
    const sale = await tx.sale.create({
      data: {
        date: new Date(data.date),
        channel: data.channel,
        status: 'OPEN',
        total: 0
      }
    });

    let total = 0;
    for (const item of data.items) {
      const lineTotal = item.unitPrice * item.quantity;
      total += lineTotal;
      await tx.saleItem.create({
        data: {
          saleId: sale.id,
          productId: item.productId,
          quantity: item.quantity,
          unitPrice: item.unitPrice,
          total: lineTotal
        }
      });
      await fifoDeduct(item.productId, item.quantity, sale.id, tx);
    }

    await tx.sale.update({ where: { id: sale.id }, data: { total } });
    return tx.sale.findUnique({ where: { id: sale.id }, include: { items: true } });
  });
}

export async function listSales() {
  return prisma.sale.findMany({ orderBy: { date: 'desc' }, include: { items: true } });
}

export async function getSale(id: string) {
  return prisma.sale.findUnique({ where: { id }, include: { items: true } });
}

export async function deleteSale(id: string) {
  return prisma.$transaction(async (tx) => {
    await rollbackSaleMovements(id, tx);
    await tx.saleItem.deleteMany({ where: { saleId: id } });
    await tx.sale.delete({ where: { id } });
  });
}
