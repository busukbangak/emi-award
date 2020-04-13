<template>
  <div style="margin-top: -50px;">
    <!-- Lade Bildschirm -->
    <div id="splash" v-if="loadingscene">
      <div class="loading"></div>
    </div>
    <div style="position: absolute; height: 100%; width: 100%;">
    <!-- Uebersicht Szene -->
    <a-scene v-if="isRendering" loading-screen="enabled: false" background="color: #FAFAFA" cursor="rayOrigin: mouse" raycaster="objects: .clickable" embedded loaded-scene deallocate>

      <!-- Modelle -->
      <a-assets>
        <!-- Rahmen -->
        <a-asset-item id="frame_first" src="/assets/models/frames/frame_first.gltf"></a-asset-item>
        <a-asset-item id="frame_second" src="/assets/models/frames/frame_second.gltf"></a-asset-item>
        <a-asset-item id="frame_third" src="/assets/models/frames/frame_third.gltf"></a-asset-item>
        <a-asset-item id="frame_standard" src="/assets/models/frames/frame_standard.gltf"></a-asset-item>
        <a-asset-item id="frame_content" src="/assets/models/frames/frame_content.gltf"></a-asset-item>

        <!-- Modelle -->
        <a-asset-item id="emi_pokal_0" src="/assets/models/emi_pokal_0.gltf"></a-asset-item>
        <a-asset-item id="emi_pokal_1" src="/assets/models/emi_pokal_1.gltf"></a-asset-item>
        <a-asset-item id="emi_pokal_2" src="/assets/models/emi_pokal_2.gltf"></a-asset-item>
        <a-asset-item id="emi_pokal_3" src="/assets/models/emi_pokal_3.gltf"></a-asset-item>
        <a-asset-item id="tags" src="/assets/models/tags.gltf"></a-asset-item>
        <a-asset-item id="member" src="/assets/models/member.gltf"></a-asset-item>
        <a-asset-item id="arrow" src="/assets/models/arrow.gltf"></a-asset-item>
        <a-asset-item id="ground" src="/assets/models/ground.gltf"></a-asset-item>
        <a-asset-item id="title_banner" src="/assets/models/title_banner.gltf"></a-asset-item>
        <a-asset-item id="heart" src="/assets/models/heart.gltf"></a-asset-item>

        <!-- Buttons -->
        <a-asset-item id="button_project" src="/assets/models/buttons/button_project.gltf"></a-asset-item>
        <a-asset-item id="button_year" src="/assets/models/buttons/button_year.gltf"></a-asset-item>
        <a-asset-item id="button_360" src="/assets/models/buttons/button_360.gltf"></a-asset-item>
        <a-asset-item id="button_rotation" src="/assets/models/buttons/button_rotation.gltf"></a-asset-item>
        <a-asset-item id="button_rotation_pause" src="/assets/models/buttons/button_rotation_pause.gltf"></a-asset-item>

        <!-- Bilder -->
        <img id="default_skybox" src="/assets/emiRoom/skybox.jpg">

        <!-- Skybox Preload
        <img v-for="skybox in getSkyboxes()" :key="skybox._id" :id="skybox" :src="skybox"> -->
      </a-assets>

      <a-entity id="rooms">
        <!-- Boden -->
        <a-gltf-model src="#ground" scale="1.5 1.5 1.5" position="0.0 -0.25 0.0" v-if="showRooms(true)"></a-gltf-model>

        <!-- Uebersicht -->
        <Uebersicht :projects="filteredProjects" :years="years" :selectedYear="selectedYear" :bus="bus" v-if="showRooms(uebersicht)"/>

        <!-- Detail -->
        <Detail :project="selectedProject" :bus="bus" v-if="showRooms(detail)"/>

        <!-- 360 Grad Bilde -->
        <Skybox :bus="bus" v-if="skyboxView"/>
      </a-entity>

      <!-- Nullpunkt -->
      <a-entity id="zero" position="0.0 1.6 0.0" />

      <!-- Licht -->
      <a-entity light="type: point; intensity: 0.6;" position="0.0 3.0 0.0"></a-entity>
      <a-entity light="type: ambient; color: #BBB"></a-entity>

      <!-- Skybox -->
      <a-sky :src="skyboxImage" radius="10"></a-sky>

      <!-- Kamera -->
      <a-camera id="camera" look-controls fov="60" position="0 1.6 0" reverse-mouse-drag="true">
        <a-cursor v-if="showCursor()" fuse="true" fuse-timeout="1000" raycaster="objects: .clickable" geometry="primitive: ring; radiusInner:0.015; radiusOuter:0.025" material="color: #fafafa; shader: flat; opacity: 0.5" scale="1 1 1" cursor-focus>
        </a-cursor>
      </a-camera>
    </a-scene>
  </div>
  </div>
</template>

<script>
require('aframe');
require('aframe-layout-component');
require('aframe-look-at-component');
require('aframe-particle-system-component');

import Vue from 'vue';
import Uebersicht from "./rooms/Uebersicht"
import Detail from "./rooms/Detail"
import Skybox from "./rooms/Skybox"
import { mapGetters } from 'vuex'

export default {
  data: function () {
    return {
      // Uebersicht Raum
      loadingscene: true,

      // Uebersicht Raum
      uebersicht: true,

      // Detail Raum
      detail: false,

      // Skybox Modus
      skyboxView: false,

      // Ausgewaeltes Projekt
      selectedProject: {},

      // Verschiedene Projektjahre 
      years: [],

      // Ausgewaeltes Projektjahr
      selectedYear: Number,

      // Skybox
      skyboxImage: "#default_skybox",

      // Rotationsgeschwindigkeit (-1 = setze niedriger, 0 = neutral, 1 = setze hoeher, 99 = pause)
      rotationDirection: 0,

      // Szene wird dargestellt
      isRendering: true,

      // Bus fuer Kommunikation
      bus: new Vue()
    }
  },
  components: {
    // Verwendete Komponenten
    Uebersicht,
    Detail,
    Skybox
  },
  created: function () {
    // Referenz speichern
    const _this = this; 

    // Sortiere alle Projektjahre
    for (let index = 0; index < _this.projects.length; index++) {
      const projectYear = _this.projects[index].year;
      if (!_this.years.includes(projectYear)) _this.years.push(projectYear);
    }

    // Jahr setzen
    if (_this.years.length > 0) _this.selectedYear = _this.years[0];

    // Die folgenden Zeilen enthalten nicht vollendeten Code, um Assets vorzuladen

    /*window.THREE.Cache.add("assetId", "")

    var textureManager = new THREE.LoadingManager();
    textureManager.onProgress = function ( item, loaded, total ) {
        // this gets called after any item has been loaded
    };

    textureManager.onLoad = function () {
        // all textures are loaded
        // ...
    };

    var textureLoader = new THREE.ImageLoader( textureManager );

    for (var p in _this.projects) {
      const skyboxes = _this.projects[p].media["skyboxes"];
      for (let i = 0; i < skyboxes.length; i++) {
        const skyboxPath = skyboxes[i];
        textureLoader.load(skyboxPath, function ( image ) {
          console.log("Finish");
        });
      }
    }*/

    // Event zum Rotieren des Raumes
    _this.bus.$on('setRotation', (id) => _this.setRotation(id));

    // Falls Szene geladen entferne Loading-Fenster
    AFRAME.registerComponent('loaded-scene', {
      init: function () {
        setTimeout(() => {_this.loadingscene = false;}, 500);
      }
    });
    
    // Komponente fuer Clean-Up zum Ende der Anwendung
    AFRAME.registerComponent('deallocate', {
      remove: function () {
        // Raeume auf
        THREE.Cache.clear();
        this.el.renderer.forceContextLoss();

        // Entferne alle Komponenten
        delete AFRAME.components['loaded-scene'];
        delete AFRAME.components['rotation-animation'];
        delete AFRAME.components['cursor-focus'];
        delete AFRAME.components['scale-on-mouseenter'];
        delete AFRAME.components['scale-on-mouseleave'];
        delete AFRAME.components['cursor-listener-year'];
        delete AFRAME.components['cursor-listener-rotation'];
        delete AFRAME.components['cursor-listener-exit'];
        delete AFRAME.components['follow-camera'];
        delete AFRAME.components['rotate-camera'];
        delete AFRAME.components['cursor-listener-project'];
        delete AFRAME.components['cursor-listener-back'];
        delete AFRAME.components['cursor-listener-preview'];
        delete AFRAME.components['cursor-listener-gallery-buttons'];
        delete AFRAME.components['cursor-listener-skybox'];
        delete AFRAME.components['pulsation-animation'];
        delete AFRAME.components['cursor-listener-likes'];
        delete AFRAME.components['deallocate'];
      },
    });

    // Rotieranimation
    AFRAME.registerComponent('rotation-animation', {
      schema: {
        // Geschwindigkeit
        speed: {type: 'number', default: 0.0},
        // Maximale Geschwindigkeit
        maxSpeed: {type: 'number', default: 1.0},
        // Stufen zum Veraendern der Geschwindigkeit
        speedSteps: {type: 'number', default: 0.2}
      },
      tick: function (time, timeDelta) {
        // Referenzen speichern
        var el = this.el;
        var data = this.data;

        var rotationTmp = this.rotationTmp = this.rotationTmp || {x: 0, y: 0, z: 0};

        // Veraendere die Rotationsgeschwindigkeit bei einer Flag
        if (_this.rotationDirection == 1) {
          if (data.speed < 0.0) {
            data.speed -= data.speedSteps;
          }else {
            data.speed = -data.speedSteps;
          }

          // Setzte neutral
          _this.rotationDirection = 0;
        }else if (_this.rotationDirection == -1) {
          if (data.speed > 0.0) {
            data.speed += data.speedSteps;
          }else {
            data.speed = data.speedSteps;
          }

          // Setzte neutral
          _this.rotationDirection = 0;
        }else if (_this.rotationDirection == 99) {
          data.speed = 0.0;

          // Setzte neutral
          _this.rotationDirection = 0;
        }

        // Setzte Geschwindigkeit auf maximale gesetzte Geschwindigkeit, falls diese ueberschritten wird
        if (data.speed > data.maxSpeed) {
          data.speed = data.maxSpeed;
        }else if (data.speed < -(data.maxSpeed)) {
          data.speed = -(data.maxSpeed);
        }
        
        // Rotiere Objekt
        var rotation = el.getAttribute('rotation');
        rotationTmp.y = rotation.y + data.speed*timeDelta;
        el.setAttribute('rotation', rotationTmp);
      }
    });

    // Fokus Farbwechsel
    AFRAME.registerComponent('cursor-focus', {
      init: function () {
        // Referenzen speichern
        var el = this.el;
        
        // Skaliere Cursor und Veraendere Farbe beim Fokusieren
        this.el.addEventListener('fusing', function () {
          el.setAttribute('material', 'color: #ED8936;');
          el.setAttribute('animation', {property: 'scale', from: '1 1 1', to: '0.5 0.5 0.5', dur: '900'});
        });

        // Skaliere Cursor und Veraendere Farbe beim De-Fokusieren
        this.el.addEventListener('mouseleave', function () {
          el.setAttribute('material', 'color: #fafafa;');
           el.setAttribute('animation', {property: 'scale', to: '1 1 1', dur: '200'});
        });
      }
    });

    // Button Fokus Animation
    AFRAME.registerComponent('scale-on-mouseenter', {
      schema: {
        // Zielvektor
        to: {default: '1.2 1.2 1.2', type: 'vec3'}
      },
      init: function () {
        // Referenzen speichern
        var data = this.data;
        var el = this.el;

        // Skaliere Objekt beim Fokusieren
        this.el.addEventListener('mouseenter', function () {
          el.setAttribute('animation', {property: 'scale', to: data.to, dur: '200'});
        });
      }
    });

    // Button De-Fokus Animation
    AFRAME.registerComponent('scale-on-mouseleave', {
      schema: {
        // Zielvektor
        to: {default: '1.0 1.0 1.0', type: 'vec3'}
      },
      init: function () {
        // Referenzen speichern
        var data = this.data;
        var el = this.el;

        // Skaliere Objekt beim De-Fokusieren
        this.el.addEventListener('mouseleave', function () {
          el.setAttribute('animation', {property: 'scale', to: data.to, dur: '200'});
        });
      }
    });

    // Die folgenden Zeilen enthalten nicht vollendeten Code, um Materialien der Objekte zu vereandern

    /*AFRAME.registerComponent('emi-trophy', {
      init: function(){
          var el = this.el; 
          var self = this;     
          el.addEventListener("model-loaded", e =>{
            let trophy3D = el.getObject3D('mesh');
            if (!trophy3D){return;}    
            console.log('tree3D', trophy3D);
            trophy3D.traverse(function(node){
              if (node.isMesh){   
                console.log(node);
                if(node.name == "Trunk_A"){
                  self.treeMat = node.material;
                }
                node.material.map = null;

                var color = new THREE.Color( 0xff0000 );
                self.treeMat.color = color;  
              }
            });
          });
        }
    });*/

    // Rotiere den Raum zu einem Winkel in einer Animation
    AFRAME.registerComponent('rotate-camera', {
      schema: {
        // Zielwinkel
        toY: {type: 'number', default: 0.0}
      },
      init: function () {
        // Referenzen speichern
        var el = this.el;
        var data = this.data;

        if (document.getElementById('camera') != null && document.getElementById('rooms') != null) {
          el.addEventListener('click', function (evt) {
            // Kamera
            var camera = document.getElementById('camera');
            var cameraRotation = camera.getAttribute('rotation');

            // Raum
            var rooms = document.getElementById('rooms');
            var roomsRotation = rooms.getAttribute('rotation');

            // Rotiere zur Kamera
            roomsRotation.y = (cameraRotation.y-data.toY);

            // Starte Animation
            rooms.setAttribute('animation', {property: 'rotation', to: roomsRotation, dur: '400'});

            // Entferne Animation, wenn fertig
            rooms.addEventListener('animationcomplete', function () { rooms.removeAttribute("animation"); }, {once : true});
          }); 
        }
      }
    });

    // Element folgt dem Winkel der Kamera
    AFRAME.registerComponent('follow-camera', {
      schema: {
        // Unterschied zur Raum-Rotation
        cameraOffset: {type: 'number', default: 0.0},
        // Letzte Kamera Y Rotation 
        lastCameraY: {type: 'number', default: 0.0},
        // Derzeitige Y Rotation zum Objekt
        currentAngle: {type: 'number', default: 0.0},
        // Radius zum Objekt
        objectRadius: {type: 'number', default: 0.0},
        // Bereich wo nicht rotiert wird
        angleOffset: {type: 'number', default: 0.0}
      },
      init: function () {
        if (document.getElementById('camera') != null) {
          this.data.cameraOffset = (document.getElementById('camera').getAttribute('rotation').y);
          this.data.currentAngle = 0.0;
          // Falls sich der Raum nicht dreht, setzte Winkel auf Kamera Winkel
          if (!(_this.rotateRoom())) {this.data.currentAngle = this.data.cameraOffset;} 
        }
      },
      tick: function (time, timeDelta) {
        if (document.getElementById('camera') != null) {
          // Referenzen speichern
          var el = this.el;
          var data = this.data;

          // Bekomme den Y-Winkel der Kamera
          var cameraRotationY = (document.getElementById('camera').getAttribute('rotation').y);
          if (_this.rotateRoom()) {
            cameraRotationY -= data.cameraOffset;
          } 

          // Ueberpruefe Bereich indem nicht rotiert werden soll
          if ((cameraRotationY < data.currentAngle+data.angleOffset) && (cameraRotationY > data.currentAngle-data.angleOffset)) {
            // Falls im Bereich rotiere zum letzten Punkt ausserhalb
            cameraRotationY = data.lastCameraY;
          }else {
            data.lastCameraY = cameraRotationY;
          }

          // Staerke der Interpolation
          const factor = 0.0333;

          // Lineare Interpolation
          const newAngle = data.currentAngle+(cameraRotationY-data.currentAngle)*factor;
          data.currentAngle = newAngle;
          
          // Forme neue Winkel zum Radianten um
          const newAngleRad = newAngle*(Math.PI/180);

          // Berechne neue Position und setze diese
          var oldPosition = el.getAttribute('position');
          var newPosition = _this.calcCirclePosition(data.objectRadius, newAngleRad, oldPosition.y);
          el.setAttribute('position', newPosition);
        }
      }
    });

    // Fokus Aktion fuer Rotationsgeschwindigkeit-Button
    AFRAME.registerComponent('cursor-listener-rotation', {
      schema: {
        // Flag zur Richtung
        direction: {type: 'number', default: 0.0}
      },
      init: function () {
        // Referenzen speichern
        var el = this.el;
        var data = this.data;
        
        // Aktionen beim Event
        el.addEventListener('click', function (evt) {
          _this.rotationDirection = data.direction;
        });
      }
    });

    // Fokus Aktion fuer Exit-Button
    AFRAME.registerComponent('cursor-listener-exit', {
      init: function () {
        // Referenzen speichern
        var el = this.el;

        // Aktionen beim Event
        el.addEventListener('click', function (evt) {
          // Beende die VR-Umgebung
          _this.setExit();
          setTimeout(() => {_this.$router.push('vr')}, 500);
        });
      }
    });

    // Fokus Aktion fuer Jahres-Button
    AFRAME.registerComponent('cursor-listener-year', {
      init: function () {
        // Referenzen speichern
        var el = this.el;

        // Aktionen beim Event
        el.addEventListener('click', function (evt) {
          // Setzte das ausgewaelte Jahr anhand der Id
          _this.selectedYear = parseInt(el.id);
        });
      }
    });

    // Fokus Aktion fuer Projekt-Button
    AFRAME.registerComponent('cursor-listener-project', {
      init: function () {
        // Referenzen speichern
        var el = this.el;

        // Aktionen beim Event
        el.addEventListener('click', function (evt) {
          // Veraender Raum-Variablen
          _this.uebersicht = false;
          _this.detail = true;

          // Setzte das ausgewaelte Projekt anhand der Id
          _this.selectedProject = _this.$t(`projects[${parseInt(el.id)}]`);
        });
      }
    });

    // Fokus Aktion fuer Zurueckbutton
    AFRAME.registerComponent('cursor-listener-back', {
      init: function () {
        // Referenzen speichern
        var el = this.el;

        // Aktionen beim Event
        el.addEventListener('click', function (evt) {
          _this.uebersicht = true;
          _this.detail = false;
        });
      }
    });

    //
    // Bildergalerie in Details
    //

    // Event zum setzen der Skybox
    _this.bus.$on('setSkyboxImage', (image) => _this.setSkyboxImage(image));

    // Aktion fuer Vorschaubilder
    AFRAME.registerComponent('cursor-listener-preview', {
      init: function () {
        // Referenzen speichern
        var el = this.el;

        // Beim Klick eines Vorschaubildes wird ein Event abgefeuert
        el.addEventListener('click', function (evt) {
          _this.bus.$emit('selectPreview', el.id);
        });
      }
    });

    // Aktion fuer rechten Galerie-Pfeil
    AFRAME.registerComponent('cursor-listener-gallery-buttons', {
      init: function () {
        // Referenzen speichern
        var el = this.el;

        // Beim Klick des rechten Pfeils wird ein Event mit einer positiven Nummer geschossen, bei links eine negative
        el.addEventListener('click', function (evt) {
          if (el.id === 'gallery-right-control') {
            _this.bus.$emit('gallery-control', 1);
          }else {
            _this.bus.$emit('gallery-control', -1);
          }
        });
      }
    });


    //
    // Funktionen fuer Likes
    //
    AFRAME.registerComponent('cursor-listener-likes', {
      init: function () {
        // Referenzen speichern
        var el = this.el;

        // Beim Klick eines Likes-Buttons wird ein Event abgefeuert
        el.addEventListener('click', function (evt) {
          // Like wird einen hochgesetzt
          _this.bus.$emit('updateLikes', 1);
        });
      }
    });

    //
    // Funktionen fuer Skybox
    //

    // Aktion fuer Exit-Skybox-Button
    AFRAME.registerComponent('cursor-listener-skybox', {
      init: function () {
        // Referenzen speichern
        var el = this.el;

        el.addEventListener('click', function (evt) {
          // Veraender Raum-Variable und setzte Default-Skybox
          _this.skyboxView = false;
          _this.skyboxImage = "#default_skybox";
        });
      }
    });

    // Pulsier-Animation
    AFRAME.registerComponent('pulsation-animation', {
      schema: {
        to: {default: '1.0 1.0 1.0', type: 'vec3'}
      },
      init: function () {
        // Referenzen speichern
        var el = this.el;
        // Setzte Animation mit dem Attribut dir auf alternate fuer einen YOYO-Effekt
        el.setAttribute('animation', {property: 'scale', dir: 'alternate', loop: 'true', to: this.data.to, dur: '500'});
      }
    });
  },
  methods: {
    calcCirclePosition: function(radius, angle, yPos) {
      // Funktion zur Berechnung der Position im Kreis mit Winkel und Radius

      // Basis, damit der erste Button im Sichtbereich des Benutzers ist
      const basis = (Math.PI);

      // Berechne die x und z Position
      const xPos = radius*Math.sin(angle+basis);
      const zPos = radius*Math.cos(angle+basis);
      
      // Gebe die Position als String zurueck
      return String(xPos) + ' ' + String(yPos) + ' ' + String(zPos);
    },
    setRotation: function(id) {
      // Richte den Raum der Kamera aus
      if (document.getElementById('camera') != null) {
        if (document.getElementById("rooms") != null) {
          if(!(this.rotateRoom())) return;
          document.getElementById("rooms").setAttribute('rotation', '0 ' + String(document.getElementById('camera').getAttribute('rotation').y) + ' 0');
        }
      }
    },
    setSkyboxImage: function(image) {
      // Skybox wird aktiviert
      this.skyboxImage = image;
      this.skyboxView = true;
    },
    showRooms: function(room) {
      // Zeige Raeume nur, wenn keine Skybox aktiviert ist
      return room && !this.skyboxView;
    }, 
    getSkyboxes: function() {
      // Unvollendete Funktion zum Vorladen der Assets
      var allSkyboxes = [];
      for (var p in this.projects) {
        const skyboxes = this.projects[p].media["skyboxes"];
        for (let i = 0; i < skyboxes.length; i++) {
          const skyboxPath = skyboxes[i];
          allSkyboxes.push(skyboxPath);
        }
      }
      return allSkyboxes;
    },
    isSmartphone: function() {
      // Ueberpruefe ob Benutzung auf den Smartphone
      return AFRAME.utils.device.isMobile();
    },
    isVR: function() {
      // Ueberpruefe ob Benutzung auf den VR-Headset
      return AFRAME.utils.device.checkHeadsetConnected();
    },
    rotateRoom: function () {
      // Rotiere auf jedem Endgerät
      return true; //!(this.showCursor());
    },
    showCursor: function() {
      // Zeige Cursor, wenn nicht auf Computer
      return this.isSmartphone() || this.isVR();
    },
    setExit: function() { 
      // Funktion zum Beenden der Anwendung
      this.isRendering = false;
      this.loadingscene = true;
    }
  },
  computed: {
    ...mapGetters(["projects", "pages"]),
    // Nach Jahr filtern
    filteredProjects: function() {
      // Referenz speichern
      const _this = this; 

      // Bekomme die Jahre von einem bestimmten Jahr
      return this.projects.filter(function(i) {
        return i.year == _this.selectedYear;
      });
    }
  }
}

</script>

<style>

/* Quelle https://stackoverflow.com/questions/48032829/set-a-loading-animation-with-a-frame, Noam Almosnino, 2017 */

#splash {
  position: absolute;
  background-color: rgba(0, 0, 0, 0.95);

  z-index: 99999;

  display: flex;
  align-items: center;
  justify-content: center;

  top: 0;
  bottom: 0;
  left: 0;
  right: 0;

  width: 100%;
  height: 100%;

  margin: auto;
}

@keyframes spin {
  0% {
    transform: rotate(0deg);
  }
  100% {
    transform: rotate(360deg);
  }
}

.loading {
  width: 24px;
  height: 24px;
  border-radius: 50%;
  border: 0.25rem solid rgba(255, 255, 255, 0.2);
  border-top-color: white;
  animation: spin 1s infinite linear;
}

</style>