import { createRouter, createWebHashHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'
import LoginView from '../views/LoginView.vue'
import RegisterView from '../views/RegisterView.vue'

// 定义路由规则（routes 变量）
const routes = [
  {
    path: '/',
    redirect: '/login'
  },
  {
    path: '/login',
    name: 'Login',
    component: LoginView
  },
  {
    path: '/register',
    name: 'Register',
    component: RegisterView
  },
  {
    path: '/home',
    name: 'Home',
    component: HomeView
  }
]

// 创建路由实例时，必须使用 routes 变量（关键！）
const router = createRouter({
  history: createWebHashHistory(),
  routes: routes// 这里必须显式使用 routes 变量（或简化为 routes）
})

export default router
