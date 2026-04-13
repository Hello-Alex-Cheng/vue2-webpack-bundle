<template>
  <div id="app">
    <el-menu
      mode="horizontal"
      :default-active="$route.path"
      router
      background-color="#2c3e50"
      text-color="#ecf0f1"
      active-text-color="#42b983"
    >
      <el-menu-item index="/">首页</el-menu-item>
      <el-menu-item index="/chart">图表展示</el-menu-item>
      <el-menu-item index="/analysis">数据分析</el-menu-item>
    </el-menu>

    <div class="main-content">
      <router-view />
    </div>
  </div>
</template>

<script>
export default {
  name: 'App'
}
</script>

<style>
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  font-family: 'Helvetica Neue', Helvetica, 'PingFang SC', 'Hiragino Sans GB',
    'Microsoft YaHei', '微软雅黑', Arial, sans-serif;
  background-color: #f5f7fa;
  color: #303133;
}

#app {
  min-height: 100vh;
}

.main-content {
  padding: 24px;
  max-width: 1200px;
  margin: 0 auto;
}
</style>
