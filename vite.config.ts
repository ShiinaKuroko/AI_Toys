import { defineConfig } from 'vite'

export default defineConfig({
  // Toy 运行在 /toy/<path>/ 子目录下，静态资源必须使用相对路径
  base: './',
  build: {
    // 不上传 sourcemap，减小包体与文件数
    sourcemap: false,
    // 小于 4KB 的零碎资源自动内联，减少散装文件数
    assetsInlineLimit: 4096,
  },
})
