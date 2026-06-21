import { defineStore } from 'pinia'

export const useTaskStore = defineStore('task', {
  state() {
    return {
      taskList: [],
      stats: { total:0, finish:0, pending:0, doing:0 }
    }
  },
  actions: {
    setList(arr) {
      this.taskList = arr
    },
    setStats(obj) {
      this.stats = obj
    }
  }
})