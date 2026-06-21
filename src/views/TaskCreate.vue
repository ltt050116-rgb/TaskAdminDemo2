<template>
  <div class="card">
    <h2>新建任务</h2>
    <div class="form-item">
      <label>任务标题</label>
      <input v-model="form.title" placeholder="请输入标题">
    </div>
    <div class="form-item">
      <label>负责人</label>
      <input v-model="form.handler" placeholder="负责人姓名">
    </div>
    <div class="form-item">
      <label>任务状态</label>
      <select v-model.number="form.status">
        <option v-for="(val,key) in taskStatusMap" :key="key" :value="Number(key)">
          {{ val }}
        </option>
      </select>
    </div>
    <div class="form-item">
      <label>优先级</label>
      <select v-model.number="form.priority">
        <option v-for="(val,key) in taskPriorityMap" :key="key" :value="Number(key)">
          {{ val }}
        </option>
      </select>
    </div>
    <div class="form-item">
      <label>标签（逗号分隔）</label>
      <input v-model="tagStr" @input="handleTagChange" placeholder="Vue3,Pinia">
    </div>
    <div class="form-item">
      <label>任务描述</label>
      <textarea v-model="form.desc" rows="5"></textarea>
    </div>
    <div class="btn-group">
      <button class="btn-primary" @click="submit">提交保存</button>
      <RouterLink to="/admin/task/list" class="btn-default">取消</RouterLink>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter, RouterLink } from 'vue-router'
import { addTaskApi, taskStatusMap, taskPriorityMap } from '../api/task'

const router = useRouter()
const tagStr = ref("")
const form = ref({
  title: "",
  handler: "",
  status: 0,
  priority: 2,
  tags: [],
  createTime: new Date().toLocaleDateString()
})

// 标签字符串转数组
const handleTagChange = () => {
  form.value.tags = tagStr.value.split(",").filter(item => item.trim())
}

const submit = async () => {
  if(!form.value.title) return alert("请填写任务标题")
  await addTaskApi(form.value)
  alert("创建成功")
  router.push("/admin/task/list")
}
</script>

<style scoped>
h2 {
  margin-bottom: 25px;
}
.form-item {
  margin-bottom: 20px;
}
.form-item label {
  display: block;
  margin-bottom: 8px;
}
.form-item input, .form-item select {
  width: 400px;
  height: 38px;
}
.form-item textarea {
  width: 400px;
}
.btn-group {
  display: flex;
  gap: 15px;
  margin-top: 10px;
}
</style>