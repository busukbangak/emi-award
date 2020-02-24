<template>
  <div class="m-6 flex flex-wrap">
    <div class="mb-6 w-1/2 sm:w-1/3">
      <img @click="share('facebook')" class="w-12 h-12 m-auto cursor-pointer" :src="facebookImg" />
    </div>
    <div class="mb-6 w-1/2 sm:w-1/3">
      <img class="w-12 h-12 m-auto cursor-pointer" :src="instagramImg" />
    </div>
    <div class="mb-6 w-1/2 sm:w-1/3">
      <img @click="share('twitter')" class="w-12 h-12 m-auto cursor-pointer" :src="twitterImg" />
    </div>
    <div class="mb-6 w-1/2 sm:w-1/3">
      <img class="w-12 h-12 m-auto cursor-pointer" :src="vkImg" />
    </div>
    <div class="mb-6 w-1/2 sm:w-1/3">
      <img class="w-12 h-12 m-auto cursor-pointer" :src="mailImg" />
    </div>
    <div class="mb-6 w-1/2 sm:w-1/3">
      <img class="w-12 h-12 m-auto cursor-pointer" :src="whatsappImg" />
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

/* TODO: Use consistent icon design */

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
      whatsappImg: whatsapp
    };
  },
  methods: {
    share(provider) {
      switch (provider) {
        case "facebook":
          window.open(
            `https://www.facebook.com/sharer/sharer.php?u=${window.location.href}`,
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