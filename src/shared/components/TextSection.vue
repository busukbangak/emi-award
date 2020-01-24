<template>
  <div class="mt-8 mb-8 flex flex-wrap overflow-hidden">
    <div class="w-full overflow-hidden md:w-1/2 text-4xl">
      <h1 class="text-center md:text-left">
        {{ titleFirstLine }}
        <br />
        {{ titleSecondLine }}
      </h1>
    </div>

    <div class="mt-2 w-full overflow-hidden md:w-1/2">
      <p
        class="text-center md:text-left"
      >
      {{ text }}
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