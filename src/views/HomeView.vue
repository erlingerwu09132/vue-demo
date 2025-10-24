<template>
  <div class="home-container">
    <h2>欢迎回来，{{ userInfo.username }}！</h2>
    <div class="user-info">
      <p>用户ID：{{ userInfo.id }}</p>
      <p>邮箱：{{ userInfo.email || '未设置' }}</p>
    </div>
    <button @click="handleLogout">退出登录</button>
  </div>
</template>

<script setup>
import { useRouter } from 'vue-router'
import { ref, onMounted } from 'vue'

const userInfo = ref(JSON.parse(localStorage.getItem('userInfo') || '{}'))
const router = useRouter()

onMounted(() => {
  if (!userInfo.value.username) {
    router.push('/login')
  }
})

const handleLogout = () => {
  localStorage.removeItem('userInfo')
  router.push('/login')
}
</script>

<style scoped>
/* 样式省略，可参考前文 */
</style>
