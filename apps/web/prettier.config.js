import baseConfig from '@repo/prettier-config';

/** @type {import('prettier').Config} */

export default {
  ...baseConfig,
  plugins: [...baseConfig.plugins, 'prettier-plugin-tailwindcss'],
};
