import prisma from '../lib/database';

export const getUserByEmail = async (email: string) => {
  return prisma.user.findUnique({
    where: { email },
  });
};

export const createUser = async (email: string, password: string, name?: string) => {
  return prisma.user.create({
    data: { email, password, name },
  });
};