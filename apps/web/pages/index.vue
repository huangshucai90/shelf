<script setup lang="ts">
const features = [
  '官网前台、管理后台、接口服务统一 Monorepo 管理',
  '权限模型支持页面权限 + 按钮权限',
  'NestJS + Prisma + PostgreSQL + Redis 开箱即用',
  'Docker Compose 一键拉起整套开发/演示环境',
];
</script>

<template>
  <main class="page">
    <section class="hero">
      <p class="badge">Shelf Starter</p>
      <h1>适合外包接单的全栈基础框架</h1>
      <p class="desc">
        以 Nuxt + Vue Admin + NestJS 为核心，预置权限、角色、第三方 SDK、容器部署与示例页面，帮助你后续项目不再从 0 开始。
      </p>
      <div class="cta">
        <a href="http://localhost:3002" target="_blank">查看后台示例</a>
        <a href="http://localhost:3000/api/health" target="_blank" class="ghost">接口健康检查</a>
      </div>
    </section>

    <section class="grid">
      <article v-for="item in features" :key="item">
        <h2>{{ item }}</h2>
      </article>
    </section>
  </main>
</template>

<style scoped>
:global(body) {
  margin: 0;
  font-family: Inter, system-ui, sans-serif;
  background: #0b1020;
  color: #fff;
}
.page { max-width: 1100px; margin: 0 auto; padding: 72px 24px; }
.hero { padding: 48px; border-radius: 24px; background: linear-gradient(135deg, #18213d, #0f172a); box-shadow: 0 20px 50px rgba(0,0,0,.3); }
.badge { display:inline-block; padding: 6px 12px; border-radius: 999px; background:#2563eb; font-size: 14px; }
h1 { font-size: 52px; margin: 16px 0; }
.desc { max-width: 720px; line-height: 1.8; color:#cbd5e1; }
.cta { display:flex; gap:16px; margin-top:24px; }
a { color:#fff; text-decoration:none; background:#2563eb; padding:12px 18px; border-radius:12px; }
.ghost { background:transparent; border:1px solid #475569; }
.grid { display:grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); gap:16px; margin-top:28px; }
article { padding: 24px; border-radius: 18px; background:#111827; color:#dbeafe; }
h2 { font-size: 18px; line-height:1.6; margin:0; }
</style>
