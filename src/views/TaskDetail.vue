<template>
  <div class="card" v-if="task">
    <h2>{{ task.title }}</h2>
    <div class="detail-row">
      <label>任务ID：</label>
      <span>{{ task.id }}</span>
    </div>
    <div class="detail-row">
      <label>负责人：</label>
      <span>{{ task.handler }}</span>
    </div>
    <div class="detail-row">
      <label>当前状态：</label>
      <span>{{ taskStatusMap[task.status] }}</span>
    </div>
    <div class="detail-row">
      <label>优先级：</label>
      <span class="tag" :class="`tag-${getTagClass(task.priority)}`">
        {{ taskPriorityMap[task.priority] }}
      </span>
    </div>
    <div class="detail-row">
      <label>创建时间：</label>
      <span>{{ task.createTime }}</span>
    </div>
    <div class="detail-row">
      <label>标签：</label>
      <span v-for="t in task.tags" :key="t" class="tag tag-mid">{{ t }}</span>
    </div>
    <div class="detail-row desc">
      <label>任务描述：</label>
      <p>{{ task.desc }}</p>
    </div>
    <div class="btns">
      <RouterLink to="/admin/task/list" class="btn-default">返回列表</RouterLink>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useRoute, RouterLink } from 'vue-router'
import { getTaskById, taskStatusMap, taskPriorityMap } from '../api/task'

const route = useRoute()
const task = ref(null)

const getDetail = async () => {
  const res = await getTaskById(route.params.id)
  task.value = res
}

const getTagClass = (val) => {
  if(val === 1) return 'low'
  if(val === 2) return 'mid'
  return 'high'
}

onMounted(() => getDetail())
</script>

<style scoped>
h2 {
  margin-bottom: 25px;
  color: var(--primary);
}
.detail-row {
  display: flex;
  margin-bottom: 15px;
  align-items: flex-start;
}
.detail-row label {
  width: 100px;
  color: var(--text-gray);
}
.desc p {
  line-height: 1.8;
}
.btns {
  margin-top: 30px;
}
</style>