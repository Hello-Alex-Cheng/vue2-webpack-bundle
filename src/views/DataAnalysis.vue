<template>
  <div class="data-analysis">
    <el-card>
      <div slot="header"><span>数据分析页</span></div>

      <el-row :gutter="20">
        <el-col :span="8">
          <el-statistic title="当前计数" :value="count" />
        </el-col>
        <el-col :span="8">
          <el-statistic title="双倍计数" :value="doubleCount" />
        </el-col>
        <el-col :span="8">
          <el-statistic title="当前用户" :value="userName" />
        </el-col>
      </el-row>

      <el-divider />

      <h3 style="margin-bottom: 16px;">Vuex 状态管理演示</h3>

      <div class="counter-section">
        <el-button type="primary" icon="el-icon-plus" @click="increment">加一</el-button>
        <span class="count-display">{{ count }}</span>
        <el-button type="danger" icon="el-icon-minus" @click="decrement">减一</el-button>
        <el-button style="margin-left: 16px;" @click="resetCount">重置</el-button>
      </div>

      <el-divider />

      <h3 style="margin-bottom: 16px;">修改用户名</h3>
      <div style="display: flex; align-items: center; gap: 12px; max-width: 400px;">
        <el-input v-model="newName" placeholder="输入新用户名" clearable />
        <el-button type="primary" @click="updateName">更新</el-button>
      </div>

      <el-divider />

      <h3 style="margin-bottom: 16px;">Lodash 工具演示（防抖搜索）</h3>
      <el-input
        v-model="searchKeyword"
        placeholder="输入关键词（300ms 防抖）"
        prefix-icon="el-icon-search"
        style="max-width: 400px;"
        @input="debouncedSearch"
      />
      <p v-if="searchResult" style="margin-top: 8px; color: #67c23a;">
        搜索结果：找到与 "{{ searchResult }}" 相关的内容
      </p>

      <el-divider />

      <h3 style="margin-bottom: 16px;">数据处理示例（lodash 数组操作）</h3>
      <el-table :data="processedData" border style="width: 100%;">
        <el-table-column prop="name" label="名称" />
        <el-table-column prop="score" label="分数" />
        <el-table-column prop="grade" label="等级" />
      </el-table>
    </el-card>
  </div>
</template>

<script>
import { mapState, mapGetters, mapActions } from 'vuex'
import _ from 'lodash'

export default {
  name: 'DataAnalysis',
  data() {
    return {
      newName: '',
      searchKeyword: '',
      searchResult: '',
      rawData: [
        { name: '指标 A', score: 92 },
        { name: '指标 B', score: 65 },
        { name: '指标 C', score: 78 },
        { name: '指标 D', score: 45 },
        { name: '指标 E', score: 88 },
        { name: '指标 F', score: 55 }
      ]
    }
  },
  computed: {
    ...mapState(['count', 'userInfo']),
    ...mapGetters(['doubleCount', 'userName']),
    processedData() {
      // 使用 lodash 对数据排序并添加等级字段
      return _.chain(this.rawData)
        .cloneDeep()
        .sortBy('score')
        .reverse()
        .map(item => ({
          ...item,
          grade: item.score >= 90 ? 'A' : item.score >= 75 ? 'B' : item.score >= 60 ? 'C' : 'D'
        }))
        .value()
    }
  },
  created() {
    // 使用 lodash debounce 防抖
    this.debouncedSearch = _.debounce(this.doSearch, 300)
  },
  methods: {
    ...mapActions(['increment', 'decrement', 'resetCount']),
    updateName() {
      if (!this.newName.trim()) {
        this.$message.warning('用户名不能为空')
        return
      }
      this.$store.commit('SET_USER_NAME', this.newName.trim())
      this.$message.success('用户名已更新')
      this.newName = ''
    },
    doSearch(val) {
      this.searchResult = val
    }
  }
}
</script>

<style scoped>
.data-analysis {
  padding: 8px 0;
}

.counter-section {
  display: flex;
  align-items: center;
  gap: 16px;
}

.count-display {
  font-size: 28px;
  font-weight: bold;
  color: #409eff;
  min-width: 60px;
  text-align: center;
}
</style>
