<template>
  <nav class="fixed w-full flex items-center justify-between flex-wrap p-3 z-50" style="background: #ebebeb">
    <!-- branding -->
    <div id="branding" class="flex items-center flex-shrink-0 text-black mr-6">
      <span
        @click="navigateToHome"
        class="font-semibold text-xl tracking-tight cursor-pointer"
      >EMI AWARD</span>
    </div>
    <!-- branding end -->

    <!-- desktop navigation -->
    <div id="desktopNavigation" class="hidden lg:block">
      <div class="flex">
        <!-- router links -->
        <ul class="routerLinks flex">
          <li class="mr-6">
            <router-link class="text-black hover:text-gray-600" :to="{ name: 'home'}">HOME</router-link>
          </li>
          <li class="mr-6">
            <router-link
              class="text-black hover:text-gray-600"
              :to="{ name: 'projectOverview'}"
            >PROJEKTE</router-link>
          </li>
          <li class="mr-6">
            <router-link
              class="text-black hover:text-gray-600"
              :to="{ name: 'projectDetail'}"
            >PROJEKTDETAIL</router-link>
          </li>
          <li class="mr-6">
            <router-link class="text-black hover:text-gray-600" :to="{ name: 'virtualReality'}">VR</router-link>
          </li>
        </ul>
        <!-- router links end -->

        <!-- vertical line -->
        <div
          class="verticalLine"
          style="border-left: 1px solid black; height: 25px; margin-right: 1.5rem;"
        ></div>
        <!-- vertical line end -->

        <!-- language section -->
        <div class="languageSection">
          <div
            class="languageButton flex text-black cursor-pointer hover:text-gray-600"
            @click="toggleLanguageMenu"
          >
            <languageSvg :class="[islanguageMenuOpen ? 'languageMenuIsActive' : '']" />
            <caretSvg :class="[islanguageMenuOpen ? 'rotateCaret' : 'transition']" />
          </div>
          <div
            class="languageMenu absolute right-0"
            :class="[islanguageMenuOpen ? '' : 'invisible']"
          >
            <ul class="mt-4 flex flex-col text-center bg-gray-500" style="box-shadow: 2px 2px 2px 2px rgba(0, 0, 0, 0.2);">
              <li
                class="text-black hover:text-gray-600 cursor-pointer pt-3 pb-3 pl-2 pr-2" style="background: #ebebeb;"
              >ENGLISH</li>
              <li
                class="text-black hover:text-gray-600 cursor-pointer pt-3 pb-3 pl-2 pr-2" style="background: #ebebeb;"
              >GERMAN</li>
            </ul>
          </div>
        </div>
        <!-- language section end -->
      </div>
    </div>
    <!-- desktop navigation end -->

    <!-- mobile navigation -->
    <div class="block lg:hidden">
      <!-- burger menu -->
      <burgerMenuSvg
        class="burger-menu cursor-pointer text-black hover:text-gray-600"
        @click="toggleMenuBar"
      />
      <!-- burger menu end -->

      <!-- menu backdrop -->
      <div
        class="backdrop absolute w-screen h-screen bg-gray-700 fixed top-0 left-0 opacity-50"
        :class="[isMenuBarOpen ? '' : 'hideSidebar']"
        @click="toggleMenuBar($event);toggleLanguageMenu($event)"
      ></div>
      <!-- menu backdrop end -->

      <!-- menu sidebar -->
      <!-- TODO: Reset overlay menu state, when changing to desktop mode and back to mobile -->
      <!-- TODO: Content should be hidden, because it shows a scrollbar, which moves the layout abit -->
      <div
        id="sidebar"
        class="transition w-screen h-screen fixed top-0 right-0 sm:w-64 lg:w-0"
        style="box-shadow: 1px 1px 2px 2px rgba(0, 0, 0, 0.2); background: #ebebeb;"
        :class="[isMenuBarOpen ? '' : 'hideSidebar']"
      >
        <div class="flex flex-col relative">
          <!-- close button -->
          <closeSvg
            class="close cursor-pointer text-black hover:text-gray-600 relative top-16 right-0 ml-auto mt-6 mr-6"
            @click="toggleMenuBar($event);toggleLanguageMenu($event)"
          />
          <!-- close button end-->

          <!-- router links -->
          <ul class="routerLinks flex flex-col text-center">
            <li @click="toggleMenuBar" class="mt-48">
              <router-link class="text-black hover:text-gray-600" :to="{ name: 'home'}">HOME</router-link>
            </li>
            <li @click="toggleMenuBar" class="mt-6">
              <router-link
                class="text-black hover:text-gray-600"
                :to="{ name: 'projectOverview'}"
              >PROJEKTE</router-link>
            </li>
            <li @click="toggleMenuBar" class="mt-6">
              <router-link
                class="text-black hover:text-gray-600"
                :to="{ name: 'projectDetail'}"
              >PROJEKTDETAIL</router-link>
            </li>
            <li @click="toggleMenuBar" class="mt-6">
              <router-link class="text-black hover:text-gray-600" :to="{ name: 'virtualReality'}">VR</router-link>
            </li>
          </ul>
          <!-- router links end-->

          <!-- horizontal line -->
          <div
            class="horizontalLine w-24 mt-6 mr-auto ml-auto mb-6"
            style="border-bottom: 1px solid #e6fffa;"
          ></div>
          <!-- horizontal line end-->

          <!-- language section -->
          <div class="languageSection mx-auto">
            <div
              class="languageButton flex text-black relative cursor-pointer hover:text-gray-600"
              style="left: 21px;"
              @click="toggleLanguageMenu"
            >
              <languageSvg :class="[islanguageMenuOpen ? 'languageMenuIsActive' : '']" />
              <caretSvg :class="[islanguageMenuOpen ? 'rotateCaret' : 'transition']" />
            </div>
            <div class="languageMenu" :class="[islanguageMenuOpen ? '' : 'invisible']">
              <ul class="flex flex-col text-center">
                <li
                  class="mt-6 text-black hover:text-gray-600 cursor-pointer"
                  @click="toggleMenuBar($event); toggleLanguageMenu($event);"
                >ENGLISH</li>
                <li
                  class="mt-6 text-black hover:text-gray-600 cursor-pointer"
                  @click="toggleMenuBar($event); toggleLanguageMenu($event);"
                >GERMAN</li>
              </ul>
            </div>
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
import caretSvg from "../../assets/caret.svg?inline";
import closeSvg from "../../assets/close.svg?inline";

export default {
  components: {
    burgerMenuSvg,
    languageSvg,
    caretSvg,
    closeSvg
  },
  data() {
    return {
      /**
       * Helper variable to check if the menu bar should be shown or not
       */
      isMenuBarOpen: false,
      /**
       * Helper variable to check if the language menu should be shown or not
       */
      islanguageMenuOpen: false
    };
  },
  methods: {
    /**
     * Toggles the menu bar
     */
    toggleMenuBar(event) {
      this.isMenuBarOpen = !this.isMenuBarOpen;
    },
    /**
     * Toggles the language menu
     */
    toggleLanguageMenu(event) {
      try {
        if (event.srcElement.className.includes("backdrop")) {
          this.islanguageMenuOpen = false;
        } else if (event.srcElement.className.baseVal.includes("close")) {
          this.islanguageMenuOpen = false;
        } else {
          this.islanguageMenuOpen = !this.islanguageMenuOpen;
        }
      } catch (e) {
        this.islanguageMenuOpen = !this.islanguageMenuOpen;
      }
    },
    /**
     * Will navigate to the home page
     */
    navigateToHome() {
      if (this.$router.currentRoute.name !== "home") {
        this.$router.push("home");
      }
    }
  }
};
</script>

<style lang="scss" scoped>
.router-link-active {
  border-bottom: solid #ebebeb 2px;
}

.transition {
  transition: 0.5s;
}

.languageMenuIsActive {
  color: gray;
}

.hideSidebar {
  width: 0;
}

.rotateCaret {
  color: gray;
  transform: rotate(180deg);
  transform-origin: center center;
  transition: 0.5s;
}
</style>