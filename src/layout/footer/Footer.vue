<template>
  <div class="bg-gray-200">
    <div class="pt-6 pb-12 w-10/12 m-auto">
      <div class="flex flex-wrap overflow-hidden pb-6">
        <div id="sponsors-section" class="pt-6 w-full overflow-hidden lg:w-1/2">
          <h3 class="text-lg">{{$t('pages.misc.footer.sponsorsTitle') | uppercase}}</h3>
          <div
            id="sponsors"
            class="flex flex-wrap overflow-hidden w-9/12"
            style="justify-content: space-between;"
          >
            <a href="https://www.ergosign.de/de" rel="noopener" target="_blank">
              <img
                :src="ergosignImg"
                class="w-full overflow-hidden lg:w-1/3"
                style="margin-top: 15px; height: 40px; width: 115px;"
                alt="Ergosign"
              />
            </a>
            <a href="https://www.mach.de/de" rel="noopener" target="_blank">
              <img
                :src="machagImg"
                class="w-full overflow-hidden lg:w-1/3"
                style="margin-top: 15px; height: 40px; width: 115px;"
                alt="Mach AG"
              />
            </a>
            <a href="https://www.jb.de/" rel="noopener" target="_blank">
              <img
                :src="jungeImg"
                class="w-full overflow-hidden lg:w-1/3"
                style="margin-top: 15px; height: 40px; width: 115px;"
                alt="Junge"
              />
            </a>
          </div>
        </div>

        <div id="social-section" class="pt-6 w-full overflow-hidden lg:w-1/2">
          <h3 class="text-lg">{{$t('pages.misc.footer.socialTitle') | uppercase}}</h3>
          <div
            id="social"
            class="flex flex-wrap overflow-hidden"
            style="width: 40%;justify-content: space-between;"
          >
            <a href="https://www.facebook.com/events/186373419415258/" rel="noopener" target="_blank">
              <img
                :src="facebookImg"
                class="w-full overflow-hidden lg:w-1/3"
                style="margin-top: 15px; height: 40px; width: 40px;"
                alt="Facebook"
              />
            </a>
            <a href="https://www.instagram.com/emi_award_luebeck" rel="noopener" target="_blank">
              <img
                :src="instagramImg"
                class="w-full overflow-hidden lg:w-1/3"
                style="margin-top: 15px; height: 40px; width: 40px;"
                alt="Instagram"
              />
            </a>
            <a href="https://twitter.com/HI_MDI" rel="noopener" target="_blank">
              <img
                :src="twitterImg"
                class="w-full overflow-hidden lg:w-1/3"
                style=" margin-top: 15px; height: 40px; width: 40px;"
                alt="Twitter"
              />
            </a>
          </div>
        </div>
      </div>
      <app-separator></app-separator>
      <div class="flex flex-wrap overflow-hidden">
        <div id="leftFooterContentSection" class="pt-6 w-full overflow-hidden lg:w-1/2">
          <div id="leftFooterContent" class="flex flex-wrap overflow-hidden">
            <p
              class="w-full overflow-hidden text-base lg:w-24"
              :class="[$i18n.locale === 'de' ? 'lg:mr-5' : 'lg:mr-1']"
            >
              <a
                href="#"
                class="text-gray-900 hover:text-gray-600"
              >{{$t('pages.misc.footer.imprint') | uppercase}}</a>
            </p>
            <p class="w-full overflow-hidden text-base lg:w-24">
              <a
                href="#"
                class="text-gray-900 hover:text-gray-600"
              >{{$t('pages.misc.footer.adress') | uppercase}}</a>
            </p>
            <p class="w-full overflow-hidden text-base lg:w-32 lg:mr-6">
              <a
                href="#"
                class="text-gray-900 hover:text-gray-600"
              >{{$t('pages.misc.footer.privacy') | uppercase}}</a>
            </p>
          </div>
        </div>
        <div id="rightFooterContentSection" class="pt-6 w-full overflow-hidden lg:w-1/2">
          <div id="rightFooterContent" class="flex flex-wrap overflow-hidden">
            <p class="w-full overflow-hidden text-base lg:w-1/2">
              {{$t('pages.misc.footer.contactNumberText') | uppercase}}
              <a
                :href="`tel:${$t('pages.misc.footer.contactNumber')}`"
                class="text-gray-900 hover:text-gray-600"
              >{{$t('pages.misc.footer.contactNumber') | uppercase}}</a>
            </p>
            <p class="w-full overflow-hidden text-base lg:w-1/2">
              E-Mail:
              <a
                :href="`mailto:${$t('pages.misc.footer.email')}`"
                target="_blank"
                class="text-gray-900 hover:text-gray-600"
              >{{ $t('pages.misc.footer.email') | uppercase}}</a>
            </p>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import ergosignImg from "../../assets/sponsors/ergosign.png";
import machagImg from "../../assets/sponsors/machag.jpeg";
import jungeImg from "../../assets/sponsors/junge.svg";
import facebookImg from "../../assets/social/facebook.png";
import instagramImg from "../../assets/social/instagram.png";
import twitterImg from "../../assets/social/twitter.png";
import separatorComponent from "../../shared/components/Separator.vue";

/* TODO: Maybe use consistent icon design */

export default {
  components: {
    appSeparator: separatorComponent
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
  }
};
</script>