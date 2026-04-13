# Vue2 + Webpack Bundle 体积分析实验

本项目是一个用于**分析 webpack 打包产物体积**、进行 **webpack 优化实验**的基础工程。

初始版本不做任何优化，保留最原始的打包输出，便于后续对比。

---

## 技术栈

| 类型 | 依赖 |
|------|------|
| 框架 | Vue 2.7 |
| 路由 | vue-router 3.x（Hash 模式） |
| 状态管理 | Vuex 3.x |
| UI 组件库 | Element UI 2.x（完整引入） |
| 图表 | @antv/g2、@antv/g6 |
| 工具库 | lodash、axios |
| 构建工具 | webpack 5.x |
| 分析工具 | webpack-bundle-analyzer（已安装，暂未启用） |

---

## 快速开始

### 安装依赖

```bash
npm install
```

### 开发模式（热更新）

```bash
npm run dev
```

浏览器访问 `http://localhost:8080`

### 生产打包

```bash
npm run build
```

打包产物输出至 `dist/` 目录。

---

## 查看 Bundle 体积

### 方式一：直接查看文件大小

```bash
# 打包后查看 dist/js 目录下各 chunk 文件大小
dir dist\js
```

### 方式二：启用 Bundle Analyzer（可视化）

编辑 `webpack.config.js`，取消以下两行的注释：

```js
// const { BundleAnalyzerPlugin } = require('webpack-bundle-analyzer')

// new BundleAnalyzerPlugin()
```

然后重新执行 `npm run build`，浏览器会自动打开可视化分析页面。

---

## 项目结构

```
├── src/
│   ├── main.js               # 入口：引入 Vue、Router、Store、Element UI
│   ├── App.vue               # 根组件（顶部导航）
│   ├── router/index.js       # 路由配置（Hash 模式）
│   ├── store/index.js        # Vuex 状态管理
│   ├── views/
│   │   ├── Home.vue          # 首页：Element UI 组件展示 + lodash 使用
│   │   ├── ChartDemo.vue     # 图表页：G2 柱状图 + G6 关系图 + axios mock 请求
│   │   └── DataAnalysis.vue  # 数据分析页：Vuex 状态演示 + lodash 防抖/链式操作
│   └── components/
│       └── SomeComponent.vue # 公共组件：展示并操作 Vuex 状态
├── public/index.html         # HTML 模板
├── webpack.config.js         # Webpack 配置（无任何优化项）
├── babel.config.js           # Babel 配置
└── package.json
```

---

## Webpack 优化实验路线（后续步骤）

以下是后续可以逐步添加的优化项，每次修改后重新 `npm run build` 对比体积：

1. **开启 Bundle Analyzer**：取消 `webpack-bundle-analyzer` 注释，可视化分析
2. **代码分割（splitChunks）**：将 vendor（第三方库）拆分为独立 chunk
3. **按需引入 Element UI**：使用 `babel-plugin-component` 只打包用到的组件
4. **Tree Shaking**：配置 `sideEffects` 去除未使用代码
5. **压缩优化**：使用 `TerserPlugin` 压缩 JS，`css-minimizer-webpack-plugin` 压缩 CSS
6. **CDN 外链**：将大型库（vue、element-ui 等）配置为 externals，改用 CDN 加载
7. **动态导入（懒加载路由）**：将路由组件改为 `() => import(...)` 方式

---

## 注意事项

- 当前配置**不包含任何优化**，首次打包产物体积较大，这是预期行为
- `webpack-bundle-analyzer` 已作为 devDependency 安装，但默认注释掉，不影响正常打包
- Element UI 采用**完整引入**方式，以放大初始 bundle 体积便于实验观察
