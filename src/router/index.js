import Vue from 'vue'
import VueRouter from 'vue-router'

Vue.use(VueRouter)

const routes = [
  {
    path: '/',
    name: 'Home',
    component: () => import(/* webpackChunkName: "page-home" */ '@/views/Home.vue')
  },
  {
    path: '/chart',
    name: 'ChartDemo',
    component: () => import(/* webpackChunkName: "page-chart" */ '@/views/ChartDemo.vue')
  },
  {
    path: '/analysis',
    name: 'DataAnalysis',
    component: () => import(/* webpackChunkName: "page-analysis" */ '@/views/DataAnalysis.vue')
  }
]

const router = new VueRouter({
  mode: 'hash',
  routes
})

export default router
