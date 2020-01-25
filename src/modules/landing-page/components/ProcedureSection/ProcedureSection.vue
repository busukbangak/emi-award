<template>
  <div class="mt-6 mb-6 flex flex-wrap overflow-hidden">
    <div class="w-full overflow-hidden">
      <h2 class="text-center text-4xl font-bold">ABLAUF</h2>
    </div>
    <div class="w-full overflow-hidden">
      <app-procedure-list></app-procedure-list>
    </div>
  </div>
</template>

<script>
import appProcedureList from "./ProcedureList.vue";

export default {
  components: {
    appProcedureList: appProcedureList
  }
};
</script>