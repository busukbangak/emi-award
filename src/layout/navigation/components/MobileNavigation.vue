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
    <div
      id="sidebar"
      class="bg-gray-800 overflow-y-scroll transition w-screen h-screen fixed top-0 right-0 sm:w-64"
      style="box-shadow: 1px 1px 2px 2px rgba(0, 0, 0, 0.2);"
      :class="[isMenuBarOpen ? '' : 'hideSidebar']"
    >
      <div class="flex flex-col relative">
        <!-- close button -->
        <closeSvg
          class="close cursor-pointer text-white hover:text-gray-400 relative top-16 right-0 ml-auto mt-6 mr-6"
          @click="toggleMenuBar($event);toggleLanguageMenu($event)"
        />
        <!-- close button end-->

        <!-- router links -->
        <ul class="routerLinks flex flex-col text-center" style="margin-top: 10;">
          <li @click="toggleMenuBar" class="mt-6">
            <router-link
              @click.native="$scrollToTop"
              class="text-white hover:text-gray-400 text-lg"
              :to="{ name: 'home'}"
            >{{$t('pages.landingPage.name') | uppercase}}</router-link>
          </li>
          <li @click="toggleMenuBar" class="mt-6">
            <router-link
              @click.native="$scrollToTop"
              class="text-white hover:text-gray-400 text-lg"
              :to="{ name: 'projectOverview'}"
            >{{$t('pages.projectOverviewPage.name') | uppercase}}</router-link>
          </li>
          <li @click="toggleMenuBar" class="mt-6">
            <router-link
              @click.native="$scrollToTop"
              class="text-white hover:text-gray-400 text-lg"
              :to="{ name: 'virtualReality'}"
            >{{$t('pages.virtualRealityPage.name') | uppercase}}</router-link>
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
            class="languageButton flex text-white relative cursor-pointer hover:text-gray-400"
            style="left: 25px;"
            @click="toggleLanguageMenu"
          >
            <languageSvg :class="[isLanguageMenuOpen ? 'languageMenuIsActive' : '']" />
            <caretSvg :class="[isLanguageMenuOpen ? 'rotateCaret' : 'transition']" />
          </div>
          <div class="languageMenu" :class="[isLanguageMenuOpen ? '' : 'invisible']">
            <ul class="flex flex-col text-center">
              <li
                class="mt-6 hover:text-gray-400 cursor-pointer text-white text-lg"
                @click="toggleMenuBar($event); toggleLanguageMenu($event); swapLanguage('en')"
                :class="[$i18n.locale === 'en' ? '' : 'font-thin']"
              >{{$t('pages.misc.language.english') | uppercase}}</li>
              <li
                class="mt-6 hover:text-gray-400 cursor-pointer text-white text-lg"
                @click="toggleMenuBar($event); toggleLanguageMenu($event); swapLanguage('de')"
                :class="[$i18n.locale === 'de' ? '' : 'font-thin']"
              >{{$t('pages.misc.language.german') | uppercase}}</li>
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
      if (this.isMenuBarOpen) {
        document.body.style.overflowY = "hidden";
      } else {
        document.body.style.overflowY = "auto";
      }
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
  color: #cbd5e0;
}

.hideSidebar {
  width: 0;
}

.rotateCaret {
  color: #cbd5e0;
  transform: rotate(180deg);
  transform-origin: center center;
  transition: 0.5s;
}
</style>