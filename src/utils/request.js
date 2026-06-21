import axios from 'axios'

const service = axios.create({
  baseURL: "",
  timeout: 8000
})

// 请求拦截：自动携带token
service.interceptors.request.use(config => {
  const token = localStorage.getItem('adminToken')
  if(token) config.headers.Authorization = token
  return config
})

// 响应拦截统一处理错误
service.interceptors.response.use(res => {
  return res.data
}, err => {
  alert("网络请求失败，请重试")
  return Promise.reject(err)
})

export default service