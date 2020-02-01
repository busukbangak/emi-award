<template>
  <div class="flex flex-wrap overflow-hidden" style="width:80%; margin: 24px auto 24px;">
    <div class="w-full overflow-hidden">
      <h2 class="text-left lg:text-center text-4xl font-bold">{{ $t('pages.landingPage.procedureSection.title') }}</h2>
    </div>
    <div class="w-full overflow-hidden">
      <app-procedure-list :steps="$t('pages.landingPage.procedureSection.steps')"></app-procedure-list>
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