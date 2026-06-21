import { createRouter, createWebHistory } from 'vue-router'
import { useAdminStore } from '../stores/user'

// 路由懒加载
const Login = () => import('../views/Login.vue')
const Layout = () => import('../views/Layout.vue')
const Dashboard = () => import('../views/Dashboard.vue')
const TaskList = () => import('../views/TaskList.vue')
const TaskDetail = () => import('../views/TaskDetail.vue')
const TaskCreate = () => import('../views/TaskCreate.vue')
const UserManage = () => import('../views/UserManage.vue')

const routes = [
  { path: '/', redirect: '/login' },
  { path: '/login', component: Login },
  {
    path: '/admin',
    component: Layout,
    redirect: '/admin/dashboard',
    meta: { needLogin: true },
    children: [
      { path: 'dashboard', component: Dashboard },
      { path: 'task/list', component: TaskList },
      { path: 'task/create', component: TaskCreate },
      { path: 'task/detail/:id', component: TaskDetail },
      { path: 'user/manage', component: UserManage }
    ]
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

// 全局路由守卫：未登录跳登录页
router.beforeEach((to, from, next) => {
  const adminStore = useAdminStore()
  if(to.meta.needLogin && !adminStore.isLogin) {
    next('/login')
  } else {
    next()
  }
})

export default router