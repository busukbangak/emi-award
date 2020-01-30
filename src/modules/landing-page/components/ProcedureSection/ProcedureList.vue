<template>
  <div>
    <div v-for="(step, index) in steps" :key="index">
      <app-procedure-item :stepIndex="index + 1" :stepImage="step.stepImage" :stepTitle="step.stepTitle" :stepText="step.stepText"></app-procedure-item>
    </div>
  </div>
</template>

<script>
import appProcedureItem from "./ProcedureItem.vue";

export default {
  data: () => {
    return {
      steps: [
        {
          stepImage: "https://www.uni-luebeck.de/fileadmin/_processed_/1/e/csm_EMI2018_uniu_b0431a811b.png",
          stepTitle: "Vorstellung und Prüfung der Bachelorprojekte",
          stepText: "Die Studierenden des fünften Semesters bearbeiten im Rahmen ihres Studienplans eine Projektarbeit im Modul „Bachelor-Projekt UI- und Mediendesign“ (Modul CS3210). Anhand einer fest vorgegebenen Aufgabenstellung werden die in den ersten vier Semestern theoretisch vermittelten Inhalte im Rahmen einer praxisnahmen Aufgabenstellung angewendet. Neben einem Abschlussbericht und einer klassischen Abschlusspräsentation müssen die Studierenden für einen erfolgreichen Abschluss des Moduls ihre Projektergebnisse medial aufbereiten und in Form eines Elevator Pitch präsentieren. Die Projektergebnisse werden darüber hinaus im Rahmen des Get-together im Foyer des Audimax ausgestellt."
        },
        {
          stepImage: "https://www.uni-luebeck.de/fileadmin/_processed_/b/e/csm_EMI19_alle_9f6c1bd90e.jpg",
          stepTitle: "Preisverleihung im Hörsaal",
          stepText: "Im Rahmen einer festlichen Preisverleihung werden die drei besten Projektarbeiten prämiert und der EMI-Award durch die Gewinner des vergangenen Semesters überreicht. Durch Laudationen von Dozierenden des Studiengangs werden die Projektergebnisse gewürdigt und ausgezeichnet. Ebenso werden die besten Abschlussarbeiten durch Kooperationspartner des Studiengangs (Ergosign GmbH und Mach AG) vorgestellt und prämiert. "
        },
        {
          stepImage: "./assets/step3.jpg",
          stepTitle: "Get-together im Foyer des Audimax",
          stepText: "Nach Abschluss der Preisverleihung findet ein Get-together im Foyer des Audimax statt, zu welchem neben den Studierenden, Dozierenden und Kooperationspartnern des Studiengangs die Hochschul-öffentlichkeit eingeladen ist. Die Studierenden des fünften Semesters präsentieren Ihre Projektergebnisse und führen mit interessierten Nutzern Evaluationen (Nutzerstudien) Ihrer Systeme durch. Darüber hinaus werden die Projektergebnisse des EMI-Awards präsentiert und getestet. "
        }
      ]
    };
  },
  components: {
    appProcedureItem: appProcedureItem
  }
};
</script>