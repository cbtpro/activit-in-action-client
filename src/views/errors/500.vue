<script setup lang="ts">
import { useRouter } from 'vue-router';

defineOptions({ name: 'InternalServerErrorView' });

defineProps<{
  error?: unknown;
}>();

const router = useRouter();

const goHome = () => {
  router.push('/');
};

const reload = () => {
  window.location.reload();
};
</script>

<template>
  <div class="error-page">
    <h1>页面出错了</h1>
    <p>很抱歉，页面加载或运行时发生异常</p>

    <pre v-if="error">{{ String(error) }}</pre>

    <div class="actions">
      <button @click="reload">刷新页面</button>
      <button @click="goHome">返回首页</button>
    </div>
  </div>
</template>

<style scoped>
.error-page {
  height: 100vh;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
}
.actions {
  margin-top: 16px;
  display: flex;
  gap: 12px;
}
pre {
  max-width: 80%;
  white-space: pre-wrap;
  color: #c00;
}
</style>
