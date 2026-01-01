import { createApp } from 'vue';
import { createPinia } from 'pinia';
import App from './App.vue';
import router from './router';
import mainCommon from './main-common';

const app = createApp(App);

async function prepareApp() {
  const BY_PASS_URLS = [
    'chrome-extension://',
    '@id',
    '@vite',
    'node_modules',
    '/favicon.ico',
    'src',
  ];
  if (process.env.NODE_ENV === 'development' || process.env.NODE_ENV === 'test') {
    const { worker } = await import('./mocks/browser');
    return worker.start({
      onUnhandledRequest(req) {
        if (BY_PASS_URLS.some((url) => req.url.includes(url))) {
          return;
        }
        console.warn('Unhandled request:', req.method, req.url);
      },
    });
  }

  return Promise.resolve();
}

mainCommon.init(app);

app.use(createPinia());
app.use(router);

prepareApp().then(() => {
  app.mount('#app');
});
