<script setup lang="ts">
import { RouterView } from 'vue-router';
import ErrorBoundary from '@/components/error-boundary/index.vue';
</script>

<template>
  <div class="base-layout">
    <ErrorBoundary>
      <RouterView />
    </ErrorBoundary>
  </div>
</template>

<style lang="less" scoped>
.base-layout {
  height: 100%;
}
</style>
