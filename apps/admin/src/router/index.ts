import { createRouter, createWebHistory } from 'vue-router';
import DashboardView from '@/views/DashboardView.vue';
import RoleView from '@/views/RoleView.vue';
import { useAuthStore } from '@/stores/auth';

export const router = createRouter({
  history: createWebHistory(),
  routes: [
    { path: '/', redirect: '/dashboard' },
    { path: '/dashboard', component: DashboardView, meta: { permission: 'dashboard:view' } },
    { path: '/roles', component: RoleView, meta: { permission: 'role:view' } },
  ],
});

router.beforeEach(async (to) => {
  const authStore = useAuthStore();
  if (!authStore.profile) {
    await authStore.loadProfile();
  }
  const code = to.meta.permission as string | undefined;
  if (code && !authStore.hasPermission(code as never)) {
    return '/dashboard';
  }
  return true;
});
