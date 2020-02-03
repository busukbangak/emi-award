<template>
  <nav
    class="fixed w-full flex items-center justify-between flex-wrap p-3 z-50 top-0"
    style="background: #ebebeb"
  >
    <app-branding></app-branding>
    <app-desktop-navigation class="hidden lg:block"></app-desktop-navigation>
    <app-mobile-navigation class="block lg:hidden"></app-mobile-navigation>
  </nav>
</template>

<script>
import appBranding from "./components/Branding.vue";
import appDesktopNavigation from "./components/DesktopNavigation.vue";
import appMobileNavigation from "./components/MobileNavigation.vue";


/* TODO: Add navigaion hide/show state method */
/* TODO: Translate navigation links  */
export default {
  components: {
    appBranding,
    appDesktopNavigation,
    appMobileNavigation
  }
};
</script>