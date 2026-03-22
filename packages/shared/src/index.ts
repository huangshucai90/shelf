export enum PermissionAction {
  VIEW = 'view',
  CREATE = 'create',
  UPDATE = 'update',
  DELETE = 'delete',
  EXPORT = 'export',
}

export type PermissionCode = `${string}:${PermissionAction}`;

export interface PermissionItem {
  code: PermissionCode;
  name: string;
  description: string;
}

export interface RoleItem {
  id: number;
  name: string;
  code: string;
  permissionCodes: PermissionCode[];
}

export interface UserProfile {
  id: number;
  email: string;
  name: string;
  roleCodes: string[];
  permissionCodes: PermissionCode[];
}

export const builtInPermissions: PermissionItem[] = [
  { code: 'dashboard:view', name: '仪表盘查看', description: '查看后台首页' },
  { code: 'user:view', name: '用户查看', description: '查看用户列表' },
  { code: 'user:create', name: '用户创建', description: '新增用户' },
  { code: 'user:update', name: '用户编辑', description: '编辑用户' },
  { code: 'user:delete', name: '用户删除', description: '删除用户' },
  { code: 'role:view', name: '角色查看', description: '查看角色列表' },
  { code: 'role:create', name: '角色创建', description: '新增角色' },
  { code: 'role:update', name: '角色编辑', description: '编辑角色权限' },
  { code: 'role:delete', name: '角色删除', description: '删除角色' },
];
