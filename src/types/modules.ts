export const MODULE_CODES = [
  'AUTH',
  'USERS',
  'EMPLOYEE',
  'TAX',
  'TIME',
  'PAYROLL',
  'PRODUCT',
  'INVENTORY',
  'SALES',
  'COST',
  'KB'
] as const;

export type ModuleCode = (typeof MODULE_CODES)[number];
