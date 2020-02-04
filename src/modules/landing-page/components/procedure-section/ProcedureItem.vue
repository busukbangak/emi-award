<template>
  <div class="mt-12 mb-12 flex flex-wrap overflow-hidden">
    <div class="w-full overflow-hidden lg:w-1/2">
      <div class="circleStep z-10">
        <p class="stepNumber">{{stepIndex}}</p>
      </div>
      <img class="imageFrame" style="position: relative; object-fit: cover;" :src="stepImage" />
    </div>
    <div class="w-full overflow-hidden lg:-mt-4 lg:w-1/2">
      <h1 class="mt-3 mb-3 font-medium">
        {{ stepTitle }}
        </h1>
      <p class="text-left">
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
    stepTitle: String,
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
    position: absolute;
    height: 65px;
    width: 65px;
    margin: -25px;

    .stepNumber {
      color: whitesmoke;
      font-size: 20px;
      height: 100%;
      text-align: center;
      padding-top: 16px;
    }
  }

  .imageFrame {
    width: 100%;
    height: 300px;
  }
}
@media (min-width: 1024px) {
  .circleStep {
    height: 80px;
    width: 80px;
     margin: -30px;

    .stepNumber {
      font-size: 24px;
      height: 100%;
      text-align: center;
      padding-top: 20px;
    }
  }

  .imageFrame {
    width: 400px;
    height: 300px;
  }
}
</style>