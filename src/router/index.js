import { createRouter, createWebHistory } from 'vue-router'
import Home from '../pages/Home.vue'
import Students from '../pages/Students.vue'
import ApiDemo from '../pages/ApiDemo.vue'

const routes = [
    { path: '/', name: 'Home', component: Home },
    { path: '/students', name: 'Students', component: Students },
    { path: '/api', name: 'ApiDemo', component: ApiDemo }
]

const router = createRouter({
    history: createWebHistory(),
    routes
})

export default router