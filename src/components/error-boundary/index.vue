<script lang="ts">
import { defineComponent, defineOptions, h } from 'vue';
import ErrorPage from '@/views/errors/500.vue';

defineOptions({ name: 'ErrorBoundary' });

export default defineComponent({
  name: 'ErrorBoundary',

  data() {
    return {
      error: null as unknown,
    };
  },

  errorCaptured(err) {
    this.error = err;
    return false; // 阻止继续向上传播
  },

  render() {
    if (this.error) {
      return h(ErrorPage, { error: this.error });
    }
    return this.$slots.default?.();
  },
});
</script>
