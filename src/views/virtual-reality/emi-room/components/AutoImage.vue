<template>
  <a-entity>
    <!-- Bild, falls Asset noch nicht geladen nicht anzeigen -->
    <a-image v-if="show" :width="width.toString()" :height="height.toString()" :src="calcSizes(src)"></a-image>

    <!-- Platzhalter für weitere Projekte -->
    <slot></slot>
  </a-entity>
</template>

<script>

export default {
  name: 'AutoImage',
  data: function () {
    return {
      // Breite
      width: Number,

      // Hoehe
      height: Number,

      // Bild geladen
      show: false
    }
  },
  props: {
    // Maximale Breite
    maxWidth: Number,

    // Maximale Höhe
    maxHeight: Number,

    // Bildquelle
    src: String
  },
  created: function () {
    // Berechne initial die Groesse
    this.calcSizes();
  },
  methods: {
    calcSizes: function(src) {
      // Referenz speichern
      const _this = this; 

      var img = new Image();
      img.onload = function() {
        const imageWidth = this.width;
        const imageHeight = this.height;

        // Wenn Breite des Bildes groesser als hoehe, nutze Breite voll aus
        // Sonst hoehe
        // Passe die andere Seite an, damit das Verhaeltniss der Seiten nicht veraendert wird
        if (imageWidth > imageHeight) {
          _this.width = _this.maxWidth;

          const factorHeight = imageHeight/imageWidth;
          _this.height = _this.width*factorHeight;
        }else {
          _this.height = _this.maxHeight;

          const factorWidth = imageWidth/imageHeight;
          _this.width = _this.height*factorWidth;
        }

        _this.show = true;
      }
      img.src = this.src;

      return src;
    }
  }
}

</script>