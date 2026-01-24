const fs = require('fs')
const path = require('path')

console.log('🔍 验证构建配置...')

// 1. 检查关键文件
const requiredFiles = [
  'vite.config.ts',
  'tsconfig.app.json',
  '.env.example',
  'src/types/global.d.ts',
]

requiredFiles.forEach(file => {
  const exists = fs.existsSync(path.join(__dirname, '..', file))
  console.log(`${exists ? '✅' : '❌'} ${file}`)
})

// 2. 检查图片压缩
const distImages = path.join(__dirname, '..', 'dist', 'assets', 'images')
if (fs.existsSync(distImages)) {
  const images = fs.readdirSync(distImages)
  console.log(`📸 压缩图片数量: ${images.length}`)
}

console.log('🎉 验证完成！运行 pnpm run build 测试构建。')
