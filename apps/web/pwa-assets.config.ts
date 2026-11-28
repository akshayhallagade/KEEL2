import { defineConfig, minimal2023Preset, type Preset } from '@vite-pwa/assets-generator/config';

// Generates favicon, apple-touch, 192/512 and maskable icons from the Calm mark.
const preset: Preset = {
  ...minimal2023Preset,
  maskable: { ...minimal2023Preset.maskable, resizeOptions: { background: '#14213D' } },
  apple: { ...minimal2023Preset.apple, resizeOptions: { background: '#14213D' } },
};

export default defineConfig({
  headLinkOptions: { preset: '2023' },
  preset,
  images: ['public/keel-mark.svg'],
});
