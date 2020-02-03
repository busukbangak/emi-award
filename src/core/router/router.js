import Vue from 'vue'
import VueRouter from 'vue-router'

import LandingPage from '../../modules/landing-page/LandingPage.vue'
import ProjectOverview from '../../modules/project-overview/ProjectOverview.vue'
import ProjectDetail from '../../modules/project-detail/ProjectDetail.vue'
import VirtualReality from '../../modules/virtual-reality/VirtualReality.vue'
import EmiRoom from '../../modules/virtual-reality/emi-room/EmiRoom.vue' 

Vue.use(VueRouter)

const routes = [{
    path: '*',
    redirect: "/home"
}, {
    path: '/home',
    name: 'home',
    component: LandingPage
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
{
    path: '/emiRoom',
    name: 'emiRoom',
    component: EmiRoom
}
]

const router = new VueRouter({
    mode: 'history',
    base: process.env.BASE_URL,
    routes
})

export default router