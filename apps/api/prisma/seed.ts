import { PrismaClient } from '@prisma/client';
import { builtInPermissions } from '@shelf/shared';

const prisma = new PrismaClient();

async function main() {
  for (const permission of builtInPermissions) {
    await prisma.permission.upsert({
      where: { code: permission.code },
      update: permission,
      create: permission,
    });
  }

  const adminRole = await prisma.role.upsert({
    where: { code: 'super-admin' },
    update: { name: '超级管理员' },
    create: { name: '超级管理员', code: 'super-admin' },
  });

  const permissions = await prisma.permission.findMany();
  await prisma.rolePermission.deleteMany({ where: { roleId: adminRole.id } });
  await prisma.rolePermission.createMany({
    data: permissions.map((permission) => ({ roleId: adminRole.id, permissionId: permission.id })),
    skipDuplicates: true,
  });

  const user = await prisma.user.upsert({
    where: { email: 'demo@shelf.local' },
    update: { name: '外包演示账号' },
    create: { email: 'demo@shelf.local', name: '外包演示账号' },
  });

  await prisma.userRole.upsert({
    where: { userId_roleId: { userId: user.id, roleId: adminRole.id } },
    update: {},
    create: { userId: user.id, roleId: adminRole.id },
  });
}

main().finally(() => prisma.$disconnect());
