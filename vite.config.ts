import react from '@vitejs/plugin-react';
import { defineConfig, loadEnv } from 'vite';
import checker from 'vite-plugin-checker';
import viteCompression from 'vite-plugin-compression';
import viteImagemin from 'vite-plugin-imagemin';
import tsconfigPaths from 'vite-tsconfig-paths';
import { createManualChunks } from './build/createManualChunks';
import { cdnDeps } from './scripts/cdn';
import tailwindcss from '@tailwindcss/vite';


export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '')
  const isProduction = mode === 'production'
  const externalDeps = Object.keys(cdnDeps)

  // 验证必要环境变量
  const requiredVars = ['VITE_API_BASE_URL', 'VITE_PUBLIC_PATH']
  if (isProduction) {
    for (const varName of requiredVars) {
      if (!env[varName]) {
        console.warn(`⚠️  Warning: ${varName} is not set in production mode`)
        throw new Error(`${varName} is required in production`)
      }
    }
  }

  // 双压缩策略
  // 同时生成 .gz 和 .br，让服务器决定用哪个
  const compressionPlugins = [
    // Gzip 压缩   **压缩文件需要服务器配置才能生效**
    viteCompression({
      verbose: true,
      disable: !isProduction, // 仅生产环境启用
      threshold: 10240, // 10KB 以上压缩
      algorithm: 'gzip',
      ext: '.gz',
      compressionOptions: {
        level: 9, // 最高压缩级别
      },
      filter: file => {
        // 文本类文件压缩效果好
        if (/\.(js|css|json|svg|xml|txt)$/.test(file)) return true
        // 图片压缩效果有限，跳过
        if (/\.(jpg|png|webp|avif)$/.test(file)) return false
        return true
      },
      deleteOriginFile: false, // 重要：保留源文件作为回退
    }),
    // Brotli 压缩（更高效，但兼容性略差）
    viteCompression({
      algorithm: 'brotliCompress',
      ext: '.br',
      threshold: 10240,
    }),
  ]

  return {
    base: env.VITE_PUBLIC_PATH || '/',
    define: {
      __DEV__: mode === 'development',
      __APP_VERSION__: JSON.stringify(process.env.npm_package_version || '1.0.0'),
    },
    plugins: [
      tsconfigPaths(),
      react(),
      tailwindcss(),
      {
        name: 'inject-cdn',
        transformIndexHtml(html: string) {
          if (!isProduction) return html
          const scripts = Object.values(cdnDeps)
            .map(dep => {
              const url = dep.urls.prod(dep.version)
              return `<script src="${url}" crossorigin></script>`
            })
            .join('\n')

          // 替换标记
          return html.replace('<!-- CDN_SCRIPTS -->', scripts)
        },
      },
      checker({
        typescript: true, // 启用TS检查
      }),
      ...(isProduction ? compressionPlugins : []),
      ...(isProduction?[
        viteImagemin({
          gifsicle: { optimizationLevel: 7, interlaced: false },
          optipng: { optimizationLevel: 7 },
          mozjpeg: { quality: 75 },
          pngquant: { quality: [0.7, 0.85], speed: 4 },
          svgo: {
            plugins: [{ name: 'removeViewBox' }, { name: 'removeEmptyAttrs', active: false }],
          },
        })
      ]: []),
    ].filter(Boolean),
    build: {
      target: 'es2015',
      outDir: 'dist',
      assetsDir: 'assets',
      cssCodeSplit: true, // 启用 CSS 代码拆分
      sourcemap: !isProduction, // 生产环境关闭 sourcemap
      minify: 'esbuild', // 使用 esbuild 压缩（速度快）
      chunkSizeWarningLimit: 1000,
      manifest: true, // 生成 manifest.json 映射文件
      rollupOptions: {
        external: isProduction ? externalDeps : [],
        output: {
          format: 'es',
          ...(isProduction && { manualChunks: createManualChunks({ cdnDeps, isProduction }) }),
          chunkFileNames: 'assets/js/[name]-[hash].js',
          entryFileNames: 'assets/js/[name]-[hash].js',
          assetFileNames: ({ name }) => {
            if (/\.(png|jpe?g|gif|svg|webp)$/.test(name ?? '')) {
              return 'assets/images/[name]-[hash][extname]'
            }
            if (/\.(woff2?|eot|ttf|otf)$/.test(name ?? '')) {
              return 'assets/fonts/[name]-[hash][extname]'
            }
            return 'assets/[name]-[hash][extname]'
          },
        },
      },
    },
    server: {
      host: '127.0.0.1',
      port: 3000,
      open: true,
      cors: true,
      ...(env.VITE_API_BASE_URL && {
        proxy: {
          '/api': {
            target: env.VITE_API_BASE_URL,
            changeOrigin: true,
            rewrite: (path: string) => path.replace(/^\/api/, ''),
          },
        },
      }),
    },
  }
})