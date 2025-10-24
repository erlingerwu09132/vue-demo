<template>
  <div class="login-container">
    <h2>用户登录</h2>
    <form class="login-form">
      <div class="form-item"><!--新增文字-->
        <label>用户名：</label>
        <input v-model="username" placeholder="请输入用户名" required>
      </div>
      <div class="form-item">
        <label>密码：</label>
        <input type="password" v-model="password" placeholder="请输入密码" required>
      </div>
      <div class="form-btn">
        <button @click="handleLogin">登录</button>
        <button @click="$router.push('/register')">去注册</button>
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
const router = useRouter()

const handleLogin = async () => {
  const res = await request.post('/login', { username: username.value, password: password.value })
  if (res.success) {
    localStorage.setItem('userInfo', JSON.stringify(res.data))
    router.push('/home')
  } else {
    alert(res.message)
  }
}
</script>

<style scoped>
/* 样式省略，可参考前文 */
</style>
