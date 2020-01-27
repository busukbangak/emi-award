<template>
  <div class="flex flex-wrap overflow-hidden">
    <div class="w-full overflow-hidden" style="height: 650px; background-color:#343434;">
      <img src="../../assets/herobanner.png" style="object-fit: cover; width: 100%; height:100%;" />
    </div>
    <div class="flex flex-wrap overflow-hidden">
      <div class="w-full overflow-hidden">
        <app-text-section
          titleFirstLine="WAS IST DER"
          titleSecondLine="EMI-AWARD?"
          htmlText="Lorem ipsum dolor sit amet, consetetur sadipscing elitr, sed diam nonumy eirmod tempor invidunt ut labore et dolore magna aliquyam erat, sed diam <a href='https://www.uni-luebeck.de/aktuelles/nachricht/artikel/emi-award-2020.html' target='_blank' style='color: orange; font-weight:600; text-decoration: underline;'>Voluptua</a>. At vero eos et accusam et justo duo dolores et ea rebum. Stet clita kasd gubergren, no sea takimata sanctus est Lorem ipsum dolor sit amet. Lorem ipsum dolor sit amet, consetetur sadipscing elitr, sed diam nonumy eirmod tempor invidunt ut labore et dolore magna aliquyam erat, sed diam voluptua. At vero eos et accusam et justo duo dolores et ea rebum. Stet clita kasd gubergren, no sea takimata sanctus est Lorem ipsum dolor sit amet."
        ></app-text-section>
      </div>

      <div class="w-full overflow-hidden">
        <app-seperator></app-seperator>
      </div>

      <div class="w-full overflow-hidden">
        <app-procedure-section></app-procedure-section>
      </div>

      <div class="w-full overflow-hidden" style="background: #343434;">
        <app-gallery :title="'EINBLICKE'"></app-gallery>
      </div>

      <div class="w-full overflow-hidden">
        <app-text-section
          titleFirstLine="WELCHE PROJEKTE"
          titleSecondLine="WURDEN BEREITS"
          titleThirdLine="REALISIERT?"
          htmlText="
          <div>
            Die bereits realisierten Projekte findest du unter der Projekte Seite. Klicke einfach auf den unteren Button, um dorthin zu gelangen. 
          </div>
          <button 
            id='redirectButton' 
            onMouseOver=document.getElementById('redirectButton').style.backgroundColor='gray'
            onMouseOut=document.getElementById('redirectButton').style.backgroundColor='#343434'
            style='background: #343434; padding: 5px 15px 5px 15px; margin-top: 15px;'>
            <a 
              style='color:white;'
              href='/projectDetail'
            >ZU DEN PROJEKTEN</a>
          </button>"
        ></app-text-section>
      </div>
    </div>
  </div>
</template>

<script>
import { mapGetters } from "vuex";
import appTextSection from "../../shared/components/TextSection.vue";
import appSeperator from "../../shared/components/Seperator.vue";
import appProcedureSection from "./components/ProcedureSection/ProcedureSection.vue";
import appGallery from "../../shared/components/Gallery.vue";

export default {
  components: {
    appTextSection: appTextSection,
    appSeperator: appSeperator,
    appProcedureSection: appProcedureSection,
    appGallery: appGallery
  },
  methods: {},
  computed: {
    ...mapGetters(["projects"])
  }
};
</script>