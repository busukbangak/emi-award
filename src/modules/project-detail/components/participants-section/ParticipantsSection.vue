<template>
  <app-text-section :titleFirstLine="$t('pages.projectDetailPage.participants')">
    <ul>
      <li
        v-for="(participant, index) in participants"
        :key="index"
      >{{ participant }}</li>
    </ul>
  </app-text-section>
</template>


<script>
import textSection from "../../../../shared/components/TextSection";

export default {
  props: {
    participants: Array
  },
  components: {
    appTextSection: textSection
  }
};
</script>
