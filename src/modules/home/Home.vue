<template>
  <div>
    <h1>This is the home page</h1>
    {{ pages.misc }}
  </div>
</template>

<script>
import { mapGetters } from "vuex";

export default {
  computed: {
    ...mapGetters(["projects", "pages"])
  }
};
</script>