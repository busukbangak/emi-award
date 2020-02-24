<template>
  <div id="branding" class="flex items-center flex-shrink-0 text-black mr-6">
    <router-link
      @click.native="$scrollToTop"
      tag="span"
      class="font-semibold text-2xl tracking-tight cursor-pointer"
      :to="{ name: 'home'}"
    >EMI AWARD</router-link>
  </div>
</template>