import Vue from 'vue'
import VueRouter from 'vue-router'

import Home from '../../modules/home/Home.vue'
import ProjectOverview from '../../modules/project-overview/ProjectOverview.vue'
import ProjectDetail from '../../modules/project-detail/ProjectDetail.vue'
import VirtualReality from '../../modules/virtual-reality/VirtualReality.vue'

Vue.use(VueRouter)

const routes = [{
        path: '/home',
        name: 'home',
        component: Home
    },
    {
        path: '/projectOverview',
        name: 'projectOverview',
        component: ProjectOverview
    },
    {
        path: '/projectDetail', // TODO: Dynamically add project names
        name: 'projectDetail',
        component: ProjectDetail
    },
    {
        path: '/virtualReality',
        name: 'virtualReality',
        component: VirtualReality
    },
]

const router = new VueRouter({
    mode: 'history',
    base: process.env.BASE_URL,
    routes
})

export default router