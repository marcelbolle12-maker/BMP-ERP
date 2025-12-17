import { Request, Response, NextFunction } from 'express';
import { createSale, deleteSale, getSale, listSales } from '../services/salesService';

export async function createSaleHandler(req: Request, res: Response, next: NextFunction) {
  try {
    const { date, channel, items } = req.body;
    if (!date || !Array.isArray(items) || items.length === 0) {
      return res.status(400).json({ error: 'date and at least one item are required' });
    }
    const sale = await createSale({ date, channel, items });
    res.status(201).json(sale);
  } catch (err) {
    next(err);
  }
}

export async function listSalesHandler(_req: Request, res: Response, next: NextFunction) {
  try {
    const sales = await listSales();
    res.json(sales);
  } catch (err) {
    next(err);
  }
}

export async function getSaleHandler(req: Request, res: Response, next: NextFunction) {
  try {
    const { id } = req.params;
    const sale = await getSale(id);
    if (!sale) {
      return res.status(404).json({ error: 'Sale not found' });
    }
    res.json(sale);
  } catch (err) {
    next(err);
  }
}

export async function deleteSaleHandler(req: Request, res: Response, next: NextFunction) {
  try {
    const { id } = req.params;
    await deleteSale(id);
    res.status(204).send();
  } catch (err) {
    next(err);
  }
}
