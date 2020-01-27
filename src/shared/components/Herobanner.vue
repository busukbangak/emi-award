<template>
  <div>
    <div
      style="height: 600px; background-repeat: no-repeat; background-size: cover; background-clip: border-box;"
      :style="{ backgroundImage: `url('${image}')` }"
    >
      <div style="width: 74%; margin: auto;">
        <h1
          class="herobannerTitle"
          style="color: white; font-size: 100px; line-height: 1; padding-top: 100px; font-weight: 600;"
        >
          {{ titleFirstLine }}
          <br />
          {{ titleSecondLine }}
        </h1>
        <h2
          class="herobannerSubtitle"
          style="color: white; font-size: 35px; font-weight: 500; margin-top: 25px;"
        >
          {{ subtitleFirstLine }}
          <br />
          {{ subtitleSecondLine }}
        </h2>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  props: {
    image: String,
    titleFirstLine: String,
    titleSecondLine: String,
    subtitleFirstLine: String,
    subtitleSecondLine: String
  }
};
</script>

<style lang="scss" scoped>
@media (max-width: 1024px) {
  .herobannerTitle {
    text-align: center;
  }

  .herobannerSubtitle {
    text-align: center;
  }
}
</style>