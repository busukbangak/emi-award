<template>
  <div class="mt-6 mb-6 flex flex-wrap overflow-hidden">
    <div class="w-full overflow-hidden lg:w-1/2 text-4xl">
      <h1 class="text-center lg:text-left mb-6 font-bold">
        {{ titleFirstLine }}
        <br />
        {{ titleSecondLine }}
      </h1>
    </div>

    <div class="w-full overflow-hidden lg:w-1/2">
      <p
        class="mt-2 text-center lg:text-left"
      >
      <span v-html="text"></span>
      </p>
    </div>
  </div>
</template>


<script>
export default {
  props: {
    titleFirstLine: String,
    titleSecondLine: String,
    text: String,
  }
};
</script>