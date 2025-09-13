import { RoleWithoutTimestamps } from '../types/roles';
import { prisma } from '../config/prismaClient';


export const findAll = async (): Promise<RoleWithoutTimestamps[]> => {
  try {
    return prisma.role.findMany({
      orderBy: { name: 'asc' },
      select: {
        id: true,
        name: true,
        description: true,
      },
    });
  } catch (error: any) {
    throw new Error(error.message);
  }
};

export const findRoleById = async (id: number): Promise< RoleWithoutTimestamps | null> => {
  try {
    return prisma.role.findFirst({
      where: { id },
      select: {
        id: true,
        name: true,
      },
    });
  } catch (error: any) {
    throw new Error(error.message);
  }
};