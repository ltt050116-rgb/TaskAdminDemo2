<template>
  <div>
    <div class="operate-bar card">
      <input v-model="searchKey" placeholder="搜索任务标题">
      <select v-model="filterStatus">
        <option value="">全部状态</option>
        <option v-for="(val,key) in taskStatusMap" :key="key" :value="Number(key)">
          {{ val }}
        </option>
      </select>
      <RouterLink to="/admin/task/create" class="btn-primary">新增任务</RouterLink>
    </div>

    <div class="card">
      <table class="table">
        <thead>
          <tr>
            <th>ID</th>
            <th>标题</th>
            <th>负责人</th>
            <th>状态</th>
            <th>优先级</th>
            <th>创建时间</th>
            <th>标签</th>
            <th>操作</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="item in filterList" :key="item.id">
            <td>{{ item.id }}</td>
            <td>{{ item.title }}</td>
            <td>{{ item.handler }}</td>
            <td>{{ taskStatusMap[item.status] }}</td>
            <td>
              <span class="tag" :class="`tag-${getTagClass(item.priority)}`">
                {{ taskPriorityMap[item.priority] }}
              </span>
            </td>
            <td>{{ item.createTime }}</td>
            <td>
              <span v-for="tag in item.tags" :key="tag" class="tag tag-mid">{{ tag }}</span>
            </td>
            <td class="btn-group">
              <RouterLink :to="`/admin/task/detail/${item.id}`" class="btn-default">查看</RouterLink>
              <button class="btn-danger" @click="handleDel(item.id)">删除</button>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { RouterLink } from 'vue-router'
import { useTaskStore } from '../stores/task'
import { getTaskList, delTaskApi, taskStatusMap, taskPriorityMap } from '../api/task'
import { useRouter } from 'vue-router'

const router = useRouter()
const taskStore = useTaskStore()
const searchKey = ref("")
const filterStatus = ref("")

// 筛选任务
const filterList = computed(() => {
  let arr = [...taskStore.taskList]
  if(searchKey.value) arr = arr.filter(i => i.title.includes(searchKey.value))
  if(filterStatus.value !== "") arr = arr.filter(i => i.status === filterStatus.value)
  return arr
})

const getTagClass = (val) => {
  if(val === 1) return 'low'
  if(val === 2) return 'mid'
  return 'high'
}

// 删除任务
const handleDel = async (id) => {
  if(!confirm("确定删除这条任务？")) return
  await delTaskApi(id)
  loadList()
}

// 刷新列表
const loadList = async () => {
  const list = await getTaskList()
  taskStore.setList(list)
}

onMounted(() => loadList())
</script>

<style scoped>
.operate-bar {
  display: flex;
  gap: 15px;
  align-items: center;
}
.operate-bar input, .operate-bar select {
  height: 36px;
  padding: 0 10px;
}
.btn-group {
  display: flex;
  gap: 8px;
  justify-content: center;
}
</style>