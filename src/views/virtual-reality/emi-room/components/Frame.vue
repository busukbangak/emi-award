<template>
  <!-- Rahmen -->
  <a-gltf-model :src="'#' + getFrameModel(placement)"></a-gltf-model>
</template>

<script>
export default {
  name: 'Frame',
  props: {
    // Platzierung des Projektes
    placement: String
  },
  created: function () {},
  components: {},
  methods: {
    getFrameModel: function(placement) {
      // Bekomme den richtigen Rahmen je Platzierung

      if (placement.includes("1")) {
        return "frame_first";
      }else if (placement.includes("2")) {
        return "frame_second";
      }else if (placement.includes("3")) {
        return "frame_third";
      }else {
        return "frame_standard";
      }
    }
  }
}

</script>