import { Request, Response, NextFunction } from 'express';
import { prisma } from '../db/client';

export async function listProducts(_req: Request, res: Response, next: NextFunction) {
  try {
    const products = await prisma.product.findMany();
    res.json(products);
  } catch (err) {
    next(err);
  }
}

export async function createProduct(req: Request, res: Response, next: NextFunction) {
  try {
    const { name, sku, price, metadata } = req.body;
    if (!name || !sku || price === undefined) {
      return res.status(400).json({ error: 'name, sku and price are required' });
    }
    const product = await prisma.product.create({
      data: { name, sku, price, metadata }
    });
    res.status(201).json(product);
  } catch (err) {
    next(err);
  }
}

export async function updateProduct(req: Request, res: Response, next: NextFunction) {
  try {
    const { id } = req.params;
    const { name, sku, price, metadata } = req.body;
    const product = await prisma.product.update({
      where: { id },
      data: { name, sku, price, metadata }
    });
    res.json(product);
  } catch (err) {
    next(err);
  }
}

export async function deleteProduct(req: Request, res: Response, next: NextFunction) {
  try {
    const { id } = req.params;
    await prisma.product.delete({ where: { id } });
    res.status(204).send();
  } catch (err) {
    next(err);
  }
}
