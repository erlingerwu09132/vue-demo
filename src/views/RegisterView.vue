<template>
  <div class="register-container">
    <h2>用户注册</h2>
    <form class="register-form">
      <div class="form-item">
        <label>用户名：</label>
        <input v-model="username" placeholder="请输入用户名" required>
      </div>
      <div class="form-item">
        <label>密码：</label>
        <input type="password" v-model="password" placeholder="请输入密码" required>
      </div>
      <div class="form-item">
        <label>邮箱：</label>
        <input type="email" v-model="email" placeholder="请输入邮箱">
      </div>
      <div class="form-btn">
        <button @click="handleRegister">注册</button>
        <button @click="$router.push('/login')">去登录</button>
      </div>
    </form>
  </div>
</template>

<script setup>
import request from '@/utils/request'
import { useRouter } from 'vue-router'
import { ref } from 'vue'

const username = ref('')
const password = ref('')
const email = ref('')
const router = useRouter()

const handleRegister = async () => {
  const res = await request.post('/register', { username: username.value, password: password.value, email: email.value })
  if (res.success) {
    router.push('/login')
  } else {
    alert(res.message)
  }
}
</script>

<style scoped>
/* 样式省略，可参考前文 */
</style>
