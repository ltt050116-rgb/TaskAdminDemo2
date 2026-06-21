import { defineStore } from 'pinia'

export const useAdminStore = defineStore('admin', {
  state() {
    return {
      token: localStorage.getItem('adminToken') || '',
      username: localStorage.getItem('adminName') || '',
      role: localStorage.getItem('adminRole') || ''
    }
  },
  actions: {
    // 登录存储信息
    setAdmin(data) {
      this.token = data.token
      this.username = data.name
      this.role = data.role
      localStorage.setItem('adminToken', data.token)
      localStorage.setItem('adminName', data.name)
      localStorage.setItem('adminRole', data.role)
    },
    // 退出登录清空
    logout() {
      this.token = ''
      this.username = ''
      this.role = ''
      localStorage.removeItem('adminToken')
      localStorage.removeItem('adminName')
      localStorage.removeItem('adminRole')
    }
  },
  getters: {
    isLogin: state => !!state.token
  }
})