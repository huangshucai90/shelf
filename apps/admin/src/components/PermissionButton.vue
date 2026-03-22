<script setup lang="ts">
import type { PermissionCode } from '@shelf/shared';
import { computed } from 'vue';
import { useAuthStore } from '@/stores/auth';

const props = defineProps<{ code: PermissionCode }>();
const authStore = useAuthStore();
const visible = computed(() => authStore.hasPermission(props.code));
</script>

<template>
  <slot v-if="visible" />
</template>
