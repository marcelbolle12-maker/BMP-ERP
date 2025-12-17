import { prisma } from '../db/client';

// Creates a draft payroll run and pre-populates items with a simple placeholder
// gross/net based on the latest hourly rate. Real calculation logic can replace
// this stub later while keeping the data shape.
export async function createPayrollRun(startDate: string, endDate: string) {
  const employees = await prisma.employee.findMany({
    include: { rates: { orderBy: { validFrom: 'desc' }, take: 1 } }
  });

  return prisma.$transaction(async (tx) => {
    const run = await tx.payrollRun.create({
      data: {
        startDate: new Date(startDate),
        endDate: new Date(endDate),
        status: 'DRAFT'
      }
    });

    for (const emp of employees) {
      const gross = emp.rates[0]?.hourlyRate || 0;
      await tx.payrollItem.create({
        data: {
          payrollRunId: run.id,
          employeeId: emp.id,
          gross,
          net: gross // placeholder until rule engine implemented
        }
      });
    }

    return run;
  });
}

export async function listPayrollRuns() {
  return prisma.payrollRun.findMany({
    orderBy: { startDate: 'desc' },
    include: { items: true }
  });
}

export async function getPayrollRun(id: string) {
  return prisma.payrollRun.findUnique({
    where: { id },
    include: { items: true }
  });
}
