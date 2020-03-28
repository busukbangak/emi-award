<template>
  <div class="m-6 flex flex-wrap">
    <div class="pt-4 sm:pr-6 pb-6 sm:pl-6  w-1/2 sm:w-1/4">
      <img @click="share('facebook')" class="w-12 h-12 m-auto cursor-pointer" :src="facebookImg" />
    </div>
    <div class="pt-4 sm:pr-6 pb-6 sm:pl-6    w-1/2 sm:w-1/4">
      <img @click="share('twitter')" class="w-12 h-12 m-auto cursor-pointer" :src="twitterImg" />
    </div>
    <div class="pt-4 sm:pr-6 pb-6 sm:pl-6    w-1/2 sm:w-1/4">
      <a :href="mailHref" target="_blank">
        <img class="w-12 h-12 m-auto cursor-pointer" :src="mailImg" />
      </a>
    </div>
    <div class="pt-4 sm:pr-6 pb-6 sm:pl-6  w-1/2 sm:w-1/4">
      <a :href="whatsappHref" target="_blank">
        <img class="w-12 h-12 m-auto cursor-pointer" :src="whatsappImg" />
      </a>
    </div>
  </div>
</template>

<script>
import modalBox from "../../../../shared/components/ModalBox";
import facebook from "../../../../assets/social/facebook.png";
import instagram from "../../../../assets/social/instagram.png";
import twitter from "../../../../assets/social/twitter.png";

import mail from "../../../../assets/social/mail.svg";
import vk from "../../../../assets/social/vk.png";
import whatsapp from "../../../../assets/social/whatsapp.png";

/* TODO: Maybe Use consistent icon design */

export default {
  components: {
    appModalBox: modalBox
  },
  data() {
    return {
      facebookImg: facebook,
      instagramImg: instagram,
      twitterImg: twitter,
      vkImg: vk,
      mailImg: mail,
      whatsappImg: whatsapp,
      mailHref: `mailto:?subject=A project from the EMI-Award&body=I wanted you to see this ${location.href}.`,
      whatsappHref: `https://wa.me/?text=${location.href}`
    };
  },
  methods: {
    share(provider) {
      switch (provider) {
        case "facebook":
          // Wont work in developement, because of localhost urls
          window.open(
            `https://www.facebook.com/sharer/sharer.php?u=${location.href}`,
            "pop",
            "width=600, height=400, scrollbars=no"
          );
          break;
        case "twitter":
          window.open(
            `https://twitter.com/share`,
            "pop",
            "width=600, height=400, scrollbars=no"
          );
          break;
      }
    }
  }
};
</script>