<template>
  <div class="mt-6 mb-6 flex flex-wrap overflow-hidden">
    <div class="w-full overflow-hidden lg:w-1/2">
      <div class="circleStep z-10" style=" position: relative;">
        <p class="stepNumber">{{stepIndex}}</p>
      </div>
      <img class="imageFrame" style="width: 400px; height: 300px; position: relative; object-fit: cover;" :src="stepImage" />
    </div>
    <div class="w-full overflow-hidden lg:w-1/2">
      <p class="text-center lg:text-left mt-8">
        <span v-html="stepText"></span>
      </p>
    </div>
  </div>
</template>

<script>
export default {
  props: {
    stepIndex: Number,
    stepImage: String,
    stepText: String
  }
};
</script>

<style lang="scss" scoped>
@media (min-width: 0px) {
  .circleStep {
    box-shadow: 2px 2px 2px 1px rgba(0, 0, 0, 0.2);
    background: #fc7f31;
    border-radius: 50%;
    position: initial;
    height: 65px;
    width: 65px;
    margin: auto;

    .stepNumber {
      color: whitesmoke;
      font-size: 20px;
      height: 100%;
      text-align: center;
      padding-top: 16px;
    }
  }

  .imageFrame {
    margin: -25px auto;
  }
}
@media (min-width: 1024px) {
  .circleStep {
    position: absolute;
    height: 80px;
    width: 80px;
    margin: 0;

    .stepNumber {
      font-size: 24px;
      height: 100%;
      text-align: center;
      padding-top: 20px;
    }
  }

  .imageFrame {
    margin: -40px 40px;
  }
}
</style>