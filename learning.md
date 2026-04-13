好的，结合刚才 bundle analyzer 的实际分析结果，我来给你一份**针对当前项目**的精准优化计划表，比之前更具体。

---

# 优化计划表（基于实际 bundle 分析）

## 基线数据（优化前）


| 指标           | 数值            |
| ------------ | ------------- |
| Stat Size    | 8.37 MB       |
| Parsed Size  | **3.05 MB**   |
| Gzipped Size | **826.64 KB** |
| chunk 数量     | 1 个（全部打在一起）   |


---

## Step 1 — 路由懒加载（难度⭐，收益⭐⭐⭐）

**改动文件**：`src/router/index.js`

**解决问题**：当前所有页面组件（含 G6/G2）在首屏全部加载，把图表页拆出去可以大幅减小首屏体积。

```js
// 改为动态 import
const ChartDemo = () => import('@/views/ChartDemo.vue')
const DataAnalysis = () => import('@/views/DataAnalysis.vue')
```

**预期效果**：

- 首屏不再加载 G6/G2（约节省 **~25% 首屏体积**）
- 产生多个 chunk 文件，按需加载

---

## Step 2 — splitChunks 拆分 vendor（难度⭐，收益⭐⭐⭐）

**改动文件**：`webpack.config.js`

**解决问题**：当前所有代码挤在 1 个 chunk，无法利用浏览器缓存；用户每次发版都要重新下载所有第三方库。

```js
optimization: {
  splitChunks: {
    chunks: 'all',
    cacheGroups: {
      vue: {
        test: /[\\/]node_modules[\\/](vue|vue-router|vuex)[\\/]/,
        name: 'chunk-vue',
        priority: 30
      },
      elementUI: {
        test: /[\\/]node_modules[\\/]element-ui[\\/]/,
        name: 'chunk-element-ui',
        priority: 20
      },
      antv: {
        test: /[\\/]node_modules[\\/]@antv[\\/]/,
        name: 'chunk-antv',
        priority: 20
      },
      vendors: {
        test: /[\\/]node_modules[\\/]/,
        name: 'chunk-vendors',
        priority: 10
      }
    }
  }
}
```

**预期效果**：

- 从 1 个 3MB chunk → 变成 5~7 个小 chunk 并行加载
- 第三方库单独缓存，业务代码更新不影响第三方库缓存

---

## Step 3 — 修复 lodash 双份问题（难度⭐，收益⭐⭐）

**改动文件**：`src/views/Home.vue`、`src/views/ChartDemo.vue`、`src/views/DataAnalysis.vue`、`webpack.config.js`

**解决问题**：当前 lodash 被打包了两份（你自己引入一份 + G6 内部一份）

**操作 A**：改写你自己的 import（按需引入）

```js
// 原来
import _ from 'lodash'
_.cloneDeep(...)
_.debounce(...)

// 改为
import cloneDeep from 'lodash/cloneDeep'
import debounce from 'lodash/debounce'
```

**操作 B**：`webpack.config.js` 的 `resolve.alias` 中强制所有人用同一份 lodash

```js
resolve: {
  alias: {
    'lodash': require.resolve('lodash')  // 强制复用同一个 lodash 实例
  }
}
```

**预期效果**：减少约 **70+ KB**（Parsed）

---

## Step 4 — Element UI 按需引入（难度⭐⭐⭐，收益⭐⭐⭐⭐⭐）

**改动文件**：`babel.config.js`、`src/main.js`、所有 Vue 组件

**解决问题**：Element UI 完整引入占了 bundle 的 ~35%，大量没用到的组件都被打包进来了

**操作**：

```bash
# 安装 babel 插件
npm install babel-plugin-component -D
```

`babel.config.js` 添加：

```js
plugins: [
  ['component', { libraryName: 'element-ui', styleLibraryName: 'theme-chalk' }]
]
```

`main.js` 只引入实际用到的组件：

```js
import { Button, Form, FormItem, Input, Table, TableColumn,
         Menu, MenuItem, Card, Divider, Alert, Row, Col,
         Tag, Descriptions, DescriptionsItem, Rate, Switch,
         Message, Statistic } from 'element-ui'

[Button, Form, ...].forEach(comp => Vue.use(comp))
Vue.prototype.$message = Message
```

**预期效果**：Element UI 体积从 ~~1MB → **~~200 KB**，节省最多

---

## Step 5 — vue.esm.js 换成 runtime 版（难度⭐，收益⭐）

**改动文件**：`webpack.config.js`

**解决问题**：当前使用含模板编译器的完整版 Vue，但 `.vue` 文件已由 `vue-loader` 预编译，运行时不需要编译器

```js
resolve: {
  alias: {
    // 原来
    'vue$': 'vue/dist/vue.esm.js',
    // 改为
    'vue$': 'vue/dist/vue.runtime.esm.js'
  }
}
```

**预期效果**：节省约 **30 KB**（Parsed）

---

## Step 6 — CSS 单独提取（难度⭐⭐，收益⭐⭐）

**改动文件**：`webpack.config.js`

**解决问题**：当前 CSS 内联在 JS 中（style-loader），导致 JS 体积虚高，且 CSS 无法被浏览器并行加载

```bash
npm install mini-css-extract-plugin -D
```

```js
// 用 MiniCssExtractPlugin.loader 替换 style-loader
{
  test: /\.css$/,
  use: [MiniCssExtractPlugin.loader, 'css-loader']
}

plugins: [new MiniCssExtractPlugin({ filename: 'css/[name].[contenthash:8].css' })]
```

**预期效果**：JS 体积减小（CSS 单独文件），CSS 和 JS 并行下载，页面渲染更快

---

## Step 7 — 开启构建缓存（难度⭐，收益：构建速度 ⭐⭐⭐⭐）

**改动文件**：`webpack.config.js`

**解决问题**：当前每次 build 都是全量编译，项目大了之后构建极慢

```js
module.exports = {
  cache: {
    type: 'filesystem'  // 开启文件系统级持久缓存
  }
}
```

**预期效果**：二次构建速度提升 **70~90%**（当前 110s → 约 10~20s）

---

## 完整执行顺序与预期体积变化

```
基线：Parsed 3.05 MB / Gzip 826 KB
         │
         ▼ Step 1：路由懒加载
         首屏约 2.2 MB（G6/G2 拆出去了）
         │
         ▼ Step 2：splitChunks
         变成多个 chunk，单个最大约 1.5 MB，可并行加载
         │
         ▼ Step 3：lodash 去重
         总体积约减少 70 KB
         │
         ▼ Step 4：Element UI 按需引入（最关键）
         总体积预计降至约 1.8 MB（节省约 1.2 MB）
         │
         ▼ Step 5：vue runtime 版
         再省约 30 KB
         │
         ▼ Step 6：CSS 提取
         JS 体积减小，CSS 独立并行加载
         │
         ▼ Step 7：构建缓存
         构建时间大幅缩短（体积不变，速度提升）
         │
         ▼ 目标终态
         Parsed 总量约 1.6~1.8 MB
         Gzip 约 400~500 KB
         首屏 Gzip < 200 KB（因为懒加载）
```

---

## 操作建议

每完成一个 Step 就执行一次 `npm run build`，对比 bundle analyzer 的变化，这样你能清楚看到每一步的优化收益。

需要开始执行时，**切换到 Agent 模式**，我可以逐步修改文件并记录每步的体积数据。