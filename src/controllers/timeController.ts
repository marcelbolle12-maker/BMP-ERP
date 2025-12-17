import { Request, Response, NextFunction } from 'express';
import { prisma } from '../db/client';
import { HttpError } from '../middlewares/error';

export async function listTimeEntries(_req: Request, res: Response, next: NextFunction) {
  try {
    const entries = await prisma.timeEntry.findMany({ orderBy: { date: 'desc' } });
    res.json(entries);
  } catch (err) {
    next(err);
  }
}

export async function createTimeEntry(req: Request, res: Response, next: NextFunction) {
  try {
    const { employeeId, date, hours, note } = req.body;
    if (!employeeId || !date || !hours) {
      return res.status(400).json({ error: 'employeeId, date, and hours are required' });
    }
    const entry = await prisma.timeEntry.create({
      data: {
        employeeId,
        date: new Date(date),
        hours,
        note,
        status: 'PENDING'
      }
    });
    res.status(201).json(entry);
  } catch (err) {
    next(err);
  }
}

export async function updateTimeEntry(req: Request, res: Response, next: NextFunction) {
  try {
    const { id } = req.params;
    const { date, hours, note, status } = req.body;
    const entry = await prisma.timeEntry.update({
      where: { id },
      data: {
        date: date ? new Date(date) : undefined,
        hours,
        note,
        status
      }
    });
    res.json(entry);
  } catch (err) {
    next(err);
  }
}

export async function deleteTimeEntry(req: Request, res: Response, next: NextFunction) {
  try {
    const { id } = req.params;
    await prisma.timeEntry.delete({ where: { id } });
    res.status(204).send();
  } catch (err) {
    next(err);
  }
}

export async function approveTimeEntry(req: Request, res: Response, next: NextFunction) {
  try {
    const { id } = req.params;
    const userId = req.user?.id;
    if (!userId) {
      throw new HttpError(401, 'Unauthorized');
    }
    const entry = await prisma.timeEntry.update({
      where: { id },
      data: { status: 'APPROVED', approvedById: userId }
    });
    res.json(entry);
  } catch (err) {
    next(err);
  }
}
