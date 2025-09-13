import { PrismaClient } from "@prisma/client";
import { cryptPassword } from "../src/utils/hashing";
import { prisma } from '../src/config/prismaClient';

async function main() {
  // Create roles if not exist
  const roles = ['CA', 'STORE_MANAGER', 'FINANCE_MANAGER'];
  for (const role of roles) {
    await prisma.role.upsert({
      where: { name: role },
      update: {},
      create: { name: role, description: role.replace('_', ' ').toLowerCase() }
    });
  }

  // Create a sample company
  const company = await prisma.company.upsert({
    where: { name: 'Acme Corp' },
    update: {},
    create: { name: 'Acme Corp' }
  });

  const caEmail = 'ca@acme.test';
  const existing = await prisma.user.findUnique({ where: { email: caEmail } });
  if (!existing) {
    const hashed = await cryptPassword('Admin@123');
    const caRole = await prisma.role.findUnique({ where: { name: 'CA' } });
    await prisma.user.create({
      data: {
        name: 'Default CA',
        email: caEmail,
        password: hashed,
        companyId: company.id,
        roleId: caRole!.id,
        createdBy: null
      }
    });
  }
}

main()
  .catch((e) => { console.error(e); process.exit(1); })
  .finally(async () => { await prisma.$disconnect(); });
