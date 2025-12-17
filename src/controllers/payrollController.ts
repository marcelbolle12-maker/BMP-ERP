import { Request, Response, NextFunction } from 'express';
import { createPayrollRun, listPayrollRuns, getPayrollRun } from '../services/payrollService';

export async function createRun(req: Request, res: Response, next: NextFunction) {
  try {
    const { startDate, endDate } = req.body;
    if (!startDate || !endDate) {
      return res.status(400).json({ error: 'startDate and endDate are required' });
    }
    const run = await createPayrollRun(startDate, endDate);
    res.status(201).json(run);
  } catch (err) {
    next(err);
  }
}

export async function listRuns(_req: Request, res: Response, next: NextFunction) {
  try {
    const runs = await listPayrollRuns();
    res.json(runs);
  } catch (err) {
    next(err);
  }
}

export async function getRun(req: Request, res: Response, next: NextFunction) {
  try {
    const { id } = req.params;
    const run = await getPayrollRun(id);
    if (!run) {
      return res.status(404).json({ error: 'Payroll run not found' });
    }
    res.json(run);
  } catch (err) {
    next(err);
  }
}
