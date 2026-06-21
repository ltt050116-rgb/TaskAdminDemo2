<template>
  <div class="admin-layout">
    <!-- 侧边栏 -->
    <aside class="sidebar" :class="{fold: isFold}">
      <div class="logo">任务管理后台</div>
      <ul class="menu">
        <li>
          <RouterLink to="/admin/dashboard">数据看板</RouterLink>
        </li>
        <li>
          <RouterLink to="/admin/task/list">任务列表</RouterLink>
        </li>
        <li>
          <RouterLink to="/admin/task/create">新建任务</RouterLink>
        </li>
        <li>
          <RouterLink to="/admin/user/manage">用户管理</RouterLink>
        </li>
      </ul>
    </aside>
    <!-- 右侧主区域 -->
    <div class="main-box">
      <!-- 顶部栏 -->
      <header class="header">
        <button @click="isFold = !isFold">折叠侧边栏</button>
        <div class="admin-info">
          欢迎：{{ adminStore.username }}
          <button class="btn-danger logout" @click="handleLogout">退出登录</button>
        </div>
      </header>
      <!-- 页面内容 -->
      <div class="page-content admin-container">
        <router-view />
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter, RouterLink } from 'vue-router'
import { useAdminStore } from '../stores/user'

const router = useRouter()
const adminStore = useAdminStore()
const isFold = ref(false)

const handleLogout = () => {
  adminStore.logout()
  router.push("/login")
}
</script>

<style scoped>
.admin-layout {
  display: flex;
  height: 100vh;
}
.sidebar {
  width: 220px;
  background: var(--sidebar-bg);
  color: var(--sidebar-text);
  transition: width 0.3s;
}
.sidebar.fold {
  width: 60px;
}
.logo {
  height: 60px;
  line-height: 60px;
  text-align: center;
  font-size: 18px;
  border-bottom: 1px solid #1f2937;
}
.menu li {
  height: 48px;
  line-height: 48px;
}
.menu a {
  display: block;
  padding-left: 24px;
  color: #ccc;
}
.menu a.router-link-active {
  background: var(--primary);
  color: #fff;
}
.main-box {
  flex: 1;
  display: flex;
  flex-direction: column;
  background: var(--gray-bg);
}
.header {
  height: 60px;
  background: #fff;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 20px;
  box-shadow: 0 1px 3px #ddd;
}
.admin-info {
  display: flex;
  align-items: center;
  gap: 20px;
}
.page-content {
  flex: 1;
  overflow-y: auto;
}
</style>