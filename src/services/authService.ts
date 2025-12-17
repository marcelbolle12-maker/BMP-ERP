import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import { prisma } from '../db/client';
import { HttpError } from '../middlewares/error';

export async function login(email: string, password: string) {
  const user = await prisma.user.findUnique({
    where: { email },
    include: {
      role: {
        include: { modules: { include: { module: true } } }
      },
      userModules: { include: { module: true } }
    }
  });

  if (!user) {
    throw new HttpError(401, 'Invalid credentials');
  }

  const match = await bcrypt.compare(password, user.passwordHash);
  if (!match) {
    throw new HttpError(401, 'Invalid credentials');
  }

  const secret = process.env.JWT_SECRET;
  if (!secret) {
    throw new HttpError(500, 'Missing JWT secret');
  }

  const token = jwt.sign({ userId: user.id }, secret, { expiresIn: '12h' });
  return { token, user: buildUserResponse(user) };
}

export async function getProfile(userId: string) {
  const user = await prisma.user.findUnique({
    where: { id: userId },
    include: {
      role: {
        include: { modules: { include: { module: true } } }
      },
      userModules: { include: { module: true } }
    }
  });

  if (!user) {
    throw new HttpError(404, 'User not found');
  }

  return buildUserResponse(user);
}

function buildUserResponse(user: any) {
  return {
    id: user.id,
    email: user.email,
    name: user.name,
    role: user.role?.name,
    modules: [
      ...(user.userModules?.map((u: any) => u.module.code) || []),
      ...(user.role?.modules?.map((rm: any) => rm.module.code) || [])
    ]
  };
}
