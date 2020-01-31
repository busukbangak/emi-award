<template>
  <div style="background: rgb(235, 235, 235);">
    <div style="width: 80%; margin: auto;" class="pt-6 pb-12">
      <div class="flex flex-wrap overflow-hidden pb-6">
        <div id="sponsors-section" class="pt-6 w-full overflow-hidden lg:w-1/2">
          <h3 class="text-xl font-medium">{{pages.misc.footer.sponsorsTitle}}</h3>
          <div
            id="sponsors"
            class="flex flex-wrap overflow-hidden"
            style="width: 80%; justify-content: space-between;"
          >
            <img
              :src="ergosignImg"
              class="w-full overflow-hidden lg:w-1/3"
              style="margin-top: 15px; height: 50px; width: 125px;"
            />
            <img
              :src="machagImg"
              class="w-full overflow-hidden lg:w-1/3"
              style="margin-top: 15px; height: 50px; width: 125px;"
            />
            <img
              :src="jungeImg"
              class="w-full overflow-hidden lg:w-1/3"
              style="margin-top: 15px; height: 50px; width: 125px;"
            />
          </div>
        </div>

        <div id="social-section" class="pt-6 w-full overflow-hidden lg:w-1/2">
          <h3 class="text-xl font-medium">{{pages.misc.footer.socialTitle}}</h3>
          <div
            id="social"
            class="flex flex-wrap overflow-hidden"
            style="width: 50%;justify-content: space-between;"
          >
            <img
              :src="facebookImg"
              class="w-full overflow-hidden lg:w-1/3"
              style="margin-top: 15px; height: 50px; width: 50px;"
            />
            <img
              :src="instagramImg"
              class="w-full overflow-hidden lg:w-1/3"
              style="margin-top: 15px; height: 50px; width: 50px;"
            />
            <img
              :src="twitterImg"
              class="w-full overflow-hidden lg:w-1/3"
              style=" margin-top: 15px; height: 50px; width: 50px;"
            />
          </div>
        </div>
      </div>
      <app-seperator></app-seperator>
      <div class="flex flex-wrap overflow-hidden">
        <div id="leftFooterContentSection" class="pt-6 w-full overflow-hidden lg:w-1/2">
          <div
            id="leftFooterContent"
            class="flex flex-wrap overflow-hidden"
            style="width: 80%; justify-content: space-between;"
          >
            <p class="w-full overflow-hidden lg:w-1/3">{{pages.misc.footer.imprint}}</p>
            <p class="w-full overflow-hidden lg:w-1/3">{{pages.misc.footer.contact}}</p>
            <p class="w-full overflow-hidden lg:w-1/3">{{pages.misc.footer.privacy}}</p>
          </div>
        </div>
        <div id="rightFooterContentSection" class="pt-6 w-full overflow-hidden lg:w-1/2">
          <div
            id="rightFooterContent"
            class="flex flex-wrap overflow-hidden"
            style="width: 80%; justify-content: space-between;"
          >
            <p class="w-full overflow-hidden lg:w-1/3">{{pages.misc.footer.contactNumber}}</p>
            <p class="w-full overflow-hidden lg:w-1/3">E-Mail: {{ pages.misc.footer.email }}</p>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { mapGetters } from "vuex";
import ergosignImg from "../../assets/sponsors/ergosign.png";
import machagImg from "../../assets/sponsors/machag.jpeg";
import jungeImg from "../../assets/sponsors/junge.svg";
import facebookImg from "../../assets/social/facebook.png";
import instagramImg from "../../assets/social/instagram.png";
import twitterImg from "../../assets/social/twitter.png";

import seperatorComponent from "../../shared/components/Seperator.vue";

export default {
  components: {
    appSeperator: seperatorComponent
  },
  data() {
    return {
      ergosignImg: ergosignImg,
      machagImg: machagImg,
      jungeImg: jungeImg,
      facebookImg: facebookImg,
      instagramImg: instagramImg,
      twitterImg: twitterImg
    };
  },
  computed: {
    ...mapGetters(["pages"])
  }
};
</script>