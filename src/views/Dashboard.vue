<template>
  <div>
    <h2>数据统计看板</h2>
    <!-- 统计卡片 -->
    <div class="stat-row">
      <div class="card stat-card">
        <h3>全部任务</h3>
        <p class="num">{{ taskStore.stats.total }}</p>
      </div>
      <div class="card stat-card">
        <h3>待处理</h3>
        <p class="num">{{ taskStore.stats.pending }}</p>
      </div>
      <div class="card stat-card">
        <h3>进行中</h3>
        <p class="num">{{ taskStore.stats.doing }}</p>
      </div>
      <div class="card stat-card">
        <h3>已完成</h3>
        <p class="num">{{ taskStore.stats.finish }}</p>
      </div>
    </div>

    <div class="card">
      <h3>最近任务列表</h3>
      <table class="table">
        <thead>
          <tr>
            <th>任务标题</th>
            <th>负责人</th>
            <th>状态</th>
            <th>优先级</th>
            <th>操作</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="item in taskStore.taskList.slice(0,4)" :key="item.id">
            <td>{{ item.title }}</td>
            <td>{{ item.handler }}</td>
            <td>{{ taskStatusMap[item.status] }}</td>
            <td>
              <span class="tag" :class="`tag-${getTagClass(item.priority)}`">
                {{ taskPriorityMap[item.priority] }}
              </span>
            </td>
            <td>
              <RouterLink :to="`/admin/task/detail/${item.id}`">查看</RouterLink>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>

<script setup>
import { onMounted } from 'vue'
import { RouterLink } from 'vue-router'
import { useTaskStore } from '../stores/task'
import { getTaskList, getTaskStats, taskStatusMap, taskPriorityMap } from '../api/task'

const taskStore = useTaskStore()

const getTagClass = (val) => {
  if(val === 1) return 'low'
  if(val === 2) return 'mid'
  return 'high'
}

const loadData = async () => {
  const list = await getTaskList()
  const stats = await getTaskStats()
  taskStore.setList(list)
  taskStore.setStats(stats)
}

onMounted(() => loadData())
</script>

<style scoped>
.stat-row {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 20px;
  margin: 20px 0;
}
.stat-card {
  text-align: center;
}
.stat-card h3 {
  color: var(--text-gray);
  font-size: 14px;
}
.num {
  font-size: 32px;
  font-weight: bold;
  color: var(--primary);
  margin-top: 10px;
}
h2 {
  margin-bottom: 10px;
}
h3 {
  margin-bottom: 15px;
}
</style>