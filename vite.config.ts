import { resolve } from 'node:path'
import react from '@vitejs/plugin-react'
import { defineConfig, loadEnv } from 'vite'
import checker from 'vite-plugin-checker'
import viteImagemin from 'vite-plugin-imagemin'

// 后续需要再配置外部化CDN
// const shouldExternalize = [
//   // 🥇 第一梯队：体积巨大（>200KB）
//   'echarts', // 图表库 700KB+
//   'monaco-editor', // 代码编辑器 2MB+
//   'pdfjs-dist', // PDF 阅读器 1MB+
//   'three', // 3D 引擎 500KB+

//   // 🥈 第二梯队：常用但体积中等
//   'antd', // UI 库 500KB+
//   'element-plus', // UI 库 400KB+
//   'xlsx', // Excel 处理 300KB+
//   'html2canvas', // 截图工具 200KB+
// ]
const aliases = [
  'api',
  'assets',
  'components',
  'hooks',
  'router',
  'store',
  'styles',
  'types',
  'utils',
] as const

const alias: Record<string, string> = aliases.reduce(
  (acc: Record<string, string>, key) => {
    acc[`@${key}`] = resolve(__dirname, `src/${key}`)
    return acc
  },
  {
    '@': resolve(__dirname, 'src'),
  },
)

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '')

  // 验证必要环境变量
  const requiredVars = ['VITE_API_URL']
  if (mode === 'production') {
    for (const varName of requiredVars) {
      if (!env[varName]) {
        console.warn(`⚠️  Warning: ${varName} is not set in production mode`)
        throw new Error(`${varName} is required in production`)
      }
    }
  }

  return {
    plugins: [
      react(),
      checker({
        typescript: true, // 启用TS检查
        // eslint: { // 等待 vite-plugin-checker 支持 ESLint 9
        //   lintCommand: 'eslint "./src/**/*.{ts,tsx}"',
        //   dev: {
        //     logLevel: ['error'], // 只显示错误，避免警告刷屏
        //   },
        // },
      }),
      // 图片资源优化
      viteImagemin({
        gifsicle: { optimizationLevel: 7, interlaced: false },
        mozjpeg: { quality: 80 },
        pngquant: { quality: [0.8, 0.9], speed: 4 },
        svgo: {
          plugins: [
            { name: 'removeViewBox' },
            { name: 'removeEmptyAttrs', active: false },
            { name: 'removeUselessStrokeAndFill' },
          ],
        },
      }),
    ],

    define: {
      __DEV__: mode === 'development',
      __APP_VERSION__: JSON.stringify(process.env.npm_package_version || '1.0.0'),
    },

    resolve: {
      alias,
    },

    build: {
      rollupOptions: {
        output: {
          manualChunks(id: string) {
            const match = id.match(/[\\/]node_modules[\\/](.*?)([\\/]|$)/)
            if (!match) return

            const packageName = match[1] || ''

            if (['react', 'react-dom', 'scheduler'].includes(packageName)) {
              return 'react-core'
            }
            if (packageName.startsWith('react-router')) {
              return 'router'
            }
            if (['mobx', 'redux', 'zustand', 'recoil'].some(lib => packageName.includes(lib))) {
              return 'state'
            }
            if (['antd', 'mui', 'element-plus', 'chakra'].some(ui => packageName.includes(ui))) {
              return 'ui'
            }
            if (
              ['lodash', 'axios', 'dayjs', 'moment', 'date-fns'].some(util =>
                packageName.includes(util),
              )
            ) {
              return 'utils'
            }
            return 'vendor'
          },
          // 更精细的hash策略
          chunkFileNames: 'assets/js/[name]-[hash:8].js',
          entryFileNames: 'assets/js/[name]-[hash:8].js',
          assetFileNames: ({ name }) => {
            if (/\.(png|jpe?g|gif|svg|webp)$/.test(name ?? '')) {
              return 'assets/images/[name]-[hash:8][extname]'
            }
            if (/\.(woff2?|eot|ttf|otf)$/.test(name ?? '')) {
              return 'assets/fonts/[name]-[hash:8][extname]'
            }
            return 'assets/[name]-[hash:8][extname]'
          },
        },
      },
      chunkSizeWarningLimit: 1500, // ⚠️ chunk超过1500KB警告（默认500）
      sourcemap: env.VITE_SOURCE_MAP === 'true',
      reportCompressedSize: false, // 关闭压缩大小报告（提升构建速度）
      emptyOutDir: true, // 构建前清空输出目录
      assetsInlineLimit: 4096, // 4KB以下图片转base64
    },

    server: {
      port: 3000,
      open: true,
      proxy: {
        '/api': {
          target: env.VITE_API_URL || 'http://localhost:8080',
          changeOrigin: true,
          rewrite: path => path.replace(/^\/api/, ''),
        },
      },
    },

    css: {
      devSourcemap: mode === 'development',
    },
  }
})
