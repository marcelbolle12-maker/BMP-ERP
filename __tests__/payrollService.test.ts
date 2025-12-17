import { createPayrollRun } from '../src/services/payrollService';

// Mock Prisma client with only the methods used by createPayrollRun
jest.mock('../src/db/client', () => {
  return {
    prisma: {
      employee: {
        findMany: jest.fn()
      },
      $transaction: jest.fn()
    }
  };
});

const { prisma } = require('../src/db/client');

describe('createPayrollRun', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('creates payroll run and items using latest rate', async () => {
    (prisma.employee.findMany as jest.Mock).mockResolvedValue([
      { id: 'e1', rates: [{ hourlyRate: 30 }] },
      { id: 'e2', rates: [{ hourlyRate: 40 }] }
    ]);

    const createdItems: any[] = [];
    const createdRun: any = { id: 'run-1' };

    (prisma.$transaction as jest.Mock).mockImplementation(async (fn: any) => {
      const tx = {
        payrollRun: {
          create: jest.fn().mockResolvedValue(createdRun)
        },
        payrollItem: {
          create: jest.fn().mockImplementation(async ({ data }: any) => {
            createdItems.push(data);
            return data;
          })
        }
      };
      return fn(tx);
    });

    await createPayrollRun('2024-01-01', '2024-01-15');

    expect(prisma.employee.findMany).toHaveBeenCalled();
    expect(createdItems).toHaveLength(2);
    expect(createdItems[0]).toMatchObject({ employeeId: 'e1', gross: 30, net: 30 });
    expect(createdItems[1]).toMatchObject({ employeeId: 'e2', gross: 40, net: 40 });
  });

  it('handles employees without rates by defaulting gross/net to 0', async () => {
    (prisma.employee.findMany as jest.Mock).mockResolvedValue([
      { id: 'e1', rates: [] } // no rates
    ]);

    const createdItems: any[] = [];
    (prisma.$transaction as jest.Mock).mockImplementation(async (fn: any) => {
      const tx = {
        payrollRun: { create: jest.fn().mockResolvedValue({ id: 'run-2' }) },
        payrollItem: {
          create: jest.fn().mockImplementation(async ({ data }: any) => {
            createdItems.push(data);
            return data;
          })
        }
      };
      return fn(tx);
    });

    await createPayrollRun('2024-02-01', '2024-02-15');

    expect(createdItems[0]).toMatchObject({ employeeId: 'e1', gross: 0, net: 0 });
  });
});
