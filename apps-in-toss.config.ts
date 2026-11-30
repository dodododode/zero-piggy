import { defineConfig } from '@apps-in-toss/web-framework/config';

export default defineConfig({
  appName: 'zero-piggy',
  permissions: [],
  navigationBar: {
    withBackButton: true,
    withHomeButton: true,
  },
  webBundleDir: 'dist',
});
