// 环境变量
interface ImportMetaEnv {
  readonly VITE_APP_ENV: 'development' | 'test' | 'production'
  readonly VITE_API_BASE_URL: string // import.meta.env.VITE_API_BASE_URL
  readonly VITE_APP_TITLE: string
  readonly VITE_BUILD_VERSION: string
  readonly VITE_SENTRY_DSN?: string
  readonly VITE_GA_MEASUREMENT_ID?: string
}

interface ImportMeta {
  readonly env: ImportMetaEnv
}
