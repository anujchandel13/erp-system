import { IUser } from 'dto/userResponseDto';
import { prisma } from '../config/prismaClient';
import { FindOptions } from '../types/common';

const baseUserSelect = {
  id: true,
  name: true,
  email: true,
  company: { select: { name: true } },
  role: { select: { name: true } },
} as const;

const findUserInternal = async (
  where: Record<string, any>,
  options: FindOptions = {}
): Promise<IUser | null> => {
  const { includePassword = false, withDeleted = false } = options;

  const select = {
    ...baseUserSelect,
    ...(includePassword ? { password: true } : {}),
  };
  
  const whereWithDeleted = {
    ...where,
    ...(withDeleted ? { deletedAt: null } : {}),
  };
  
  return prisma.user.findFirst({
    where: whereWithDeleted,
    select,
  }) as Promise<IUser | null>;
};


export const findUserByEmail = async (
  email: string,
  options: FindOptions = {}
): Promise<IUser | null> => {
  return findUserInternal({ email }, options);
};

export const findUserById = async (
  id: number,
  options: FindOptions = {}
): Promise<IUser | null> => {
  return findUserInternal({ id }, options);
};

export const create = async (payload : any): Promise<IUser | null> => {
  try {
    return await prisma.user.create({
    data: payload,
    select: {
      id: true,
      name: true,
      email: true,
      createdBy: true,
      company: { select: { name: true } },
      role: { select: { name: true } },
    }
    })
  } catch (error: any) {
    throw new Error(error.message);
  }
}

export const findUsersByCompany =  async (companyId: number, skip: number, take: number): Promise<IUser[]> => {
  try {  
    return prisma.user.findMany({
          where: { companyId, deletedAt: null },
          skip,
          take,
          select: { 
            ...baseUserSelect, 
            
          },
      });
  } catch (error: any) {
    throw new Error(error.message);
  }
}

export const usersCountByCompany = async (companyId: number): Promise<number> => {
  try {
    return await prisma.user.count({ where: { companyId, deletedAt: null  } });
  } catch (error: any) {
    throw new Error(error.message);
  }
}