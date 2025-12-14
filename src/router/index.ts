import { createRouter, createWebHistory } from 'vue-router'
import Main from '@/view/Main.vue'
import axios from 'axios'

// const BASE_URL = 'http://localhost:8000/api/'  // 后台统一前缀

// export const fetchData = async (endpoint: string) => {
//   try {
//     const res = await axios.get(BASE_URL + endpoint)
//     return res.data
//   } catch (err) {
//     console.error('请求失败', err)
//     return null
//   }
// }
const BASE_URL = import.meta.env.VITE_API_BASE
export const fetchData = async (endpoint: string) => {
  try {
    const res = await axios.get(`${BASE_URL}${endpoint}`)
    return res.data
  } catch (err) {
    console.error('请求失败', err)
    return null
  }
}
const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    { path: "/", name: "Main", component: Main },

  ],
})

export default router
