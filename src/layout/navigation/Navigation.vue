<template>
  <nav class="fixed w-full flex items-center justify-between flex-wrap bg-teal-500 p-3">
    <!-- branding -->
    <div class="flex items-center flex-shrink-0 text-white mr-6">
      <span 
        @click="navigateToHome" class="font-semibold text-xl tracking-tight cursor-pointer">EMI AWARD</span>
    </div>
    <!-- branding end -->

    <!-- desktop navigation -->
    <div class="hidden lg:block">
      <div class="flex">
        <!-- router links -->
        <ul class="flex">
          <li class="mr-6">
            <router-link class="text-teal-100 hover:text-gray-300" :to="{ name: 'home'}">HOME</router-link>
          </li>
          <li class="mr-6">
            <router-link
              class="text-teal-100 hover:text-gray-300"
              :to="{ name: 'projectOverview'}"
            >PROJEKTE</router-link>
          </li>
          <li class="mr-6">
            <router-link
              class="text-teal-100 hover:text-gray-300"
              :to="{ name: 'projectDetail'}"
            >PROJEKTDETAIL</router-link>
          </li>
          <li class="mr-6">
            <router-link
              class="text-teal-100 hover:text-gray-300"
              :to="{ name: 'virtualReality'}"
            >VR</router-link>
          </li>
        </ul>
        <!-- router links end -->

        <!-- vertical line -->
        <div style="border-left: 1px solid white; height: 25px; margin-right: 1.5rem;"></div>
        <!-- vertical line end -->

        <!-- language section -->
        <!-- TODO: Add hover effect when hovering over langauge menu -->
        <div class="languageButton flex text-teal-100">
          <languageSvg />
          <dropdownSvg />
        </div>
        <div class="absolute languageMenu right-0">
          <ul class="mt-12 flex flex-col text-center bg-teal-500">
            <li
              class="text-teal-100 hover:text-gray-300 cursor-pointer bg-teal-500 pt-3 pb-3 pl-2 pr-2 hover:bg-teal-400"
            >ENGLISH</li>
            <li
              class="text-teal-100 hover:text-gray-300 cursor-pointer bg-teal-500 pt-3 pb-3 pl-2 pr-2 hover:bg-teal-400"
            >GERMAN</li>
          </ul>
        </div>
        <!-- language section end -->
      </div>
    </div>
    <!-- desktop navigation end -->

    <!-- mobile navigation -->
    <div class="block lg:hidden">
      <!-- burger menu -->
      <burgerMenuSvg
        @click="toggleMenuBar"
        class="cursor-pointer text-teal-100 hover:text-gray-300"
      />
      <!-- burger menu end -->

      <!-- menu backdrop -->
      <div
        @click="toggleMenuBar"
        class="absolute w-screen h-screen bg-gray-700 fixed top-0 left-0 opacity-50"
        :class="[isMenuBarOpen ? '' : 'hideOverlay']"
      ></div>
      <!-- menu backdrop end -->

      <!-- menu sidebar -->
      <!-- TODO: Reset overlay menu state, when changing to desktop mode and back to mobile -->
      <!-- TODO: Content should be hidden, because it shows a scrollbar, which moves the layout abit -->
      <div
        id="menuOverlay"
        class="w-screen h-screen bg-teal-500 fixed top-0 right-0 sm:w-64 lg:w-0"
        :class="[isMenuBarOpen ? '' : 'hideOverlay']"
      >
        <div class="flex flex-col relative">
          <!-- close button -->
          <closeSvg
            @click="toggleMenuBar"
            class="cursor-pointer text-teal-100 hover:text-gray-300 relative top-16 right-0 ml-auto mt-6 mr-6"
          />
          <!-- close button end-->

          <!-- router links -->
          <ul class="flex flex-col text-center">
            <li @click="toggleMenuBar" class="mt-48">
              <router-link class="text-teal-100 hover:text-gray-300" :to="{ name: 'home'}">HOME</router-link>
            </li>
            <li @click="toggleMenuBar" class="mt-6">
              <router-link
                class="text-teal-100 hover:text-gray-300"
                :to="{ name: 'projectOverview'}"
              >PROJEKTE</router-link>
            </li>
            <li @click="toggleMenuBar" class="mt-6">
              <router-link
                class="text-teal-100 hover:text-gray-300"
                :to="{ name: 'projectDetail'}"
              >PROJEKTDETAIL</router-link>
            </li>
            <li @click="toggleMenuBar" class="mt-6">
              <router-link
                class="text-teal-100 hover:text-gray-300"
                :to="{ name: 'virtualReality'}"
              >VR</router-link>
            </li>
          </ul>
          <!-- router links end-->

          <!-- vertical line -->
          <!-- TODO: Replace with tailwind -->
          <div style="border-top: 1px solid white; width: 6rem; margin: 1.5rem auto"></div>
          <!-- vertical line end-->

          <!-- language section -->
          <div class="languageButton flex text-teal-100 mx-auto relative" style="left: 10px;">
            <!-- TODO: Replace with tailwind -->
            <!-- TODO: Add hover effect when hovering over langauge menu -->
            <languageSvg />
            <dropdownSvg />
          </div>
          <div class="languageMenu">
            <ul class="flex flex-col text-center">
              <li
                @click="toggleMenuBar"
                class="mt-6 text-teal-100 hover:text-gray-300 cursor-pointer"
              >ENGLISH</li>
              <li
                @click="toggleMenuBar"
                class="mt-6 text-teal-100 hover:text-gray-300 cursor-pointer"
              >GERMAN</li>
            </ul>
          </div>
          <!-- language section end -->
        </div>
      </div>
      <!-- menu sidebar end-->
    </div>
    <!-- mobile navigation end -->

  </nav>
</template>

<script>
import burgerMenuSvg from "../../assets/burgermenu.svg?inline";
import languageSvg from "../../assets/language.svg?inline";
import dropdownSvg from "../../assets/dropdown.svg?inline";
import closeSvg from "../../assets/close.svg?inline";

export default {
  components: {
    burgerMenuSvg,
    languageSvg,
    dropdownSvg,
    closeSvg
  },
  data() {
    return {
      /**
       * Helper variable to check if the menu bar should be shown or not
       */
      isMenuBarOpen: false
    };
  },
  methods: {
    /**
     * Toggles the menu bar
     */
    toggleMenuBar(event) {
      this.isMenuBarOpen = !this.isMenuBarOpen;
    },
    navigateToHome() {
      this.$router.push('home');
    }

  }
};
</script>

<style lang="scss" scoped>
.router-link-active {
  border-bottom: solid white 2px;
}

.hideOverlay {
  width: 0 !important;
}

#menuOverlay {
  transition: 0.5s;
}

.languageMenu {
  display: none;

  &:hover {
    display: block;
  }
}

.languageButton:hover + .languageMenu {
  display: block;
}
</style>