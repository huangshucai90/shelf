import { Injectable } from '@nestjs/common';
import { PrismaService } from '../database/prisma.service';

@Injectable()
export class UsersService {
  constructor(private readonly prisma: PrismaService) {}

  async getDemoProfile() {
    const user = await this.prisma.user.findUniqueOrThrow({
      where: { email: 'demo@shelf.local' },
      include: { roles: { include: { role: { include: { permissions: { include: { permission: true } } } } } } },
    });

    const roles = user.roles.map((item) => item.role);
    const permissionCodes = Array.from(new Set(roles.flatMap((role) => role.permissions.map((perm) => perm.permission.code))));

    return {
      id: user.id,
      email: user.email,
      name: user.name,
      roleCodes: roles.map((role) => role.code),
      permissionCodes,
    };
  }
}
