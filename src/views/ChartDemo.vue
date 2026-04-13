<template>
  <div class="chart-demo">
    <el-row :gutter="20">
      <el-col :span="24">
        <el-card>
          <div slot="header"><span>图表展示页</span></div>
          <el-alert
            v-if="loading"
            title="数据加载中..."
            type="info"
            :closable="false"
            show-icon
          />
        </el-card>
      </el-col>
    </el-row>

    <el-row :gutter="20" style="margin-top: 20px;">
      <!-- G2 柱状图 -->
      <el-col :span="12">
        <el-card>
          <div slot="header"><span>G2 柱状图（月度销售数据）</span></div>
          <div ref="g2Container" style="height: 300px;" />
        </el-card>
      </el-col>

      <!-- G6 关系图 -->
      <el-col :span="12">
        <el-card>
          <div slot="header"><span>G6 关系图（节点关系）</span></div>
          <div ref="g6Container" style="height: 300px;" />
        </el-card>
      </el-col>
    </el-row>

    <el-row :gutter="20" style="margin-top: 20px;">
      <el-col :span="24">
        <el-card>
          <div slot="header"><span>Mock 接口数据（axios 请求）</span></div>
          <el-table :data="tableData" border style="width: 100%;">
            <el-table-column prop="id" label="ID" width="80" />
            <el-table-column prop="product" label="产品" />
            <el-table-column prop="sales" label="销量" />
            <el-table-column prop="revenue" label="收入（万元）" />
          </el-table>
        </el-card>
      </el-col>
    </el-row>
  </div>
</template>

<script>
import { Chart } from '@antv/g2'
import G6 from '@antv/g6'
import axios from 'axios'
import cloneDeep from 'lodash/cloneDeep'

// mock 数据请求：模拟 axios 请求，返回 Promise
function fetchMockData() {
  return new Promise(resolve => {
    setTimeout(() => {
      resolve([
        { id: 1, product: '产品 A', sales: 320, revenue: 128.5 },
        { id: 2, product: '产品 B', sales: 480, revenue: 192.0 },
        { id: 3, product: '产品 C', sales: 150, revenue: 60.0 },
        { id: 4, product: '产品 D', sales: 560, revenue: 224.0 },
        { id: 5, product: '产品 E', sales: 230, revenue: 92.0 }
      ])
    }, 600)
  })
}

export default {
  name: 'ChartDemo',
  data() {
    return {
      loading: true,
      tableData: [],
      g2Instance: null,
      g6Instance: null
    }
  },
  async mounted() {
    await this.loadData()
    this.initG2Chart()
    this.initG6Graph()
  },
  beforeDestroy() {
    if (this.g2Instance) {
      this.g2Instance.destroy()
    }
    if (this.g6Instance) {
      this.g6Instance.destroy()
    }
  },
  methods: {
    async loadData() {
      try {
        // 实际项目中可替换为 axios.get('/api/data')
        const data = await fetchMockData()
        this.tableData = cloneDeep(data)
      } catch (e) {
        this.$message.error('数据加载失败')
      } finally {
        this.loading = false
      }
    },

    initG2Chart() {
      const chartData = [
        { month: '1月', value: 38 },
        { month: '2月', value: 52 },
        { month: '3月', value: 61 },
        { month: '4月', value: 45 },
        { month: '5月', value: 78 },
        { month: '6月', value: 95 },
        { month: '7月', value: 110 },
        { month: '8月', value: 87 }
      ]

      const chart = new Chart({
        container: this.$refs.g2Container,
        autoFit: true,
        height: 280,
        padding: [20, 20, 40, 50]
      })

      chart.data(chartData)
      chart.scale('value', { nice: true })
      chart.tooltip({ showMarkers: false })
      chart.interaction('active-region')
      chart.interval().position('month*value').color('#5B8FF9')
      chart.render()

      this.g2Instance = chart
    },

    initG6Graph() {
      const graphData = {
        nodes: [
          { id: 'node1', label: 'Vue2', x: 150, y: 80 },
          { id: 'node2', label: 'Webpack', x: 300, y: 80 },
          { id: 'node3', label: 'Vuex', x: 80, y: 200 },
          { id: 'node4', label: 'Vue Router', x: 220, y: 200 },
          { id: 'node5', label: 'Element UI', x: 370, y: 200 }
        ],
        edges: [
          { source: 'node1', target: 'node2' },
          { source: 'node1', target: 'node3' },
          { source: 'node1', target: 'node4' },
          { source: 'node1', target: 'node5' },
          { source: 'node2', target: 'node5' }
        ]
      }

      const container = this.$refs.g6Container
      const graph = new G6.Graph({
        container,
        width: container.clientWidth || 460,
        height: 280,
        defaultNode: {
          size: 50,
          style: {
            fill: '#5B8FF9',
            stroke: '#3057d0',
            lineWidth: 2
          },
          labelCfg: {
            style: { fill: '#fff', fontSize: 12 }
          }
        },
        defaultEdge: {
          style: {
            stroke: '#aab9e8',
            lineWidth: 2,
            endArrow: true
          }
        },
        modes: {
          default: ['drag-canvas', 'zoom-canvas', 'drag-node']
        }
      })

      graph.data(graphData)
      graph.render()

      this.g6Instance = graph
    }
  }
}
</script>

<style scoped>
.chart-demo {
  padding: 8px 0;
}
</style>
