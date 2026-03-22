<script setup lang="ts">
import { onMounted } from 'vue';
import { useAuthStore } from '@/stores/auth';

const authStore = useAuthStore();
onMounted(() => {
  authStore.loadProfile();
});
</script>

<template>
  <div class="layout">
    <aside class="sidebar">
      <h2>Vben Admin 5 风格后台</h2>
      <router-link to="/dashboard">仪表盘</router-link>
      <router-link to="/roles">角色权限</router-link>
    </aside>
    <main class="content">
      <el-card>
        <template #header>
          <div class="header">
            <div>
              <h1>项目概览</h1>
              <p>适合外包项目快速启动的后台示例，已经接好权限数据。</p>
            </div>
            <el-tag type="success">已接通按钮权限</el-tag>
          </div>
        </template>
        <el-descriptions :column="2" border>
          <el-descriptions-item label="当前用户">{{ authStore.profile?.name }}</el-descriptions-item>
          <el-descriptions-item label="邮箱">{{ authStore.profile?.email }}</el-descriptions-item>
          <el-descriptions-item label="角色">{{ authStore.profile?.roleCodes.join(', ') }}</el-descriptions-item>
          <el-descriptions-item label="权限数">{{ authStore.profile?.permissionCodes.length }}</el-descriptions-item>
        </el-descriptions>
      </el-card>
    </main>
  </div>
</template>

<style scoped>
.layout { min-height: 100vh; display: grid; grid-template-columns: 240px 1fr; background:#f5f7fa; }
.sidebar { background:#001529; color:#fff; padding:24px; display:flex; flex-direction:column; gap:12px; }
.sidebar a { color:#dbeafe; text-decoration:none; }
.content { padding:24px; }
.header { display:flex; justify-content:space-between; align-items:center; }
</style>
