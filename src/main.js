import Vue from 'vue'
import App from './App.vue'
import router from './router'
import store from './store'

// Step 4：Element UI 按需引入（配合 babel-plugin-component 自动处理样式）
import {
  Button,
  Card,
  Alert,
  Divider,
  Table,
  TableColumn,
  Form,
  FormItem,
  Input,
  Switch,
  Rate,
  Row,
  Col,
  Menu,
  MenuItem,
  Statistic,
  Tag,
  Descriptions,
  DescriptionsItem,
  Message
} from 'element-ui'

const components = [
  Button, Card, Alert, Divider, Table, TableColumn,
  Form, FormItem, Input, Switch, Rate,
  Row, Col, Menu, MenuItem,
  Statistic, Tag, Descriptions, DescriptionsItem
]
components.forEach(comp => Vue.use(comp))

// Message 是服务型组件，挂载到原型而非 Vue.use
Vue.prototype.$message = Message

Vue.config.productionTip = false

new Vue({
  router,
  store,
  render: h => h(App)
}).$mount('#app')
