import Vue from 'vue'
import VueRouter from 'vue-router'
import store from '../store/store'

import LandingPage from '../../modules/landing-page/LandingPage.vue'
import ProjectOverview from '../../modules/project-overview/ProjectOverview.vue'
import ProjectDetail from '../../modules/project-detail/ProjectDetail.vue'
import VirtualReality from '../../modules/virtual-reality/VirtualReality.vue'
import EmiRoom from '../../modules/virtual-reality/emi-room/EmiRoom.vue' 

Vue.use(VueRouter)

/* TODO: add language routes (../de/.. and ../en/..) */
/* TODO: Add i18n for routenames */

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