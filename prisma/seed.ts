import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcrypt';

const prisma = new PrismaClient();

const modules = [
  { code: 'AUTH', name: 'Authentication' },
  { code: 'USERS', name: 'User Administration' },
  { code: 'EMPLOYEE', name: 'Employee Master Data' },
  { code: 'TAX', name: 'Tax & Payroll Rules' },
  { code: 'TIME', name: 'Time Tracking' },
  { code: 'PAYROLL', name: 'Payroll' },
  { code: 'PRODUCT', name: 'Product Master Data' },
  { code: 'INVENTORY', name: 'Inventory & FIFO' },
  { code: 'SALES', name: 'Sales Management' },
  { code: 'COST', name: 'Cost Booking' },
  { code: 'KB', name: 'Knowledge Base' }
];

// Seeds core modules, an ADMIN role with all module grants, and a default admin user.
async function main() {
  for (const mod of modules) {
    await prisma.module.upsert({
      where: { code: mod.code },
      update: { name: mod.name },
      create: mod
    });
  }

  const adminRole = await prisma.role.upsert({
    where: { name: 'ADMIN' },
    update: {},
    create: { name: 'ADMIN', description: 'System administrator' }
  });

  for (const mod of modules) {
    await prisma.roleModule.upsert({
      where: {
        roleId_moduleCode: {
          roleId: adminRole.id,
          moduleCode: mod.code
        }
      },
      update: {},
      create: { roleId: adminRole.id, moduleCode: mod.code }
    });
  }

  const passwordHash = await bcrypt.hash('admin123', 10);

  await prisma.user.upsert({
    where: { email: 'admin@example.com' },
    update: {
      roleId: adminRole.id,
      passwordHash,
      name: 'Admin User'
    },
    create: {
      email: 'admin@example.com',
      name: 'Admin User',
      passwordHash,
      roleId: adminRole.id
    }
  });

  console.log('Seed completed. Admin login: admin@example.com / admin123');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
