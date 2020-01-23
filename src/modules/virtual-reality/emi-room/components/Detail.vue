<template>
  <a-entity>
    <a-text position="0 1 -3.0" :value="project.title" color="black" align="center" width="10"></a-text>
    <a-entity position="0 -0.85 -2.0">
      <!-- Podest -->
      <a-cylinder color="#bdbdbd" height="0.1" radius="0.7" position="0 0 0" segments-radial="12" animation="property: rotation; to: 0 360 0; loop: true; dur: 60000; easing: linear"></a-cylinder> 
      <a-cylinder color="#bdbdbd" height="0.1" radius="0.6" position="0 0.1 0" segments-radial="12" animation="property: rotation; to: 0 -360 0; loop: true; dur: 60000; easing: linear"></a-cylinder> 

    <!-- Model -->
      <a-gltf-model src="#emi_pokal" position="0 0.7 0"scale="0.22 0.22 0.22" animation="property: rotation; to: 0 360 0; loop: true; dur: 4000; easing: linear"></a-gltf-model>
    </a-entity> 
  </a-entity>    
</template>

<script>

export default {
  name: 'Detail',
  props: {
    project: Object
  },
  components: {},
  methods: {}
}
</script>