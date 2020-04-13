<template>
  <a-entity>
    <!-- ProjektBild -->
    <AutoImage :maxWidth="1.331" :maxHeight="1.0" :src="getImage(selectedImage)" position="0 -0.005 -0.05" />

    <!-- Rahmen -->
    <Frame :placement="placement" scale="1.7 1.7 1.7" position="0.0 0.0 0.015" /> 

    <!-- 360 Grad Bild Hinweis -->
    <a-gltf-model v-if="isSkyboxImage(selectedImage)" :id="selectedImage" class="clickable" src="#button_360" scale="0.7 0.7 0.7" position="0 0 -0.025" scale-on-mouseenter="to: 0.9 0.9 0.9;" scale-on-mouseleave="to: 0.7 0.7 0.7;" cursor-listener-preview>
       <a-text font="/assets/fonts/Asap-Regular-msdf.json" negate="false" position="0.01 0.04 0.01" value="360°" color="white" align="center" width="3.8"></a-text>
    </a-gltf-model>
  
    <!-- Buttons -->
    <a-cylinder class="clickable" id="gallery-right-control" position="0.9 0 0" rotation="0 90 90" color="#2D3748" segments-radial="3" height="0.1" radius="0.15" scale-on-mouseenter scale-on-mouseleave cursor-listener-gallery-buttons></a-cylinder>
    <a-cylinder class="clickable" id="gallery-left-control" position="-0.861 0 0" rotation="0 -90 90" color="#2D3748" segments-radial="3" height="0.1" radius="0.15" scale-on-mouseenter scale-on-mouseleave cursor-listener-gallery-buttons></a-cylinder>

    <!-- Vorschaubilder -->
    <a-plane v-for="(image, index) in getMedia()" :key="image._id" :id="index" material="opacity: 0.0; transparent: true" width="0.333" height="0.250" :position="calcPreviewPosition(index)" class="clickable" scale-on-mouseenter scale-on-mouseleave cursor-listener-preview>
      <AutoImage :maxWidth="0.333" :maxHeight="0.250" :src="getImage(index)" position="0 0 0.01">
        <a-box v-if="isSelected(index, selectedImage)" color="#DD6B20" depth="0.02" height="0.02" width="0.2" position="0 -0.16 0"></a-box>
        <a-gltf-model v-if="isSkyboxImage(index)" src="#button_360" scale="0.4 0.4 0.4" position="0 0 0.01">
          <a-text font="/assets/fonts/Asap-Regular-msdf.json" negate="false" position="0.01 0.04 0.01" value="360°" color="white" align="center" width="3.8"></a-text>
        </a-gltf-model>
      </AutoImage>
    </a-plane>

  </a-entity>
</template>

<script>
import Frame from "./Frame"
import AutoImage from "./AutoImage"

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

    // 360 Grad Bilder
    skyboxes: Array,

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
    // Verwendete Komponenten
    Frame,
    AutoImage
  },
  methods: {
    selectPreview: function(index) {
      // Waehle das Hauptbild aus
      if (this.isSkyboxImage(index)) {
        const media = this.getMedia();
        this.bus.$emit('setSkyboxImage', media[index]);
      }else {
        this.selectedImage = index;
      }
    },
    galleryControl: function(direction) {
      // Pfeilkontrolle, groesser null nach rechts, kleiner null nach links
      if (parseInt(direction) > 0) {
        this.selectedImage++;
      }else {
        this.selectedImage--;
      }

      // Ueberpruefe Grenzen
      const media = this.getMedia();
      var limit = (media.length-1);

      // Setze neu, wenn Grenze überschritten wird
      if (this.selectedImage > limit) {
        this.selectedImage = 0;
      }else if (this.selectedImage < 0) {
        this.selectedImage = limit;
      }
    },
    getImage: function(index) {
      // Bekomme das Projektbild
      const media = this.getMedia();
      return media[index];
    },
    getImageCount: function() {
      // Bekomme die Anzahl der Projektbild
      return this.images.length;
    },
    getMedia: function(index) {
      // Bekomme alle Medien
      return this.images.concat(this.skyboxes);
    },
    calcPreviewPosition: function(index) {
      // Berechne die y Position der Vorschaubilder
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
    isSkyboxImage: function(index) {
      // Ueberpruefe, ob Bild eine Skybox ist 
      return index >= this.getImageCount();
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