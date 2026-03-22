<script setup lang="ts">
import { onMounted, ref } from 'vue';
import axios from 'axios';
import PermissionButton from '@/components/PermissionButton.vue';
import type { RoleItem } from '@shelf/shared';

const api = axios.create({ baseURL: import.meta.env.VITE_API_BASE || 'http://localhost:3000/api' });
const roles = ref<RoleItem[]>([]);

async function loadRoles() {
  const { data } = await api.get<RoleItem[]>('/roles');
  roles.value = data;
}

onMounted(loadRoles);
</script>

<template>
  <div class="page">
    <el-card>
      <template #header>
        <div class="toolbar">
          <div>
            <h1>角色/按钮权限示例</h1>
            <p>演示页面权限与按钮权限都已接通，角色数据来自 NestJS API。</p>
          </div>
          <div class="actions">
            <PermissionButton code="role:create">
              <el-button type="primary">新增角色</el-button>
            </PermissionButton>
            <PermissionButton code="role:update">
              <el-button>批量配置权限</el-button>
            </PermissionButton>
            <PermissionButton code="role:delete">
              <el-button type="danger" plain>删除角色</el-button>
            </PermissionButton>
          </div>
        </div>
      </template>
      <el-table :data="roles" border>
        <el-table-column prop="name" label="角色名" min-width="180" />
        <el-table-column prop="code" label="角色编码" min-width="180" />
        <el-table-column label="权限编码">
          <template #default="scope">
            <el-space wrap>
              <el-tag v-for="code in scope.row.permissionCodes" :key="code">{{ code }}</el-tag>
            </el-space>
          </template>
        </el-table-column>
      </el-table>
    </el-card>
  </div>
</template>

<style scoped>
.page { padding:24px; background:#f5f7fa; min-height:100vh; }
.toolbar { display:flex; justify-content:space-between; align-items:center; gap:20px; }
.actions { display:flex; gap:12px; }
</style>
