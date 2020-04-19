<template>
  <div style="margin-top: -50px;">
    <!-- Loadingscreen -->
    <div id="splash" v-if="loadingscene">
      <div class="loading"></div>
    </div>
    <div style="position: absolute; height: 100%; width: 100%;">
    <!-- Mainscene -->
    <a-scene v-if="isRendering" loading-screen="enabled: false" background="color: #FAFAFA" cursor="rayOrigin: mouse" raycaster="objects: .clickable" embedded loaded-scene deallocate>

      <!-- All preloaded assetes -->
      <a-assets>
        <!-- Frames -->
        <a-asset-item id="frame_first" src="/assets/models/frames/frame_first.gltf"></a-asset-item>
        <a-asset-item id="frame_second" src="/assets/models/frames/frame_second.gltf"></a-asset-item>
        <a-asset-item id="frame_third" src="/assets/models/frames/frame_third.gltf"></a-asset-item>
        <a-asset-item id="frame_standard" src="/assets/models/frames/frame_standard.gltf"></a-asset-item>
        <a-asset-item id="frame_content" src="/assets/models/frames/frame_content.gltf"></a-asset-item>

        <!-- Models -->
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

        <!-- Images -->
        <img id="default_skybox" src="/assets/emiRoom/skybox.jpg">
      </a-assets>

      <!-- Rooms -->
      <a-entity id="rooms">
        <!-- Floor -->
        <a-gltf-model src="#ground" scale="1.5 1.5 1.5" position="0.0 -0.25 0.0" v-if="showRooms(true)"></a-gltf-model>

        <!-- Overview-Room -->
        <Overview :projects="filteredProjects" :years="years" :selectedYear="selectedYear" :bus="bus" v-if="showRooms(overview)"/>

        <!-- Detail-Room -->
        <Detail :project="selectedProject" :bus="bus" v-if="showRooms(detail)"/>

        <!-- 360-degree-image-Room -->
        <Skybox :bus="bus" v-if="skyboxView"/>
      </a-entity>

      <!-- Zero-Point -->
      <a-entity id="zero" position="0.0 1.6 0.0" />

      <!-- Lights -->
      <a-entity light="type: point; intensity: 0.6;" position="0.0 3.0 0.0"></a-entity>
      <a-entity light="type: ambient; color: #BBB"></a-entity>

      <!-- Skybox -->
      <a-sky :src="skyboxImage" radius="10"></a-sky>

      <!-- Camera with cursor -->
      <a-camera id="camera" look-controls fov="60" position="0 1.6 0" reverse-mouse-drag="true">
        <a-cursor v-if="showCursor()" fuse="true" fuse-timeout="1000" raycaster="objects: .clickable" geometry="primitive: ring; radiusInner:0.015; radiusOuter:0.025" material="color: #fafafa; shader: flat; opacity: 0.5" scale="1 1 1" cursor-focus>
        </a-cursor>
      </a-camera>
    </a-scene>
  </div>
  </div>
</template>

<script>
/**
 * This component represent the VR-component
 * 
 * @author Jan von der Brelje
 * Last edit date: 16.04.2020
 * Last edit by: Jan von der Brelje
 */

// Required parts
require('aframe');
require('aframe-layout-component');
require('aframe-look-at-component');
require('aframe-particle-system-component');

// Imported components
import Vue from 'vue';
import Overview from "./rooms/Overview"
import Detail from "./rooms/Detail"
import Skybox from "./rooms/Skybox"
import { mapGetters } from 'vuex'

export default {
  data: function () {
    return {
      /**
       * Is loading scene
       */
      loadingscene: true,

      /**
       * Is overview room
       */
      overview: true,

      // Detail Raum
      /**
       * Is detail room
       */
      detail: false,

      /**
       * Is skybox room
       */
      skyboxView: false,

      /**
       * Current selected project
       */
      selectedProject: {},

      /**
       * All years
       */
      years: [],

      /**
       * Current selected year
       */
      selectedYear: Number,

      /**
       * Current skybox image
       */
      skyboxImage: "#default_skybox",

      /**
       * Next rotation direction (-1 = lower, 0 = neutral, 1 = higher, 99 = pause)
       */
      rotationDirection: 0,

      /**
       * Is rendering, scene is showing
       */
      isRendering: true,

      /**
       * Bus for communication
       */
      bus: new Vue()
    }
  },
  components: {
    // Local used components
    Overview,
    Detail,
    Skybox
  },
  created: function () {
    // Save reference 
    const _this = this; 

    // Get the year of all projects
    for (let index = 0; index < _this.projects.length; index++) {
      const projectYear = _this.projects[index].year;
      // If the array has not the year push it
      if (!_this.years.includes(projectYear)) _this.years.push(projectYear);
    }

    // Set year to the first of the array
    if (_this.years.length > 0) _this.selectedYear = _this.years[0];

    // Event to rotate a room to the users view
    _this.bus.$on('setRotation', (id) => _this.setRotation(id));

    // If scene is loaded remove the loading scene after a small delay
    AFRAME.registerComponent('loaded-scene', {
      init: function () {
        setTimeout(() => {_this.loadingscene = false;}, 500);
      }
    });
    
    // Component for Clean-Up at the end
    AFRAME.registerComponent('deallocate', {
      remove: function () {
        // Clear
        THREE.Cache.clear();
        this.el.renderer.forceContextLoss();

        // Remove all component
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

    // Rotation-Animation
    AFRAME.registerComponent('rotation-animation', {
      schema: {
        // Speed
        speed: {type: 'number', default: 0.0},
        // Maximum speed
        maxSpeed: {type: 'number', default: 1.0},
        // Steps for change the speed
        speedSteps: {type: 'number', default: 0.2}
      },
      tick: function (time, timeDelta) {
        // Save reference 
        var el = this.el;
        var data = this.data;

        // Save the rotation
        var rotationTmp = this.rotationTmp = this.rotationTmp || {x: 0, y: 0, z: 0};

        // Change the rotation speed at a flag
        if (_this.rotationDirection == 1) {
          if (data.speed < 0.0) {
            // Increase speed
            data.speed -= data.speedSteps;
          }else {
            // Change direction
            data.speed = -data.speedSteps;
          }

          // Set neutal after change
          _this.rotationDirection = 0;
        }else if (_this.rotationDirection == -1) {
          if (data.speed > 0.0) {
            // Increase speed
            data.speed += data.speedSteps;
          }else {
            // Change direction
            data.speed = data.speedSteps;
          }

          // Set neutal after change
          _this.rotationDirection = 0;
        }else if (_this.rotationDirection == 99) {
          // Set pause
          data.speed = 0.0;

          // Set neutal after change
          _this.rotationDirection = 0;
        }

        // Set max speed if limit is reached
        if (data.speed > data.maxSpeed) {
          data.speed = data.maxSpeed;
        }else if (data.speed < -(data.maxSpeed)) {
          data.speed = -(data.maxSpeed);
        }
        
        // Rotate the object
        var rotation = el.getAttribute('rotation');
        rotationTmp.y = rotation.y + data.speed*timeDelta;
        el.setAttribute('rotation', rotationTmp);
      }
    });

    // Focus-Animation
    AFRAME.registerComponent('cursor-focus', {
      init: function () {
        // Save reference 
        var el = this.el;
        
        // Scale cursor and change color at gazing
        this.el.addEventListener('fusing', function () {
          el.setAttribute('material', 'color: #ED8936;');
          el.setAttribute('animation', {property: 'scale', from: '1 1 1', to: '0.5 0.5 0.5', dur: '900'});
        });

        // Scale cursor and change color at gazing
        this.el.addEventListener('mouseleave', function () {
          el.setAttribute('material', 'color: #fafafa;');
           el.setAttribute('animation', {property: 'scale', to: '1 1 1', dur: '200'});
        });
      }
    });

    // Button-Animation enter
    AFRAME.registerComponent('scale-on-mouseenter', {
      schema: {
        // Target vector
        to: {default: '1.2 1.2 1.2', type: 'vec3'}
      },
      init: function () {
        // Save reference 
        var data = this.data;
        var el = this.el;

        // Scale the object at focus
        this.el.addEventListener('mouseenter', function () {
          el.setAttribute('animation', {property: 'scale', to: data.to, dur: '200'});
        });
      }
    });

    // Button-Animation leave
    AFRAME.registerComponent('scale-on-mouseleave', {
      schema: {
        // Target vector
        to: {default: '1.0 1.0 1.0', type: 'vec3'}
      },
      init: function () {
        // Save reference 
        var data = this.data;
        var el = this.el;

        // Scale the object at de-focus
        this.el.addEventListener('mouseleave', function () {
          el.setAttribute('animation', {property: 'scale', to: data.to, dur: '200'});
        });
      }
    });

    // Rotate the room with an animation
    AFRAME.registerComponent('rotate-camera', {
      schema: {
        // Target angle
        toY: {type: 'number', default: 0.0}
      },
      init: function () {
        // Save reference 
        var el = this.el;
        var data = this.data;

        if (document.getElementById('camera') != null && document.getElementById('rooms') != null) {
          el.addEventListener('click', function (evt) {
            // Cameravalues, get reference
            var camera = document.getElementById('camera');
            var cameraRotation = camera.getAttribute('rotation');

            // Room, get reference
            var rooms = document.getElementById('rooms');
            var roomsRotation = rooms.getAttribute('rotation');

            // Rotate to camera
            roomsRotation.y = (cameraRotation.y-data.toY);

            // Start animation
            rooms.setAttribute('animation', {property: 'rotation', to: roomsRotation, dur: '400'});

            // Remove animation, if finished
            rooms.addEventListener('animationcomplete', function () { rooms.removeAttribute("animation"); }, {once : true});
          }); 
        }
      }
    });

    // Object follows angle of the camera
    AFRAME.registerComponent('follow-camera', {
      schema: {
        // Offset to room rotation
        cameraOffset: {type: 'number', default: 0.0},
        // Last camera y rotation 
        lastCameraY: {type: 'number', default: 0.0},
        // Current Y rotation to object
        currentAngle: {type: 'number', default: 0.0},
        // Radius to object
        objectRadius: {type: 'number', default: 0.0},
        // Area with no rotation 
        angleOffset: {type: 'number', default: 0.0}
      },
      init: function () {
        if (document.getElementById('camera') != null) {
          // Get reference
          this.data.cameraOffset = (document.getElementById('camera').getAttribute('rotation').y);
          this.data.currentAngle = 0.0;
          // If the room is not rotated set the current angle to camera angle
          if (!(_this.rotateRoom())) {this.data.currentAngle = this.data.cameraOffset;} 
        }
      },
      tick: function (time, timeDelta) {
        if (document.getElementById('camera') != null) {
          // Save reference 
          var el = this.el;
          var data = this.data;

          // Get the angle of the camera
          var cameraRotationY = (document.getElementById('camera').getAttribute('rotation').y);
          if (_this.rotateRoom()) {
            cameraRotationY -= data.cameraOffset;
          } 

          // Change area with no rotation
          if ((cameraRotationY < data.currentAngle+data.angleOffset) && (cameraRotationY > data.currentAngle-data.angleOffset)) {
            // If in area rotate to last angle
            cameraRotationY = data.lastCameraY;
          }else {
            data.lastCameraY = cameraRotationY;
          }

          // Power of interpolation
          const factor = 0.0333;

          // Linear interpolation
          const newAngle = data.currentAngle+(cameraRotationY-data.currentAngle)*factor;
          data.currentAngle = newAngle;
          
          // Angle to radian
          const newAngleRad = newAngle*(Math.PI/180);

          // Calc new angle and set
          var oldPosition = el.getAttribute('position');
          var newPosition = _this.calcCirclePosition(data.objectRadius, newAngleRad, oldPosition.y);
          el.setAttribute('position', newPosition);
        }
      }
    });

    // Rotation-button action
    AFRAME.registerComponent('cursor-listener-rotation', {
      schema: {
        // Flag for direction
        direction: {type: 'number', default: 0.0}
      },
      init: function () {
        // Save reference 
        var el = this.el;
        var data = this.data;
        
        // Action at event
        el.addEventListener('click', function (evt) {
          // Set rotation to flag
          _this.rotationDirection = data.direction;
        });
      }
    });

    // Exit-button action
    AFRAME.registerComponent('cursor-listener-exit', {
      init: function () {
        // Save reference 
        var el = this.el;

        // Action at event
        el.addEventListener('click', function (evt) {
          // Exit the EmiRoom
          _this.setExit();
          setTimeout(() => {_this.$router.push('vr')}, 500);
        });
      }
    });

    // Year-button action
    AFRAME.registerComponent('cursor-listener-year', {
      init: function () {
        // Save reference 
        var el = this.el;

        // Action at event
        el.addEventListener('click', function (evt) {
          // Set the selected year to the object id
          _this.selectedYear = parseInt(el.id);
        });
      }
    });

    // Project-button action
    AFRAME.registerComponent('cursor-listener-project', {
      init: function () {
        // Save reference 
        var el = this.el;

        // Action at event
        el.addEventListener('click', function (evt) {
          // Change rooms
          _this.overview = false;
          _this.detail = true;

          // Set the selected project to the object id
          _this.selectedProject = _this.$t(`projects[${parseInt(el.id)}]`);
        });
      }
    });

    // Back-button action from detail room
    AFRAME.registerComponent('cursor-listener-back', {
      init: function () {
        // Save reference 
        var el = this.el;

        // Action at event
        el.addEventListener('click', function (evt) {
          // Change rooms
          _this.overview = true;
          _this.detail = false;
        });
      }
    });

    //
    // PictureGallery Actions in Detail-room
    //

    // Event to set the sykbox
    _this.bus.$on('setSkyboxImage', (image) => _this.setSkyboxImage(image));

    // Preview-image action
    AFRAME.registerComponent('cursor-listener-preview', {
      init: function () {
        // Save reference 
        var el = this.el;

        // Action at event
        el.addEventListener('click', function (evt) {
          // Set preview image
          _this.bus.$emit('selectPreview', el.id);
        });
      }
    });

    // Gallery-arrow action
    AFRAME.registerComponent('cursor-listener-gallery-buttons', {
      init: function () {
        // Save reference 
        var el = this.el;

        // Action at event
        el.addEventListener('click', function (evt) {
          // Below zero next left image, else right image 
          if (el.id === 'gallery-right-control') {
            _this.bus.$emit('gallery-control', 1);
          }else {
            _this.bus.$emit('gallery-control', -1);
          }
        });
      }
    });


    //
    // Function for likes
    //
    // Gallery-arrow action
    AFRAME.registerComponent('cursor-listener-likes', {
      init: function () {
        // Save reference 
        var el = this.el;

        // Action at event
        el.addEventListener('click', function (evt) {
          // Increment like
          _this.bus.$emit('updateLikes', 1);
        });
      }
    });

    //
    // Function for Skybox
    //

    // Back-button action from skybox room
    AFRAME.registerComponent('cursor-listener-skybox', {
      init: function () {
        // Save reference 
        var el = this.el;

        // Action at event
        el.addEventListener('click', function (evt) {
          // Change rooms
          _this.skyboxView = false;
          _this.skyboxImage = "#default_skybox";
        });
      }
    });

    // Pulsar animation
    AFRAME.registerComponent('pulsation-animation', {
      schema: {
        // Target vector
        to: {default: '1.0 1.0 1.0', type: 'vec3'}
      },
      init: function () {
        // Save reference 
        var el = this.el;
        // Scale-animation with yoyo effect
        el.setAttribute('animation', {property: 'scale', dir: 'alternate', loop: 'true', to: this.data.to, dur: '500'});
      }
    });
  },
  methods: {
    /**
     * Calc the position of objects with an angle and radius
     *
     * @param {number} radius - Radius of the circle
     * @param {number} angle - Angle of the circle
     * @param {number} yPos - Y position of the object
     * @return {string} The position of the object
     */
    calcCirclePosition: function(radius, angle, yPos) {
      // Basis that the object is in the users view
      const basis = (Math.PI);

      // Calc x and z position
      const xPos = radius*Math.sin(angle+basis);
      const zPos = radius*Math.cos(angle+basis);
      
      // Return the position as string
      return String(xPos) + ' ' + String(yPos) + ' ' + String(zPos);
    },
    /**
     * Set a object (room) to the users view
     *
     * @param {string} id - The id of the object
     */
    setRotation: function(id) {
      // Check if nil
      if (document.getElementById('camera') != null) {
        if (document.getElementById("rooms") != null) {
          if(!(this.rotateRoom())) return;
          document.getElementById("rooms").setAttribute('rotation', '0 ' + String(document.getElementById('camera').getAttribute('rotation').y) + ' 0');
        }
      }
    },
    /**
     * Set the skybox room (360 degree image)
     *
     * @param {string} image - The path of the image
     */
    setSkyboxImage: function(image) {
      this.skyboxImage = image;
      this.skyboxView = true;
    },
    /**
     * Show room only if no skybox (360 degree image)
     *
     * @param {string} room - The name of the room
     * @return {boolean} Is skybox
     */
    showRooms: function(room) {
      return room && !this.skyboxView;
    },
    /**
     * Return if the user interacts with smartphone
     *
     * @return {boolean} The user uses a smartphone
     */
    isSmartphone: function() {
      return AFRAME.utils.device.isMobile();
    },
    /**
     * Return if the user interacts with vr headset
     *
     * @return {boolean} The user uses a vr headset
     */
    isVR: function() {
      return AFRAME.utils.device.checkHeadsetConnected();
    },
    /**
     * Check if the room can rotate
     *
     * @return {boolean} Can the room rotate
     */
    rotateRoom: function () {
      return true; //!(this.showCursor());
    },
    /**
     * Set cursor for smartphone and VR
     *
     * @return {boolean} Need cursor
     */
    showCursor: function() {
      return this.isSmartphone() || this.isVR();
    },
    /**
     * Prepare exit
     */
    setExit: function() { 
      this.isRendering = false;
      this.loadingscene = true;
    }
  },
  computed: {
    ...mapGetters(["projects", "pages"]),
    // Filter by year
    filteredProjects: function() {
      // Save reference 
      const _this = this; 

      // Get the years filtered by the selected year
      return this.projects.filter(function(i) {
        return i.year == _this.selectedYear;
      });
    }
  }
}

</script>

<style>

/* Source: https://stackoverflow.com/questions/48032829/set-a-loading-animation-with-a-frame, Noam Almosnino, 2017 */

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