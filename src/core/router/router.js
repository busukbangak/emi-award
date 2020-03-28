import Vue from 'vue'
import VueRouter from 'vue-router'
import store from '../store/store'

import LandingPage from '../../views/landing-page/LandingPage.vue'
import ProjectOverview from '../../views/project-overview/ProjectOverview.vue'
import ProjectDetail from '../../views/project-detail/ProjectDetail.vue'
import VirtualReality from '../../views/virtual-reality/VirtualReality.vue'
import EmiRoom from '../../views/virtual-reality/emi-room/EmiRoom.vue'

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
        path: '/projects',
        name: 'projectOverview',
        component: ProjectOverview
    },
    {
        path: '/projects/:id',
        name: 'projectDetail',
        component: ProjectDetail,
        beforeEnter(to, from, next) {
            const id = to.params.id;
            if (!store.state.projects[id]) {
                return next('/');
            }
            return next();
        },
    },
    {
        path: '/vr',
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