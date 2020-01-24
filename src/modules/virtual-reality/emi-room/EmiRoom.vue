<template>
  <div>
    <!-- Uebersicht Szene -->
    <a-scene background="color: #FAFAFA" cursor="rayOrigin: mouse" raycaster="objects: .clickable">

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

        <!-- Buttons -->
        <a-asset-item id="button_project" src="/assets/models/buttons/button_project.gltf"></a-asset-item>
        <a-asset-item id="button_year" src="/assets/models/buttons/button_year.gltf"></a-asset-item>
      </a-assets>

      <!-- Boden -->
      <a-cylinder id="ground" color="#616161" height="0.1" radius="3" position="0 -1 0" segments-radial="6"></a-cylinder>

      <!-- Uebersicht -->
      <Uebersicht :projects="projects" v-if="uebersicht"/>

      <!-- Detail -->
      <Detail :project="selectedProject" v-if="detail"/>

      <!-- Nullpunkt -->
      <a-entity id="zero" position="0.0 0.0 0.0" />
      
      <!-- Kamera -->
      <a-camera fov="60" position="0 0 0" reverse-mouse-drag="true">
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

import Uebersicht from "./components/Uebersicht"
import Detail from "./components/Detail"
import { mapGetters } from 'vuex'

export default {
  data: function () {
    return {
      uebersicht: true,
      detail: false,
      selectedProject: {}
    }
  },
  components: {
    Uebersicht,
    Detail
  },
  created: function () {
    // Referenz speichern
    const _this = this; 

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
          _this.uebersicht = false;
          _this.detail = true;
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
          console.log(_this.selectedProject);
          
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
    }
  },
  computed: {
    ...mapGetters([
      'projects'
    ])
  }
}

</script>