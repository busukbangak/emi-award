<template>
  <div id="desktopNavigation">
    <div class="flex">
      <!-- router links -->
      <ul class="routerLinks flex">
        <li class="mr-6">
          <router-link
            @click.native="$scrollToTop"
            class="text-black hover:text-gray-700 text-lg"
            :to="{ name: 'home'}"
          >{{$t('pages.landingPage.name') | uppercase}}</router-link>
        </li>
        <li class="mr-6">
          <router-link
            @click.native="$scrollToTop"
            class="text-black hover:text-gray-700 text-lg"
            :to="{ name: 'projectOverview'}"
          >{{$t('pages.projectOverviewPage.name') | uppercase}}</router-link>
        </li>
        <li class="mr-6">
          <router-link
            @click.native="$scrollToTop"
            class="text-black hover:text-gray-700 text-lg"
            :to="{ name: 'virtualReality'}"
          >{{$t('pages.virtualRealityPage.name') | uppercase}}</router-link>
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
          class="languageButton flex text-black cursor-pointer hover:text-gray-700"
          @click="toggleLanguageMenu($event)"
        >
          <languageSvg :class="[isLanguageMenuOpen ? 'languageMenuIsActive' : '']" />
          <caretSvg :class="[isLanguageMenuOpen ? 'rotateCaret' : 'transition']" />
        </div>
        <div class="languageMenu absolute right-0" :class="[isLanguageMenuOpen ? '' : 'invisible']">
          <ul
            class="mt-5 flex flex-col text-center bg-gray-500"
            style="box-shadow: 2px 2px 2px 2px rgba(0, 0, 0, 0.2);"
          >
            <li
              @click="toggleLanguageMenu($event); swapLanguage('en')"
              class="hover:text-gray-700 hover:bg-gray-300 cursor-pointer pt-3 pb-3 pl-2 pr-2 bg-gray-200 text-lg"
              :class="[$i18n.locale === 'en' ? '' : ' font-thin']"
            >{{$t('pages.misc.language.english') | uppercase}}</li>
            <li
              @click="toggleLanguageMenu($event); swapLanguage('de')"
              class="hover:text-gray-700 hover:bg-gray-300 cursor-pointer pt-3 pb-3 pl-2 pr-2 bg-gray-200 text-lg"
              :class="[$i18n.locale === 'de' ? '' : 'font-thin']"
            >{{$t('pages.misc.language.german') | uppercase}}</li>
          </ul>
        </div>
      </div>
      <!-- language section end -->
    </div>
  </div>
</template>

<script>
import languageSvg from "../../../assets/navigation/language.svg?inline";
import caretSvg from "../../../assets/navigation/caret.svg?inline";

export default {
  components: {
    languageSvg,
    caretSvg
  },
  data() {
    return {
      isLanguageMenuOpen: false
    };
  },
  methods: {
    toggleLanguageMenu(event) {
      this.isLanguageMenuOpen = !this.isLanguageMenuOpen;
    },
    swapLanguage(language) {
      this.$i18n.locale = language;
    }
  }
};
</script>

<style lang="scss" scoped>
.router-link-active {
  border-bottom: solid #2d3748 2px;
}

.transition {
  transition: 0.5s;
}

.languageMenuIsActive {
  color: #4a5568;
}

.rotateCaret {
  color: #4a5568;
  transform: rotate(180deg);
  transform-origin: center center;
  transition: 0.5s;
}
</style>