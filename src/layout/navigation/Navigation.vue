<template>
  <nav
    class="fixed w-full flex items-center justify-between flex-wrap p-3 z-50 top-0 bg-gray-200"
  >
    <app-branding></app-branding>
    <app-desktop-navigation class="hidden lg:block"></app-desktop-navigation>
    <app-mobile-navigation class="block lg:hidden"></app-mobile-navigation>
  </nav>
    <!-- <nav class="bg-teal-500 p-6"> 
        <ul class="flex flex-wrap">
            <li class="mr-6">
                <router-link class="text-teal-200 hover:text-blue-800" :to="{ name: 'home'}">Home</router-link>
            </li>
            <li class="mr-6">
                <router-link class="text-teal-200 hover:text-blue-800" :to="{ name: 'projectOverview'}">ProjectOverview</router-link>
            </li>
            <li class="mr-6">
                <router-link class="text-teal-200 hover:text-blue-800" :to="{ name: 'projectDetail'}">ProjectDetail</router-link>
            </li>
            <li class="mr-6">
                <router-link class="text-teal-200 hover:text-blue-800" :to="{ name: 'virtualReality'}">VirtualReality</router-link>
            </li>
        </ul>
    </nav>  -->
</template>

<script>
import appBranding from "./components/Branding.vue";
import appDesktopNavigation from "./components/DesktopNavigation.vue";
import appMobileNavigation from "./components/MobileNavigation.vue";


/* TODO: Translate navigation links  */
export default {
  components: {
    appBranding,
    appDesktopNavigation,
    appMobileNavigation
  }
};
</script>
