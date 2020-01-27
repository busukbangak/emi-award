<template>
  <div style="position: absolute; height: 100%; width: 100%;">
    <!-- Uebersicht Szene -->
    <a-scene loading-screen="dotsColor: white; backgroundColor: black;" background="color: #FAFAFA" cursor="rayOrigin: mouse" raycaster="objects: .clickable">

      <!-- Modelle -->
      <a-assets>
        <!-- Rahmen -->
        <a-asset-item id="frame_first" src="/assets/models/frames/frame_first.gltf"></a-asset-item>
        <a-asset-item id="frame_second" src="/assets/models/frames/frame_second.gltf"></a-asset-item>
        <a-asset-item id="frame_third" src="/assets/models/frames/frame_third.gltf"></a-asset-item>
        <a-asset-item id="frame_standard" src="/assets/models/frames/frame_standard.gltf"></a-asset-item>
        <a-asset-item id="frame_content" src="/assets/models/frames/frame_content.gltf"></a-asset-item>

        <!-- Modelle -->
        <a-asset-item id="emi_pokal" src="/assets/models/emi_pokal.gltf"></a-asset-item>
        <a-asset-item id="tags" src="/assets/models/tags.gltf"></a-asset-item>
        <a-asset-item id="member" src="/assets/models/member.gltf"></a-asset-item>
        <a-asset-item id="arrow" src="/assets/models/arrow.gltf"></a-asset-item>

        <!-- Buttons -->
        <a-asset-item id="button_project" src="/assets/models/buttons/button_project.gltf"></a-asset-item>
        <a-asset-item id="button_year" src="/assets/models/buttons/button_year.gltf"></a-asset-item>
      </a-assets>

      <!-- Boden -->
      <a-cylinder id="ground" color="#616161" height="0.1" radius="4" position="0 0 0" segments-radial="12"></a-cylinder>

      <!-- Uebersicht -->
      <Uebersicht :projects="projects" :years="years" :selectedYear="selectedYear" :rotation="setRotation()" v-if="uebersicht"/>

      <!-- Detail -->
      <Detail :project="selectedProject" :bus="bus" :rotation="setRotation()" v-if="detail"/>

      <!-- Nullpunkt -->
      <a-entity id="zero" position="0.0 1.6 0.0" />
      
      <!-- Kamera -->
      <a-camera id="camera" look-controls fov="60" position="0 1.6 0" reverse-mouse-drag="true">
        <a-cursor fuse="true" fuse-timeout="1000" position="0 0 -0.1" raycaster="objects: .clickable" geometry="primitive: ring; radiusInner: 0.002; radiusOuter: 0.003" material="color: red; shader: flat; opacity: 0.5" scale="1 1 1" animation="startEvents: fusing; property: scale; from: 1 1 1; to: 0.5 0.5 0.5; dur: 900" animation__out="startEvents: mouseleave; property: scale; to: 1 1 1; dur: 200">
        </a-cursor>
      </a-camera>
    </a-scene>
  </div>
</template>

<script>
require('aframe');
require('aframe-layout-component');
require('aframe-look-at-component');

import Vue from 'vue';
import Uebersicht from "./rooms/Uebersicht"
import Detail from "./rooms/Detail"
import { mapGetters } from 'vuex'

export default {
  data: function () {
    return {
      // Uebersicht Raum
      uebersicht: true,

      // Detail Raum
      detail: false,

      // Ausgewaeltes Projekt
      selectedProject: {},

      // Verschiedene Projektjahre 
      years: [2020, 2019, 2018, 2017, 2016],

      // Ausgewaeltes Projektjahr
      selectedYear: Number,

      // Bus fuer Kommunikation
      bus: new Vue()
    }
  },
  components: {
    Uebersicht,
    Detail
  },
  created: function () {
    // Referenz speichern
    const _this = this; 

    // Jahr setzen
    _this.selectedYear = _this.years[0];

    // Button Fokus Animation
    AFRAME.registerComponent('scale-on-mouseenter', {
      schema: {
        to: {default: '1.2 1.2 1.2', type: 'vec3'}
      },
      init: function () {
        var data = this.data;
        var el = this.el;
        this.el.addEventListener('mouseenter', function () {
          el.setAttribute('animation', {property: 'scale', to: data.to, dur: '200'});
        });
      }
    });

    // Button De-Fokus Animation
    AFRAME.registerComponent('scale-on-mouseleave', {
      schema: {
        to: {default: '1.0 1.0 1.0', type: 'vec3'}
      },
      init: function () {
        var data = this.data;
        var el = this.el;
        this.el.addEventListener('mouseleave', function () {
          el.setAttribute('animation', {property: 'scale', to: data.to, dur: '200'});
        });
      }
    });

    // Fokus Aktion fuer Jahres-Button
    AFRAME.registerComponent('cursor-listener-year', {
      init: function () {
        var el = this.el;
        el.addEventListener('click', function (evt) {
          _this.selectedYear = parseInt(el.id);
        });
      }
    });

    // Fokus Aktion fuer Projekt-Button
    AFRAME.registerComponent('cursor-listener-project', {
      init: function () {
        var el = this.el;

        el.addEventListener('click', function (evt) {
          _this.uebersicht = false;
          _this.detail = true;
          _this.selectedProject = _this.getProject(el.id);
        });
      }
    });

    // Fokus Aktion fuer Zurueckbutton
    AFRAME.registerComponent('cursor-listener-back', {
      init: function () {
        var el = this.el;

        el.addEventListener('click', function (evt) {
          _this.uebersicht = true;
          _this.detail = false;
        });
      }
    });

    //
    // Bildergalerie in Detail
    //

    // Aktion fuer Vorschaubilder
    AFRAME.registerComponent('cursor-listener-preview', {
      init: function () {
        var el = this.el;

        el.addEventListener('click', function (evt) {
          _this.bus.$emit('selectPreview', el.id);
        });
      }
    });

    // Aktion fuer rechten Galerie-Pfeil
    AFRAME.registerComponent('cursor-listener-gallery-buttons', {
      init: function () {
        var el = this.el;

        el.addEventListener('click', function (evt) {
          if (el.id === 'gallery-right-control') {
            _this.bus.$emit('gallery-control', 1);
          }else {
            _this.bus.$emit('gallery-control', -1);
          }
        });
      }
    });
  },
  methods: {
    // Bekomme das Projekt
    getProject: function(title) {
      for (var p in this.projects) {
        const project = this.projects[p];
        if (project.title == title) {
          return project;
        }
      }

      return undefined;
    },
    setRotation: function() {
      // Richte den Raum der Kamera aus
      if (document.getElementById('camera') != null) {
        return '0 ' + String(document.getElementById('camera').getAttribute('rotation').y) + ' 0';
      }else {
        return '0 0 0';
      }
    }
  },
  computed: {
    ...mapGetters([
      'projects'
    ])
  }
}

</script>