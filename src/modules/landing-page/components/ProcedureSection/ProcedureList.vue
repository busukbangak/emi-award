<template>
  <div>
    <div v-for="(step) in steps" :key="step.stepIndex">
      <app-procedure-item :stepIndex="step.stepIndex" :stepImage="step.stepImage" :stepTitle="step.stepTitle" :stepText="step.stepText"></app-procedure-item>
    </div>
  </div>
</template>

<script>
import appProcedureItem from "./ProcedureItem.vue";

export default {
  components: {
    appProcedureItem: appProcedureItem
  },
  props: {
    steps: Array
  }
};
</script>