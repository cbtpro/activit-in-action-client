import { describe, it, expect } from 'vitest';

import { mount } from '@vue/test-utils';
import App from '../App.vue';
import router from '../router';
import Home from '@/views/index.vue';

describe('App', () => {
  it('mounts renders properly', async (page) => {
    router.push('/');

    await router.isReady();

    const wrapper = mount(App, {
      global: {
        plugins: [router],
      },
    });

    expect(wrapper.text()).toContain('You did it!');
  });

  it('renders home page', () => {
    const wrapper = mount(Home);
    expect(wrapper.text()).toContain('You did it!');
  });
});
