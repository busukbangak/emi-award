<template>
  <nav class="w-full flex items-center justify-between flex-wrap bg-teal-500 p-6">
    <!-- branding -->
    <div class="flex items-center flex-shrink-0 text-white mr-6">
      <span class="font-semibold text-xl tracking-tight">EMI AWARD</span>
    </div>

    <!-- desktop navigation -->
    <div class="hidden lg:block">
      <div class="flex">
        <!-- links -->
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

        <!-- vertical line -->
        <div style="border-left: 1px solid white; height: 25px; margin-right: 1.5rem;"></div>
        <!-- TODO: Add hover effect when hovering over langauge menu -->
        <div class="languageButton flex text-teal-100">
          <languageSvg />
          <dropdownSvg />
        </div>
        <!-- language menu -->
        <div class="absolute languageMenu right-0">
          <ul class="mt-12 flex flex-col text-center bg-teal-500">
            <li
              class="text-teal-100 hover:text-gray-300 cursor-pointer bg-teal-500 p-3 hover:bg-teal-400"
            >ENGLISH</li>
            <li
              class="text-teal-100 hover:text-gray-300 cursor-pointer bg-teal-500 p-3 hover:bg-teal-400"
            >GERMAN</li>
          </ul>
        </div>
      </div>
    </div>

    <!-- mobile navigation -->
    <div class="block lg:hidden">
      <!-- burger menu -->
      <burgerMenuSvg
        @click="toggleMenuBar"
        class="cursor-pointer text-teal-100 hover:text-gray-300"
      />

      <!-- menu overlay -->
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

          <!-- links -->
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

          <!-- vertical line -->
          <div style="border-top: 1px solid white; width: 8rem; margin: 1.5rem auto"></div>
          <!-- TODO: Replace with tailwind -->

          <!-- tools -->
          <div class="languageButton flex text-teal-100 mx-auto relative" style="left: 10px;">
            <!-- TODO: Replace with tailwind -->
            <!-- TODO: Add hover effect when hovering over langauge menu -->
            <languageSvg />
            <dropdownSvg />
          </div>
          <!-- language menu -->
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
        </div>
      </div>
    </div>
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
     * Toggeles the menu bar
     */
    toggleMenuBar(event) {
      this.isMenuBarOpen = !this.isMenuBarOpen;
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