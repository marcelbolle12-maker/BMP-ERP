import { Request, Response, NextFunction } from 'express';
import { prisma } from '../db/client';
import { HttpError } from '../middlewares/error';

export async function listEmployees(_req: Request, res: Response, next: NextFunction) {
  try {
    const employees = await prisma.employee.findMany({
      include: { rates: true, insurance: true }
    });
    res.json(employees);
  } catch (err) {
    next(err);
  }
}

export async function createEmployee(req: Request, res: Response, next: NextFunction) {
  try {
    const { firstName, lastName, email, stateTaxClass, federalTaxClass } = req.body;
    if (!firstName || !lastName) {
      return res.status(400).json({ error: 'First and last name are required' });
    }
    const employee = await prisma.employee.create({
      data: { firstName, lastName, email, stateTaxClass, federalTaxClass }
    });
    res.status(201).json(employee);
  } catch (err) {
    next(err);
  }
}

export async function updateEmployee(req: Request, res: Response, next: NextFunction) {
  try {
    const { id } = req.params;
    const { firstName, lastName, email, stateTaxClass, federalTaxClass } = req.body;
    const employee = await prisma.employee.update({
      where: { id },
      data: { firstName, lastName, email, stateTaxClass, federalTaxClass }
    });
    res.json(employee);
  } catch (err) {
    next(err);
  }
}

export async function deleteEmployee(req: Request, res: Response, next: NextFunction) {
  try {
    const { id } = req.params;
    await prisma.employee.delete({ where: { id } });
    res.status(204).send();
  } catch (err) {
    next(err);
  }
}

export async function addRate(req: Request, res: Response, next: NextFunction) {
  try {
    const { id } = req.params;
    const { hourlyRate, validFrom } = req.body;
    if (!hourlyRate || !validFrom) {
      return res.status(400).json({ error: 'hourlyRate and validFrom required' });
    }
    const rate = await prisma.employeeRate.create({
      data: { employeeId: id, hourlyRate, validFrom: new Date(validFrom) }
    });
    res.status(201).json(rate);
  } catch (err) {
    next(err);
  }
}

export async function addInsurance(req: Request, res: Response, next: NextFunction) {
  try {
    const { id } = req.params;
    const { monthlyAmount, validFrom } = req.body;
    if (!monthlyAmount || !validFrom) {
      return res.status(400).json({ error: 'monthlyAmount and validFrom required' });
    }
    const insurance = await prisma.employeeInsurance.create({
      data: { employeeId: id, monthlyAmount, validFrom: new Date(validFrom) }
    });
    res.status(201).json(insurance);
  } catch (err) {
    next(err);
  }
}

export async function listRates(req: Request, res: Response, next: NextFunction) {
  try {
    const { id } = req.params;
    const rates = await prisma.employeeRate.findMany({
      where: { employeeId: id },
      orderBy: { validFrom: 'desc' }
    });
    res.json(rates);
  } catch (err) {
    next(err);
  }
}

export async function listInsurance(req: Request, res: Response, next: NextFunction) {
  try {
    const { id } = req.params;
    const insurance = await prisma.employeeInsurance.findMany({
      where: { employeeId: id },
      orderBy: { validFrom: 'desc' }
    });
    res.json(insurance);
  } catch (err) {
    next(err);
  }
}
