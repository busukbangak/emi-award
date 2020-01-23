<template>
  <div>
    <router-link :to="{ name: 'emiRoom'}">
      <button class="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded">ENTER VR</button>
    </router-link>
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