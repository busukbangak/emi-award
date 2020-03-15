<template>
  <div>
    <!--<div class="hero-image flex">
      <div class="text-white m-auto" style="width: 80%;">
        <h1
          class="text-5xl"
          style="font-weight: 400; line-height: 60px;"
        >{{ $t("pages.virtualRealityPage.titleFirstLine") }}</h1>
        <h1 class="text-2xl">{{ $t("pages.virtualRealityPage.subtitleFirstLine") }}</h1>
      </div>
    </div>-->
    <app-herobanner
        id="pd-herobanner-section"
        class="w-full overflow-hidden mb-10"
        :image="'/assets/emiRoom/emiRoom.png'"
        :titleFirstLine="$t('pages.virtualRealityPage.titleFirstLine')"
        :subtitleFirstLine="$t('pages.virtualRealityPage.subtitleFirstLine')"
        :isTextCentered="false"
        :textPageMargin="'10/12'"
        :backgroundOverlayOpacity="75"
        :height="'500'"
        :titleTextSize="'text-5xl'"
        :subtitleTextSize="'text-2xl'"
        :isScrollSymbol="true"
        :isParallax="true"
      ></app-herobanner>

    <p class="text-3xl font-bold text-center mt-10">{{ $t("pages.virtualRealityPage.controlSection") }}</p>

    <div class="flex flex-wrap max-w-5xl mx-auto mt-5 pb-5">
      <div class="w-full overflow-hidden lg:w-1/2">
        <div class="w-20 h-11 m-auto">
          <desktopSvg class="iconControl" style="width: 62px; height: 62px;"/>
        </div>
        <p
          class="text-2xl text-center font-bold m-2"
        >{{ $t("pages.virtualRealityPage.computerTitle") }}</p>
        <ul class="list-disc mr-5 ml-10">
          <span v-html="$t('pages.virtualRealityPage.computerControl')"></span>
        </ul>
      </div>
      <div class="w-full overflow-hidden lg:w-1/2">
        <div class="w-20 h-11 m-auto">
          <mobileSvg class="iconControl" style="width: 60px; height: 60px;"/>
        </div>
        <p
          class="text-2xl text-center font-bold m-2"
        >{{ $t("pages.virtualRealityPage.smartphoneTitle") }}</p>
        <ul class="list-disc mr-5 ml-10">
          <span v-html="$t('pages.virtualRealityPage.smartphoneControl')"></span>
        </ul>
      </div>
    </div>

    <p class="text-3xl font-bold text-center mt-10">{{ $t("pages.virtualRealityPage.symbolSection") }}</p>

    <div class="flex flex-wrap max-w-5xl mx-auto mt-5">
      <div class="w-full overflow-hidden sm:w-1/2 md:w-1/3 lg:w-1/4 pb-2">
        <div class="w-20 h-11 m-auto">
          <hintPlacementSvg class="iconControl" style="width: 52px; height: 60px;"/>
        </div>
        <p
          class="text-lg text-center font-bold m-2"
        >{{ $t("pages.virtualRealityPage.symbolPlacement") }}</p>
      </div>
      <div class="w-full overflow-hidden sm:w-1/2 md:w-1/3 lg:w-1/4 pb-2">
        <div class="w-32 h-11 m-auto">
          <hintRotationControl class="iconControl" style="width: 120px; height: 60px;"/>
        </div>
        <p
          class="text-lg text-center font-bold m-2"
        >{{ $t("pages.virtualRealityPage.symbolControl") }}</p>
      </div>
      <div class="w-full overflow-hidden sm:w-1/2 md:w-1/3 lg:w-1/4 pb-2">
        <div class="w-20 h-11 m-auto">
          <hint3DSvg class="iconControl" style="width: 46px; height: 60px;"/>
        </div>
        <p
          class="text-lg text-center font-bold m-2"
        >{{ $t("pages.virtualRealityPage.symbolModel") }}</p>
      </div>
      <div class="w-full overflow-hidden sm:w-1/2 md:w-1/3 lg:w-1/4">
        <div class="w-20 h-11 m-auto">
          <hint360Svg class="iconControl" style="width: 60px; height: 60px;"/>
        </div>
        <p
          class="text-lg text-center font-bold m-2"
        >{{ $t("pages.virtualRealityPage.symbol360") }}</p>
      </div>
    </div>

    <div class="flex items-center h-32">
      <div class="flex-1 m-3"></div>
      <router-link :to="{ name: 'emiRoom'}">
        <button
          class="bg-gray-800 hover:bg-gray-700 text-white font-bold py-2 px-4 border-b-4 border-gray-900 hover:border-gray-800 rounded"
        >{{ $t("pages.virtualRealityPage.enterVRButton") }}</button>
      </router-link>
      <div class="flex-1 m-2"></div>
    </div>
  </div>
</template>
<script>
import herobanner from "../../shared/components/Herobanner.vue"
import mobileSvg from "../../assets/emiRoom/icon-mobile.svg?inline";
import desktopSvg from "../../assets/emiRoom/icon-desktop.svg?inline";
import hintPlacementSvg from "../../assets/emiRoom/icon-placement.svg?inline";
import hintRotationControl from "../../assets/emiRoom/icon-rotationControl.svg?inline";
import hint3DSvg from "../../assets/emiRoom/icon-3D.svg?inline";
import hint360Svg from "../../assets/emiRoom/icon-360.svg?inline";

export default {
  components: {
    appHerobanner: herobanner,
    mobileSvg,
    desktopSvg,
    hintPlacementSvg,
    hintRotationControl,
    hint3DSvg,
    hint360Svg
  }
}
</script>

<style>
.hero-image {
  background-image: linear-gradient(rgba(0, 0, 0, 0.6), rgba(0, 0, 0, 0.6)), url("/assets/emiRoom/emiRoom.png");
  height: 350px;
  background-position: center;
  background-repeat: no-repeat;
  background-size: cover;
  position: relative;
}
.iconControl {
  vertical-align: middle;
  margin: auto;
}
</style>
