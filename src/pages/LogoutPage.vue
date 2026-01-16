<template class="bg-color">
  <NoteComp class="lt-sm" />
  <div class="row justify-center">
    <div class="col-12 col-md-6 col-lg-5 text-center">
      <h3 class="q-my-md text-weight-medium">
        Recording New Notes
      </h3>
      <div class="q-pb-md row justify-center">
        <q-select rounded outlined stack-label color="purple-12" v-model="model" :options="options" label="Note Type"
          class="col-10 col-sm-6 col-lg-5 q-mt-md" />
      </div>
      <div>
        <q-btn icon="mic" label="start" rounded
          class="text-uppercase bg-gradient text-white q-px-xl q-my-md text-subtitle1 text-weight-medium"
          style="font-size: 22px;" />
      </div>
    </div>
    <RecordComp/>
  </div>
</template>

<script setup>
import NoteComp from 'src/components/NoteComp.vue';
import RecordComp from 'src/components/RecordComp.vue';
import { ref } from 'vue';

const model = ref('Soap Notes')

const options = [
  'Soap Notes', 'Soap Notes', 'Soap Notes', 'Soap Notes', 'Soap Notes'
]

</script>

<style scoped>
:deep(.q-btn .q-icon, .q-btn .q-spinner) {
  font-size: 1.715em !important;
}
</style>
