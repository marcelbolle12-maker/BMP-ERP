import { Request, Response, NextFunction } from 'express';
import bcrypt from 'bcrypt';
import { prisma } from '../db/client';
import { HttpError } from '../middlewares/error';

export async function listUsers(_req: Request, res: Response, next: NextFunction) {
  try {
    const users = await prisma.user.findMany({
      include: {
        role: { include: { modules: { include: { module: true } } } },
        userModules: { include: { module: true } }
      }
    });

    const formatted = users.map((user) => ({
      id: user.id,
      email: user.email,
      name: user.name,
      role: user.role?.name,
      modules: [
        ...(user.userModules?.map((u) => u.module.code) || []),
        ...(user.role?.modules?.map((rm) => rm.module.code) || [])
      ]
    }));
    res.json(formatted);
  } catch (err) {
    next(err);
  }
}

export async function createUser(req: Request, res: Response, next: NextFunction) {
  try {
    const { email, name, password, roleId, modules = [] } = req.body;
    if (!email || !password || !name) {
      return res.status(400).json({ error: 'Email, name, and password are required' });
    }
    const passwordHash = await bcrypt.hash(password, 10);
    const user = await prisma.user.create({
      data: {
        email,
        name,
        passwordHash,
        roleId,
        userModules: {
          create: modules.map((code: string) => ({ moduleCode: code }))
        }
      }
    });
    res.status(201).json({ id: user.id, email: user.email, name: user.name, roleId });
  } catch (err) {
    next(err);
  }
}

export async function updateUserModules(req: Request, res: Response, next: NextFunction) {
  try {
    const { id } = req.params;
    const { modules = [] } = req.body as { modules: string[] };
    await prisma.$transaction([
      prisma.userModule.deleteMany({ where: { userId: id } }),
      prisma.userModule.createMany({
        data: modules.map((code) => ({ userId: id, moduleCode: code })),
        skipDuplicates: true
      })
    ]);
    res.json({ message: 'Modules updated' });
  } catch (err) {
    next(err);
  }
}
