import { User, Module } from '@prisma/client';

declare global {
  namespace Express {
    // eslint-disable-next-line @typescript-eslint/no-empty-interface
    interface Request {
      user?: User & { modules?: Module[]; roleModules?: Module[] };
    }
  }
}

export {};
