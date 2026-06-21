// 任务状态枚举
export const taskStatusMap = {
  0: '待处理',
  1: '进行中',
  2: '已完成',
  3: '已作废'
}
// 任务优先级
export const taskPriorityMap = {
  1: '低',
  2: '中',
  3: '高'
}

// 模拟任务列表
export const taskMockList = [
  {
    id: 1,
    title: "前端商城页面优化",
    desc: "优化商品列表懒加载、购物车计算逻辑",
    status: 1,
    priority: 3,
    createTime: "2026-06-01",
    handler: "张三",
    tags: ["Vue3", "Vite"]
  },
  {
    id: 2,
    title: "后台任务系统开发",
    desc: "搭建vue3后台管理基础框架，实现CRUD",
    status: 0,
    priority: 2,
    createTime: "2026-06-05",
    handler: "李四",
    tags: ["Pinia", "Router"]
  },
  {
    id: 3,
    title: "接口统一封装重构",
    desc: "优化axios请求拦截，统一错误处理",
    status: 2,
    priority: 2,
    createTime: "2026-06-03",
    handler: "张三",
    tags: ["Axios"]
  },
  {
    id: 4,
    title: "线上bug修复",
    desc: "商城结算价格计算异常问题",
    status: 3,
    priority: 1,
    createTime: "2026-06-02",
    handler: "王五",
    tags: ["紧急修复"]
  },
  {
    id: 5,
    title: "简历项目文档编写",
    desc: "整理两个vue项目说明、功能亮点",
    status: 1,
    priority: 2,
    createTime: "2026-06-10",
    handler: "自己",
    tags: ["实习简历"]
  }
]

// 系统用户列表
export const userMockList = [
  { id:1, name:"超级管理员", account:"admin", role:"admin" },
  { id:2, name:"开发张三", account:"zhangsan", role:"dev" },
  { id:3, name:"测试李四", account:"lisi", role:"test" },
  { id:4, name:"产品王五", account:"wangwu", role:"product" }
]

// 登录模拟账号
export const adminAccount = {
  username: "admin",
  password: "123456",
  token: "admin-token-668899"
}