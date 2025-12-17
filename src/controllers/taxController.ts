import { Request, Response, NextFunction } from 'express';
import { prisma } from '../db/client';

export async function listStateTaxes(_req: Request, res: Response, next: NextFunction) {
  try {
    const records = await prisma.stateTaxClass.findMany({ orderBy: { validFrom: 'desc' } });
    res.json(records);
  } catch (err) {
    next(err);
  }
}

export async function createStateTax(req: Request, res: Response, next: NextFunction) {
  try {
    const { stateCode, classCode, rate, validFrom } = req.body;
    const record = await prisma.stateTaxClass.create({
      data: { stateCode, classCode, rate, validFrom: new Date(validFrom) }
    });
    res.status(201).json(record);
  } catch (err) {
    next(err);
  }
}

export async function updateStateTax(req: Request, res: Response, next: NextFunction) {
  try {
    const { id } = req.params;
    const { stateCode, classCode, rate, validFrom } = req.body;
    const record = await prisma.stateTaxClass.update({
      where: { id },
      data: { stateCode, classCode, rate, validFrom: validFrom ? new Date(validFrom) : undefined }
    });
    res.json(record);
  } catch (err) {
    next(err);
  }
}

export async function listFederalTaxes(_req: Request, res: Response, next: NextFunction) {
  try {
    const records = await prisma.federalTaxClass.findMany({ orderBy: { validFrom: 'desc' } });
    res.json(records);
  } catch (err) {
    next(err);
  }
}

export async function createFederalTax(req: Request, res: Response, next: NextFunction) {
  try {
    const { classCode, rate, validFrom } = req.body;
    const record = await prisma.federalTaxClass.create({
      data: { classCode, rate, validFrom: new Date(validFrom) }
    });
    res.status(201).json(record);
  } catch (err) {
    next(err);
  }
}

export async function updateFederalTax(req: Request, res: Response, next: NextFunction) {
  try {
    const { id } = req.params;
    const { classCode, rate, validFrom } = req.body;
    const record = await prisma.federalTaxClass.update({
      where: { id },
      data: { classCode, rate, validFrom: validFrom ? new Date(validFrom) : undefined }
    });
    res.json(record);
  } catch (err) {
    next(err);
  }
}

export async function calculateTaxPlaceholder(req: Request, res: Response) {
  const { employeeId, periodStart, periodEnd } = req.body;
  res.json({
    message: 'Tax calculation placeholder',
    employeeId,
    periodStart,
    periodEnd,
    result: { gross: 0, net: 0, taxes: [] }
  });
}
