import { Request, Response, NextFunction } from 'express';
import { prisma } from '../db/client';

export async function listCostCategories(_req: Request, res: Response, next: NextFunction) {
  try {
    const categories = await prisma.costCategory.findMany();
    res.json(categories);
  } catch (err) {
    next(err);
  }
}

export async function createCostCategory(req: Request, res: Response, next: NextFunction) {
  try {
    const { name } = req.body;
    const category = await prisma.costCategory.create({ data: { name } });
    res.status(201).json(category);
  } catch (err) {
    next(err);
  }
}

export async function updateCostCategory(req: Request, res: Response, next: NextFunction) {
  try {
    const { id } = req.params;
    const { name } = req.body;
    const category = await prisma.costCategory.update({ where: { id }, data: { name } });
    res.json(category);
  } catch (err) {
    next(err);
  }
}

export async function deleteCostCategory(req: Request, res: Response, next: NextFunction) {
  try {
    const { id } = req.params;
    await prisma.costCategory.delete({ where: { id } });
    res.status(204).send();
  } catch (err) {
    next(err);
  }
}

export async function listCosts(_req: Request, res: Response, next: NextFunction) {
  try {
    const costs = await prisma.cost.findMany({ include: { category: true } });
    res.json(costs);
  } catch (err) {
    next(err);
  }
}

export async function createCost(req: Request, res: Response, next: NextFunction) {
  try {
    const { amount, description, date, categoryId } = req.body;
    const cost = await prisma.cost.create({
      data: { amount, description, date: new Date(date), categoryId }
    });
    res.status(201).json(cost);
  } catch (err) {
    next(err);
  }
}

export async function updateCost(req: Request, res: Response, next: NextFunction) {
  try {
    const { id } = req.params;
    const { amount, description, date, categoryId } = req.body;
    const cost = await prisma.cost.update({
      where: { id },
      data: { amount, description, date: date ? new Date(date) : undefined, categoryId }
    });
    res.json(cost);
  } catch (err) {
    next(err);
  }
}

export async function deleteCost(req: Request, res: Response, next: NextFunction) {
  try {
    const { id } = req.params;
    await prisma.cost.delete({ where: { id } });
    res.status(204).send();
  } catch (err) {
    next(err);
  }
}
