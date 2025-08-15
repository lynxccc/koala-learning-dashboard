import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import legacy from '@vitejs/plugin-legacy' // 1. 引入 legacy 插件

// https://vite.dev/config/
export default defineConfig({
  plugins: [vue(),
    legacy({ // 2. 调用 legacy 插件
      targets: ['defaults', 'not IE 11']
    })
  ],
})
