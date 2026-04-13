const path = require('path')
const HtmlWebpackPlugin = require('html-webpack-plugin')
const { VueLoaderPlugin } = require('vue-loader')
const { BundleAnalyzerPlugin } = require('webpack-bundle-analyzer')
const MiniCssExtractPlugin = require('mini-css-extract-plugin')
const TerserPlugin = require('terser-webpack-plugin')
const CssMinimizerPlugin = require('css-minimizer-webpack-plugin')
const CompressionPlugin = require('compression-webpack-plugin')

module.exports = (env, argv) => {
  const isProd = argv.mode === 'production'

  return {
    entry: './src/main.js',
    cache: {
      type: 'filesystem'  // 开启文件系统级持久缓存
    },
    output: {
      path: path.resolve(__dirname, 'dist'),
      filename: isProd ? 'js/[name].[contenthash:8].js' : 'js/[name].js',
      chunkFilename: isProd ? 'js/[name].[contenthash:8].chunk.js' : 'js/[name].chunk.js',
      clean: true
    },

    resolve: {
      extensions: ['.js', '.vue', '.json'],
      alias: {
        '@': path.resolve(__dirname, 'src'),
        // Step 5：使用 runtime 版 Vue，去除模板编译器（.vue 文件已由 vue-loader 预编译，无需运行时编译器）
        'vue$': 'vue/dist/vue.runtime.esm.js',
        'lodash': path.resolve(__dirname, 'node_modules/lodash') // 强制复用同一个 lodash 目录，解决多份打包问题
      }
    },

    module: {
      rules: [
        {
          test: /\.vue$/,
          loader: 'vue-loader'
        },
        {
          test: /\.js$/,
          exclude: /node_modules/,
          use: {
            loader: 'babel-loader'
          }
        },
        {
          test: /\.css$/,
          // Step 6：生产环境用 MiniCssExtractPlugin.loader 提取为独立 CSS 文件
          // 开发环境保留 style-loader，支持 HMR 热更新
          use: [
            isProd ? MiniCssExtractPlugin.loader : 'style-loader',
            'css-loader'
          ]
        },
        {
          test: /\.(png|jpg|gif|svg|woff|woff2|eot|ttf|otf)$/,
          type: 'asset/resource',
          generator: {
            filename: 'assets/[name].[hash:8][ext]'
          }
        }
      ]
    },

    plugins: [
      new VueLoaderPlugin(),
      new HtmlWebpackPlugin({
        template: './public/index.html',
        filename: 'index.html'
      }),
      // Step 6：生产环境提取 CSS 为独立文件，与 JS 并行加载，避免 FOUC
      ...(isProd ? [new MiniCssExtractPlugin({
        filename: 'css/[name].[contenthash:8].css',
        chunkFilename: 'css/[name].[contenthash:8].chunk.css'
      })] : []),
      // Step 7：Gzip 预压缩，生成 .gz 文件供 Nginx gzip_static 直接使用
      ...(isProd ? [new CompressionPlugin({
        algorithm: 'gzip',
        test: /\.(js|css|html|svg)$/,
        threshold: 10240,    // 仅压缩 > 10 KB 的文件
        minRatio: 0.8        // 压缩率不佳时跳过（原始大小 × 0.8 > 压缩后大小才压缩）
      })] : []),
      // 取消注释以下代码可启用 bundle 体积分析（后续优化实验时使用）
      new BundleAnalyzerPlugin()
    ],

    devServer: {
      port: 8080,
      hot: true,
      open: true,
      historyApiFallback: true
    },

    // Step 2 & 3：splitChunks 拆分 vendor + 修复 lodash 双份问题
    // Step 5（Tree Shaking）：配合 package.json 的 sideEffects 声明，
    //   webpack production 模式默认开启 usedExports，标记未使用的导出
    //   mode:'production' 同时自动开启 Scope Hoisting（moduleIds: 'deterministic'）
    optimization: {
      // Step 6：JS 压缩（TerserPlugin）+ CSS 压缩（CssMinimizerPlugin）
      minimizer: isProd ? [
        new TerserPlugin({
          parallel: true,              // 多进程并行压缩，充分利用 CPU
          terserOptions: {
            compress: {
              drop_console: true,      // 去除所有 console.log
              drop_debugger: true      // 去除 debugger
            }
          }
        }),
        new CssMinimizerPlugin()       // 压缩提取出的 CSS 文件
      ] : [],
      splitChunks: {
        chunks: 'all',
        cacheGroups: {
          // lodash 单独抽成一个 chunk（priority 最高，确保不被其他 cacheGroup 吞掉）
          // 解决 element-ui 和 dagre 各自打入一份 lodash 的问题
          lodash: {
            test: /[\\/]node_modules[\\/]lodash[\\/]/,
            name: 'chunk-lodash',
            priority: 40,
            chunks: 'all'
          },
          // Vue 全家桶单独一个 chunk
          vue: {
            test: /[\\/]node_modules[\\/](vue|vue-router|vuex)[\\/]/,
            name: 'chunk-vue',
            priority: 30,
            chunks: 'all'
          },
          // Element UI 单独一个 chunk（体积最大，单独缓存收益最高）
          elementUI: {
            test: /[\\/]node_modules[\\/]element-ui[\\/]/,
            name: 'chunk-element-ui',
            priority: 20,
            chunks: 'all'
          },
          // AntV（G6 + G2）及其直接依赖（regl、dagre、d3-* 等）单独一个 chunk
          // 扩展正则覆盖 G6 的底层依赖，避免它们散落到 chunk-vendors
          antv: {
            test: /[\\/]node_modules[\\/](@antv|regl|dagre|dagre-compound|d3-[a-z-]+|ml-matrix|g-canvas|g-base|g-math|g-svg|g-webgl)[\\/]/,
            name: 'chunk-antv',
            priority: 20,
            chunks: 'all'
          },
          // 其余 node_modules 统一归入 vendors chunk
          vendors: {
            test: /[\\/]node_modules[\\/]/,
            name: 'chunk-vendors',
            priority: 10,
            chunks: 'all'
          }
        }
      }
    }
  }
}
