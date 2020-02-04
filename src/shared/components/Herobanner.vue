<template>
  <div
    class="relative"
    style="background-repeat: no-repeat; background-size: cover; background-clip: border-box; background-attachment: fixed;"
    :style="{ backgroundImage: `url('${image}')`, height: `${height}px` }"
  >
    <div
      class="backgroundOverlay absolute w-full h-full bg-gray-900 top-0 left-0 z-10"
      :class="[`opacity-${backgroundOverlayOpacity}`]"
    ></div>
    <div
      class="m-auto relative z-20"
      :class="[`w-${textPageMargin}`, isTextCentered ? 'text-center' : '']"
    >
      <h1
        class="herobannerTitle text-5xl lg:text-6xl"
        style="color: white; line-height: 1; font-weight: 500;"
        :style="{paddingTop: `${0.25 * height}px`}"
      >
        {{ titleFirstLine | uppercase}}
        <br />
        {{ titleSecondLine | uppercase}}
      </h1>
      <h2
        class="herobannerSubtitle text-3xl lg:text-4xl"
        :class="[isTextCentered ? 'text-center' : '']"
        style="color: white; font-weight: 400; margin-top: 25px;"
      >
        {{ subtitleFirstLine | uppercase}}
        <br />
        {{ subtitleSecondLine | uppercase}}
      </h2>
    </div>
    <a :href="`#downSvg`">
      <down-svg
        id="downSvg"
        class="absolute z-20 text-white m-auto left-0 right-0 bottom-0 hover:text-orange-500"
      ></down-svg>
    </a>
  </div>
</template>

<script>
import downSvg from "../../assets/herobanner/down.svg?inline?";

/* TODO: Fix unresponsive title text on long titles */
export default {
  components: {
    downSvg: downSvg
  },
  props: {
    image: String,
    titleFirstLine: String,
    titleSecondLine: String,
    subtitleFirstLine: String,
    subtitleSecondLine: String,
    isTextCentered: Boolean,
    textPageMargin: String,
    backgroundOverlayOpacity: Number,
    height: Number
  }
};
</script>
