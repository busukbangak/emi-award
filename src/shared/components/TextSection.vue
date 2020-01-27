<template>
  <div class="flex flex-wrap overflow-hidden" style="width:74%; margin: 24px auto 24px;">
    <div class="w-full overflow-hidden lg:w-1/2 text-4xl">
      <h1 class="text-center lg:text-left mb-6 font-bold">
        {{ titleFirstLine }}
        <br />
        {{ titleSecondLine }}
        <br />
        {{ titleThirdLine }}
      </h1>
    </div>

    <div class="w-full overflow-hidden lg:w-1/2">
      <div class="mt-2 text-center lg:text-left">
        <div v-html="htmlText"></div>
      </div>
    </div>
  </div>
</template>


<script>
export default {
  props: {
    titleFirstLine: String,
    titleSecondLine: String,
    titleThirdLine: String,
    htmlText: String
  }
};
</script>
