import { Request, Response, NextFunction } from 'express';
import { prisma } from '../db/client';

export async function listSupportExamples(_req: Request, res: Response, next: NextFunction) {
  try {
    const records = await prisma.supportExample.findMany();
    res.json(records);
  } catch (err) {
    next(err);
  }
}

export async function createSupportExample(req: Request, res: Response, next: NextFunction) {
  try {
    const { title, content } = req.body;
    const record = await prisma.supportExample.create({ data: { title, content } });
    res.status(201).json(record);
  } catch (err) {
    next(err);
  }
}

export async function updateSupportExample(req: Request, res: Response, next: NextFunction) {
  try {
    const { id } = req.params;
    const { title, content } = req.body;
    const record = await prisma.supportExample.update({ where: { id }, data: { title, content } });
    res.json(record);
  } catch (err) {
    next(err);
  }
}

export async function deleteSupportExample(req: Request, res: Response, next: NextFunction) {
  try {
    const { id } = req.params;
    await prisma.supportExample.delete({ where: { id } });
    res.status(204).send();
  } catch (err) {
    next(err);
  }
}

export async function listKnowHow(_req: Request, res: Response, next: NextFunction) {
  try {
    const records = await prisma.knowHowArticle.findMany();
    res.json(records);
  } catch (err) {
    next(err);
  }
}

export async function createKnowHow(req: Request, res: Response, next: NextFunction) {
  try {
    const { title, content } = req.body;
    const record = await prisma.knowHowArticle.create({ data: { title, content } });
    res.status(201).json(record);
  } catch (err) {
    next(err);
  }
}

export async function updateKnowHow(req: Request, res: Response, next: NextFunction) {
  try {
    const { id } = req.params;
    const { title, content } = req.body;
    const record = await prisma.knowHowArticle.update({ where: { id }, data: { title, content } });
    res.json(record);
  } catch (err) {
    next(err);
  }
}

export async function deleteKnowHow(req: Request, res: Response, next: NextFunction) {
  try {
    const { id } = req.params;
    await prisma.knowHowArticle.delete({ where: { id } });
    res.status(204).send();
  } catch (err) {
    next(err);
  }
}

export async function searchKnowledge(req: Request, res: Response, next: NextFunction) {
  try {
    const { q } = req.query;
    const query = (q as string) || '';
    const [support, knowhow] = await Promise.all([
      prisma.supportExample.findMany({
        where: {
          OR: [
            { title: { contains: query, mode: 'insensitive' } },
            { content: { contains: query, mode: 'insensitive' } }
          ]
        }
      }),
      prisma.knowHowArticle.findMany({
        where: {
          OR: [
            { title: { contains: query, mode: 'insensitive' } },
            { content: { contains: query, mode: 'insensitive' } }
          ]
        }
      })
    ]);
    res.json({ support, knowhow });
  } catch (err) {
    next(err);
  }
}
