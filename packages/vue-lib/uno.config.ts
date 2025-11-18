import {
  defineConfig,
  presetAttributify,
  presetIcons,
  transformerDirectives,
  presetWind3,
} from 'unocss'

export default defineConfig({
  presets: [
    presetWind3({
      preflight: false,
    }),
    presetAttributify(),
    presetIcons(),
  ],
  transformers: [transformerDirectives()],
})
