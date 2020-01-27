<template>
  <a-entity look-at="#zero">
    <!-- ProjektBild -->
    <a-image width="1" height="0.751" :src="getImage(selectedImage)"></a-image>

    <!-- Rahmen -->
    <Frame :placement="placement" scale="1.7 1.7 1.7" />

    <!-- Buttons -->
    <a-cylinder class="clickable" id="gallery-right-control" position="0.9 0 0" rotation="0 90 90" color="#616161" segments-radial="3" height="0.1" radius="0.15" scale-on-mouseenter scale-on-mouseleave cursor-listener-gallery-buttons></a-cylinder>
    <a-cylinder class="clickable" id="gallery-left-control" position="-0.861 0 0" rotation="0 -90 90" color="#616161" segments-radial="3" height="0.1" radius="0.15" scale-on-mouseenter scale-on-mouseleave cursor-listener-gallery-buttons></a-cylinder>

    <!-- Vorschaubilder -->
    <a-image v-for="(image, index) in images" :key="image._id" :id="index" class="clickable" width="0.333" height="0.250" :position="calcPreviewPosition(index)" :src="getImage(index)" scale-on-mouseenter scale-on-mouseleave cursor-listener-preview>
      <a-box v-if="isSelected(index, selectedImage)" color="black" depth="0.02" height="0.02" width="0.3" position="0 -0.16 0"></a-box>
    </a-image>
  </a-entity>
</template>

<script>
import Frame from "./Frame"

export default {
  name: 'PictureGallery',
  data: function () {
    return {
      // Hauptbild
      selectedImage: Number
    }
  },
  props: {
    // Galeriebilder
    images: Array,

    // Platzierung des Projektes
    placement: Number,

    // Bus fuer Kommunikation
    bus: Object
  },
  created: function () {
    // Referenz speichern
    const _this = this; 

    // Setze Hauptbild
    _this.selectedImage = 0;

    // Kommunikation setzen
    _this.bus.$on('selectPreview', (index) => _this.selectPreview(index));
    _this.bus.$on('gallery-control', (direction) => _this.galleryControl(direction));
  },
  beforeDestroy(){
    // Referenz speichern
    const _this = this; 

    // Kommunikation entfernen
    _this.bus.$off('selectPreview');
    _this.bus.$off('gallery-control');
  },
  components: {
    Frame
  },
  methods: {
    selectPreview: function(index) {
      this.selectedImage = index;
    },
    galleryControl: function(direction) {
      if (parseInt(direction) > 0) {
        this.selectedImage++;
      }else {
        this.selectedImage--;
      }

      // Ueberpruefe Grenzen
      if (this.selectedImage > (this.images.length-1)) {
        this.selectedImage = 0;
      }else if (this.selectedImage < 0) {
        this.selectedImage = (this.images.length-1);
      }
    },
    getImage: function(index) {
      // Bekomme das Projektbild
      return this.images[index];
    },
    calcPreviewPosition: function(index) {
      // Berechne die Position des Vorschaubildes

      // Berechne die y Position
      var yPos = -0.75;
      
      const limit = 4;
      if (index >= limit) {
        // Neue Reihe
        yPos = -1.1;

        // Beginne am Anfang
        index = index-limit;
      }

      // Basis, damit der erste Button im Sichtbereich des Benutzers ist
      const basisX = -0.6;

      // Berechne die x Position
      const xPos = basisX+index*0.4;

      // Gebe die Position als String zurück
      return String(xPos) + ' ' + String(yPos) + ' ' + String(0);
    },
    isSelected: function(index, selectedImage) {
      // Markiere ausgewaehltes Bild
      if (index == selectedImage) {
        return true;
      }else {
        return false;
      }
    }
  }
}

</script>