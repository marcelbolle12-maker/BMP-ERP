import { NextFunction, Request, Response } from 'express';
import jwt from 'jsonwebtoken';
import { prisma } from '../db/client';
import { HttpError } from './error';
import { ModuleCode } from '../types/modules';

interface TokenPayload {
  userId: string;
}

// Verifies the JWT, loads the user including role and direct module grants, and
// attaches the hydrated user object to req.user for downstream handlers.
export async function authenticate(req: Request, _res: Response, next: NextFunction) {
  const header = req.headers.authorization;
  if (!header?.startsWith('Bearer ')) {
    return next(new HttpError(401, 'Unauthorized'));
  }

  const token = header.replace('Bearer ', '');
  try {
    const secret = process.env.JWT_SECRET;
    if (!secret) {
      return next(new HttpError(500, 'Missing JWT secret'));
    }

    const payload = jwt.verify(token, secret) as TokenPayload;
    // We fetch role + module relations in one go to avoid extra queries later.
    const user = await prisma.user.findUnique({
      where: { id: payload.userId },
      include: {
        role: {
          include: {
            modules: {
              include: { module: true }
            }
          }
        },
        userModules: {
          include: { module: true }
        }
      }
    });

    if (!user) {
      return next(new HttpError(401, 'User not found'));
    }

    req.user = {
      ...user,
      modules: user.userModules.map((um) => um.module),
      roleModules: user.role?.modules.map((rm) => rm.module) || []
    };
    return next();
  } catch (err) {
    return next(new HttpError(401, 'Invalid token', err));
  }
}

export function requireModule(moduleCode: ModuleCode) {
  return (req: Request, _res: Response, next: NextFunction) => {
    const user = req.user;
    if (!user) {
      return next(new HttpError(401, 'Unauthorized'));
    }

    const hasModule =
      user.modules?.some((m) => m.code === moduleCode) ||
      user.roleModules?.some((m) => m.code === moduleCode);

    if (!hasModule) {
      return next(new HttpError(403, 'Insufficient permissions'));
    }

    return next();
  };
}
