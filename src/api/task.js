import { taskMockList, taskStatusMap, taskPriorityMap } from '../mock/data'

// 获取全部任务
export const getTaskList = () => {
  return new Promise(resolve => {
    setTimeout(() => resolve([...taskMockList]), 300)
  })
}

// 根据id获取单条任务
export const getTaskById = (id) => {
  return new Promise(resolve => {
    const task = taskMockList.find(item => item.id === Number(id))
    resolve(task)
  })
}

// 新增任务
export const addTaskApi = (taskData) => {
  return new Promise(resolve => {
    const newId = Math.max(...taskMockList.map(i=>i.id)) + 1
    const newTask = { id: newId, ...taskData }
    taskMockList.push(newTask)
    resolve(true)
  })
}

// 修改任务
export const editTaskApi = (taskData) => {
  return new Promise(resolve => {
    const index = taskMockList.findIndex(i => i.id === taskData.id)
    if(index > -1) taskMockList[index] = taskData
    resolve(true)
  })
}

// 删除任务
export const delTaskApi = (id) => {
  return new Promise(resolve => {
    const idx = taskMockList.findIndex(i => i.id === id)
    if(idx > -1) taskMockList.splice(idx,1)
    resolve(true)
  })
}

// 获取统计数据（看板使用）
export const getTaskStats = () => {
  return new Promise(resolve => {
    const total = taskMockList.length
    const finish = taskMockList.filter(i=>i.status===2).length
    const pending = taskMockList.filter(i=>i.status===0).length
    const doing = taskMockList.filter(i=>i.status===1).length
    resolve({ total, finish, pending, doing })
  })
}

export { taskStatusMap, taskPriorityMap }