import type { Prisma } from '@prisma/client';
export type RoleWithoutTimestamps = Omit<Prisma.RoleUncheckedCreateInput, 'createdAt' | 'updatedAt'>;
