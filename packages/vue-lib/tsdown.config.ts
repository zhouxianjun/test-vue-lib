// In a pnpm workspace environment, both the default `fromVite: true` configuration
// and manually using `unplugin-vue` fail to build, causing a `__filename` redeclaration error.
// 在 pnpm workspace 环境下，无论是使用默认的 fromVite: true 配置，还是手动使用 unplugin-vue，都无法成功构建，会引发 __filename 重复声明的错误。

import { defineConfig } from 'tsdown'
// import Vue from 'unplugin-vue/rolldown'

export default defineConfig({
  platform: 'neutral',
  // plugins: [Vue({ isProduction: true })],
  fromVite: true,
  dts: { vue: true },
})

