<template>
  <div id="desktopNavigation">
    <div class="flex">
      <!-- router links -->
      <ul class="routerLinks flex">
        <li class="mr-6">
          <router-link
            class="text-black hover:text-gray-600"
            :to="{ name: 'home'}"
          >{{pages.landingPage.name}}</router-link>
        </li>
        <li class="mr-6">
          <router-link
            class="text-black hover:text-gray-600"
            :to="{ name: 'projectOverview'}"
          >{{pages.projectOverviewPage.name}}</router-link>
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
          @click="toggleLanguageMenu($event)"
        >
          <languageSvg :class="[isLanguageMenuOpen ? 'languageMenuIsActive' : '']" />
          <caretSvg :class="[isLanguageMenuOpen ? 'rotateCaret' : 'transition']" />
        </div>
        <div class="languageMenu absolute right-0" :class="[isLanguageMenuOpen ? '' : 'invisible']">
          <ul
            class="mt-4 flex flex-col text-center bg-gray-500"
            style="box-shadow: 2px 2px 2px 2px rgba(0, 0, 0, 0.2);"
          >
            <li
              @click="toggleLanguageMenu($event); swapLanguage('db-en')"
              class="hover:text-gray-600 cursor-pointer pt-3 pb-3 pl-2 pr-2"
              :class="[$i18n.locale === 'db-en' ? 'text-black' : 'text-gray-500']"
              style="background: #ebebeb;"
            >{{pages.misc.language.english}}</li>
            <li
              @click="toggleLanguageMenu($event); swapLanguage('db-de')"
              class="hover:text-gray-600 cursor-pointer pt-3 pb-3 pl-2 pr-2"
              :class="[$i18n.locale === 'db-de' ? 'text-black' : 'text-gray-500']"
              style="background: #ebebeb;"
            >{{pages.misc.language.german}}</li>
          </ul>
        </div>
      </div>
      <!-- language section end -->
    </div>
  </div>
</template>

<script>
import { mapGetters } from "vuex";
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
  },
  computed: {
    ...mapGetters(["pages"])
  }
};
</script>

<style lang="scss" scoped>
.router-link-active {
  border-bottom: solid black 2px;
}

.transition {
  transition: 0.5s;
}

.languageMenuIsActive {
  color: gray;
}

.rotateCaret {
  color: gray;
  transform: rotate(180deg);
  transform-origin: center center;
  transition: 0.5s;
}
</style>