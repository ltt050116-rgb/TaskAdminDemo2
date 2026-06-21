<template>
  <div class="login-wrap">
    <div class="login-card card">
      <h2>后台任务管理系统</h2>
      <div class="form-item">
        <label>账号</label>
        <input v-model="form.username" placeholder="默认账号 admin">
      </div>
      <div class="form-item">
        <label>密码</label>
        <input v-model="form.password" type="password" placeholder="默认密码 123456">
      </div>
      <button class="btn-primary login-btn" @click="handleLogin">登录后台</button>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useAdminStore } from '../stores/user'
import { loginAdminApi } from '../api/user'

const router = useRouter()
const adminStore = useAdminStore()
const form = ref({ username: "", password: "" })

const handleLogin = async () => {
  try {
    const res = await loginAdminApi(form.value)
    adminStore.setAdmin(res)
    alert("登录成功")
    router.push("/admin/dashboard")
  } catch(err) {
    alert(err)
  }
}
</script>

<style scoped>
.login-wrap {
  width: 100vw;
  height: 100vh;
  background: var(--gray-bg);
  display: flex;
  align-items: center;
  justify-content: center;
}
.login-card {
  width: 380px;
}
h2 {
  text-align: center;
  margin-bottom: 30px;
  color: var(--primary);
}
.form-item {
  margin-bottom: 20px;
}
.form-item label {
  display: block;
  margin-bottom: 8px;
}
.form-item input {
  width: 100%;
  height: 40px;
}
.login-btn {
  width: 100%;
  height: 42px;
  font-size: 16px;
  margin-top: 10px;
}
</style>