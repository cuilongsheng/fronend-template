import pkg from '../package.json'

function normalizeVersion(version: string) {
  // ^18.2.0 / ~18.2.0 / >=18.2.0 → 18.2.0
  return version.replace(/^[~^>=< ]+/, '')
}

export const cdnDeps = {
  react: {
    version: normalizeVersion(pkg.dependencies.react),
    global: 'React',
    urls: {
      prod: (v: string) => `https://cdn.jsdelivr.net/npm/react@${v}/umd/react.production.min.js`,
      dev: (v: string) => `https://cdn.jsdelivr.net/npm/react@${v}/umd/react.development.js`,
    },
  },
  'react-dom': {
    version: normalizeVersion(pkg.dependencies['react-dom']),
    global: 'ReactDOM',
    urls: {
      prod: (v: string) =>
        `https://cdn.jsdelivr.net/npm/react-dom@${v}/umd/react-dom.production.min.js`,
      dev: (v: string) =>
        `https://cdn.jsdelivr.net/npm/react-dom@${v}/umd/react-dom.development.js`,
    },
  },

  'react-dom/client': {
    version: normalizeVersion(pkg.dependencies['react-dom']),
    global: 'ReactDOMClient', // 实际上 esm.sh 不需要 global
    urls: {
      prod: (v: string) => `https://esm.sh/react-dom@${v}/client?bundle`,
    },
  },
}
