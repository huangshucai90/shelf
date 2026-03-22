import { computed, ref } from 'vue';
import { defineStore } from 'pinia';
import type { PermissionCode, UserProfile } from '@shelf/shared';
import axios from 'axios';

const api = axios.create({ baseURL: import.meta.env.VITE_API_BASE || 'http://localhost:3000/api' });

export const useAuthStore = defineStore('auth', () => {
  const profile = ref<UserProfile | null>(null);

  async function loadProfile() {
    const { data } = await api.get<UserProfile>('/users/demo-profile');
    profile.value = data;
  }

  const permissionSet = computed(() => new Set(profile.value?.permissionCodes ?? []));
  const hasPermission = (code: PermissionCode) => permissionSet.value.has(code);

  return { profile, loadProfile, hasPermission };
});
