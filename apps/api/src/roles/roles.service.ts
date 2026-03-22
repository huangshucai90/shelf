import { Injectable } from '@nestjs/common';
import { PrismaService } from '../database/prisma.service';

@Injectable()
export class RolesService {
  constructor(private readonly prisma: PrismaService) {}

  async findAll() {
    const roles = await this.prisma.role.findMany({ include: { permissions: { include: { permission: true } } } });
    return roles.map((role) => ({
      id: role.id,
      name: role.name,
      code: role.code,
      permissionCodes: role.permissions.map((item) => item.permission.code),
    }));
  }
}
