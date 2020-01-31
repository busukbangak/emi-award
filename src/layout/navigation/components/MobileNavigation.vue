<template>
  <div>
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
    <!-- TODO: Content should be hidden in fullscreen menu, because it shows a scrollbar, which moves the layout abit -->
    <div
      id="sidebar"
      class="transition w-screen h-screen fixed top-0 right-0 sm:w-64 lg:w-0"
      style="box-shadow: 1px 1px 2px 2px rgba(0, 0, 0, 0.2); background: #343434;"
      :class="[isMenuBarOpen ? '' : 'hideSidebar']"
    >
      <div class="flex flex-col relative">
        <!-- close button -->
        <closeSvg
          class="close cursor-pointer text-white hover:text-gray-600 relative top-16 right-0 ml-auto mt-6 mr-6"
          @click="toggleMenuBar($event);toggleLanguageMenu($event)"
        />
        <!-- close button end-->

        <!-- router links -->
        <ul class="routerLinks flex flex-col text-center" style="margin-top: 10;">
          <li @click="toggleMenuBar" class="mt-6">
            <router-link
              class="text-white hover:text-gray-600"
              :to="{ name: 'home'}"
            >{{pages.landingPage.name}}</router-link>
          </li>
          <li @click="toggleMenuBar" class="mt-6">
            <router-link
              class="text-white hover:text-gray-600"
              :to="{ name: 'projectOverview'}"
            >{{pages.projectOverviewPage.name}}</router-link>
          </li>
          <li @click="toggleMenuBar" class="mt-6">
            <router-link
              class="text-white hover:text-gray-600"
              :to="{ name: 'projectDetail'}"
            >PROJEKTDETAIL</router-link>
          </li>
          <li @click="toggleMenuBar" class="mt-6">
            <router-link class="text-white hover:text-gray-600" :to="{ name: 'virtualReality'}">VR</router-link>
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
            class="languageButton flex text-white relative cursor-pointer hover:text-gray-600"
            style="left: 21px;"
            @click="toggleLanguageMenu"
          >
            <languageSvg :class="[isLanguageMenuOpen ? 'languageMenuIsActive' : '']" />
            <caretSvg :class="[isLanguageMenuOpen ? 'rotateCaret' : 'transition']" />
          </div>
          <div class="languageMenu" :class="[isLanguageMenuOpen ? '' : 'invisible']">
            <ul class="flex flex-col text-center">
              <li
                class="mt-6 hover:text-gray-600 cursor-pointer"
                @click="toggleMenuBar($event); toggleLanguageMenu($event); swapLanguage('db-en')"
                :class="[$i18n.locale === 'db-en' ? 'text-white' : 'text-gray-500']"
              >{{pages.misc.language.english}}</li>
              <li
                class="mt-6 hover:text-gray-600 cursor-pointer"
                @click="toggleMenuBar($event); toggleLanguageMenu($event); swapLanguage('db-de')"
                :class="[$i18n.locale === 'db-de' ? 'text-white' : 'text-gray-500']"
              >{{pages.misc.language.german}}</li>
            </ul>
          </div>
        </div>
        <!-- language section end -->
      </div>
    </div>
    <!-- menu sidebar end-->
  </div>
</template>

<script>
import { mapGetters } from "vuex";
import burgerMenuSvg from "../../../assets/navigation/burgermenu.svg?inline";
import languageSvg from "../../../assets/navigation/language.svg?inline";
import caretSvg from "../../../assets/navigation/caret.svg?inline";
import closeSvg from "../../../assets/navigation/close.svg?inline";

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
      isLanguageMenuOpen: false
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
      const classArray = [...event.srcElement.classList];

      if (classArray.includes("backdrop")) {
        this.isLanguageMenuOpen = false;
      } else if (classArray.includes("close")) {
        this.isLanguageMenuOpen = false;
      } else {
        this.isLanguageMenuOpen = !this.isLanguageMenuOpen;
      }
    },
    swapLanguage(language) {
      this.$i18n.locale = language;
    }
  },
  computed: {
    ...mapGetters(["pages"])
  }
};
</script>

<style lang="scss" scoped>
.router-link-active {
  border-bottom: solid white 2px;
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