import { adminAccount, userMockList } from '../mock/data'

// 管理员登录
export const loginAdminApi = (info) => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if(info.username === adminAccount.username && info.password === adminAccount.password) {
        resolve({
          token: adminAccount.token,
          name: "超级管理员",
          role: "admin"
        })
      } else {
        reject("账号或密码错误，默认账号admin / 123456")
      }
    }, 500)
  })
}

// 获取系统所有用户
export const getUserList = () => {
  return new Promise(resolve => resolve([...userMockList]))
}