module.exports = {
  presets: [
    [
      '@babel/preset-env',
      {
        targets: {
          browsers: ['> 1%', 'last 2 versions', 'not dead']
        },
        useBuiltIns: false
      }
    ]
  ],
  plugins: [
    // Step 4：Element UI 按需引入
    // 自动将 import { Button } from 'element-ui' 转换为只引入对应组件的 JS + CSS
    [
      'component',
      {
        libraryName: 'element-ui',
        styleLibraryName: 'theme-chalk'
      }
    ]
  ]
}
