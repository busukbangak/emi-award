<template>
  <div class="flex flex-wrap overflow-hidden">
    <div class="w-full overflow-hidden lg:w-1/2 text-4xl">
      <h1 class="text-left mb-3 font-medium">
        {{ titleFirstLine | uppercase}}
        <br v-if="titleSecondLine"/>
        {{ titleSecondLine | uppercase}}
        <br v-if="titleThirdLine"/>
        {{ titleThirdLine | uppercase}}
      </h1>
    </div>

    <div class="w-full overflow-hidden lg:w-1/2">
      <div class="mt-2 text-left">
        <slot></slot>
      </div>
    </div>
  </div>
</template>


<script>
export default {
  props: {
    titleFirstLine: String,
    titleSecondLine: String,
    titleThirdLine: String
  }
};
</script>
