import Vue from 'vue'
import Vuex from 'vuex'

Vue.use(Vuex)

export default new Vuex.Store({
  state: {
    count: 0,
    userInfo: {
      name: '实验用户',
      role: 'developer'
    }
  },
  getters: {
    doubleCount: state => state.count * 2,
    userName: state => state.userInfo.name
  },
  mutations: {
    INCREMENT(state) {
      state.count++
    },
    DECREMENT(state) {
      state.count--
    },
    RESET_COUNT(state) {
      state.count = 0
    },
    SET_USER_NAME(state, name) {
      state.userInfo.name = name
    }
  },
  actions: {
    increment({ commit }) {
      commit('INCREMENT')
    },
    decrement({ commit }) {
      commit('DECREMENT')
    },
    resetCount({ commit }) {
      commit('RESET_COUNT')
    }
  }
})
