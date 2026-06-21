<template>
  <div>
    <h2>系统用户管理</h2>
    <div class="card">
      <table class="table">
        <thead>
          <tr>
            <th>用户ID</th>
            <th>用户名</th>
            <th>登录账号</th>
            <th>角色权限</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="item in userList" :key="item.id">
            <td>{{ item.id }}</td>
            <td>{{ item.name }}</td>
            <td>{{ item.account }}</td>
            <td>{{ item.role === 'admin' ? '超级管理员' : item.role === 'dev' ? '开发' : item.role === 'test' ? '测试' : '产品' }}</td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { getUserList } from '../api/user'

const userList = ref([])

const loadUser = async () => {
  const res = await getUserList()
  userList.value = res
}

onMounted(() => loadUser())
</script>

<style scoped>
h2 {
  margin-bottom: 15px;
}
</style>