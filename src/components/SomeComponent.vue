<template>
  <el-card style="margin-top: 20px;">
    <div slot="header"><span>SomeComponent — Vuex 状态快览</span></div>
    <el-descriptions :column="2" border>
      <el-descriptions-item label="当前计数">
        <el-tag type="primary">{{ count }}</el-tag>
      </el-descriptions-item>
      <el-descriptions-item label="双倍计数">
        <el-tag type="success">{{ doubleCount }}</el-tag>
      </el-descriptions-item>
      <el-descriptions-item label="用户名">
        <el-tag type="warning">{{ userName }}</el-tag>
      </el-descriptions-item>
      <el-descriptions-item label="用户角色">
        <el-tag>{{ userRole }}</el-tag>
      </el-descriptions-item>
    </el-descriptions>

    <div style="margin-top: 16px;">
      <el-button size="small" type="primary" @click="increment">+1</el-button>
      <el-button size="small" type="danger" @click="decrement">-1</el-button>
      <el-button size="small" @click="resetCount">重置</el-button>
    </div>
  </el-card>
</template>

<script>
import { mapState, mapGetters, mapActions } from 'vuex'

export default {
  name: 'SomeComponent',
  computed: {
    ...mapState(['count']),
    ...mapGetters(['doubleCount', 'userName']),
    userRole() {
      return this.$store.state.userInfo.role
    }
  },
  methods: {
    ...mapActions(['increment', 'decrement', 'resetCount'])
  }
}
</script>
