import type { App } from 'vue';
import { directive } from './directives';

export function init(app: App) {
  app.use(directive);
  // app.config.globalProperties.$isDev = process.env.NODE_ENV === 'development' || process.env.NODE_ENV === 'test';
}

export default {
  init,
};
