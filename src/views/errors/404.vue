<script setup lang="ts">
defineOptions({ name: 'NotFoundView' });
defineProps<{ path?: string }>();
import { useRouter } from 'vue-router';

const router = useRouter();

const goBack = () => {
  // 如果有历史记录，返回上一页
  if (window.history.length > 1) {
    router.back();
  } else {
    router.push('/');
  }
};

const goHome = () => {
  router.push('/');
};
</script>

<template>
  <h1>404 Not Found</h1>
  <p>路径 {{ path }} 不存在</p>
  <div class="actions">
    <button @click="goBack">返回上一页</button>
    <button @click="goHome">返回首页</button>
  </div>
</template>

<style scoped></style>
