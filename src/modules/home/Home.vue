<template>
  <div>
    <h1>This is the home page</h1>
        {{ projects }}
        <img :src="getMedia()[0]">
  </div>
</template>

<script>
import { mapGetters } from 'vuex'

export default {
  methods: {
    getMedia () {
      return this.projects[0].media;
    }
  },
  computed: {
    ...mapGetters([
      'projects'
    ])
  }
}
</script>