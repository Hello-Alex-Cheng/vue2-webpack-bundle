<template>
  <div class="home">
    <el-card class="intro-card">
      <div slot="header">
        <span>Vue2 + Webpack Bundle 体积分析实验</span>
      </div>
      <p class="intro-text">
        本项目用于演示 webpack 打包产物的体积分析，初始版本不添加任何优化配置，
        以便观察各个 chunk 的原始大小。后续通过逐步调整 webpack 配置来对比优化效果。
      </p>
      <el-divider />
      <h3>当前引入的依赖</h3>
      <el-table :data="dependencies" stripe style="width: 100%; margin-top: 12px;">
        <el-table-column prop="name" label="依赖名称" width="200" />
        <el-table-column prop="version" label="版本" width="150" />
        <el-table-column prop="desc" label="说明" />
      </el-table>
    </el-card>

    <el-card class="form-card" style="margin-top: 20px;">
      <div slot="header"><span>Element UI 组件示例</span></div>
      <el-form :model="form" label-width="100px" style="max-width: 480px;">
        <el-form-item label="用户名">
          <el-input v-model="form.username" placeholder="请输入用户名" />
        </el-form-item>
        <el-form-item label="描述">
          <el-input v-model="form.desc" type="textarea" :rows="3" placeholder="请输入描述" />
        </el-form-item>
        <el-form-item label="开关">
          <el-switch v-model="form.enabled" />
        </el-form-item>
        <el-form-item label="评分">
          <el-rate v-model="form.rate" />
        </el-form-item>
        <el-form-item>
          <el-button type="primary" @click="handleSubmit">提交</el-button>
          <el-button @click="handleReset">重置</el-button>
        </el-form-item>
      </el-form>
    </el-card>

    <some-component />
  </div>
</template>

<script>
import cloneDeep from 'lodash/cloneDeep'
import SomeComponent from '@/components/SomeComponent.vue'

export default {
  name: 'Home',
  components: { SomeComponent },
  data() {
    return {
      form: {
        username: '',
        desc: '',
        enabled: true,
        rate: 3
      },
      dependencies: [
        { name: 'vue', version: '^2.7.14', desc: '渐进式 JavaScript 框架' },
        { name: 'vue-router', version: '^3.6.5', desc: '官方路由管理器' },
        { name: 'vuex', version: '^3.6.2', desc: '状态管理模式' },
        { name: 'element-ui', version: '^2.15.13', desc: 'Vue2 UI 组件库（完整引入）' },
        { name: 'lodash', version: '^4.17.21', desc: 'JavaScript 工具函数库' },
        { name: 'axios', version: '^1.6.2', desc: 'HTTP 请求库' },
        { name: '@antv/g6', version: '^4.8.10', desc: '图可视化引擎（关系图）' },
        { name: '@antv/g2', version: '^4.2.10', desc: '统计图表可视化库' }
      ]
    }
  },
  methods: {
    handleSubmit() {
      // 使用 lodash cloneDeep 深拷贝表单数据
      const formCopy = cloneDeep(this.form)
      this.$message.success(`提交成功，用户名：${formCopy.username || '（未填写）'}`)
    },
    handleReset() {
      this.form = cloneDeep({ username: '', desc: '', enabled: true, rate: 3 })
      this.$message.info('表单已重置')
    }
  }
}
</script>

<style scoped>
.home {
  padding: 8px 0;
}

.intro-text {
  color: #606266;
  line-height: 1.8;
  font-size: 14px;
}

h3 {
  color: #303133;
  font-size: 15px;
  margin-top: 8px;
}
</style>
