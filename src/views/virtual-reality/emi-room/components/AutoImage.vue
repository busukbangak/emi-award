<template>
  <a-image :width="width" :height="height" :src="src"></a-image>
</template>

<script>

export default {
  name: 'AutoImage',
  props: {
    width: Number,
    height: Number,
    src: String
  },
  created: function () {
    if(this.width !== undefined) {
      this.width = this.width;
      this.calcImageSize(this.src);
    }else if (this.height !== undefined) {
      this.height = this.height;
      
    }
  },
  methods: {
    calcImageSize: function(imagePath) {
      var img = new Image();
      img.onload = function() {
        const imageWidth = this.width;
        const imageHeight = this.height;
        const factor = this.width/this.height;
        return factor;
      }
      img.src = imagePath;
    }
  }
}

</script>