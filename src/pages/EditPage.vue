<template>
  <q-page class="q-pa-md">
    <q-card>
      <q-card-section>
        <div class="text-h6">Edit Note</div>
      </q-card-section>

      <q-card-section>
        <q-form @submit.prevent="updateNote"> 
          <q-input
            filled
            label="Title"
            v-model="form.title"
            required
          />
          
          <q-input
            filled
            type="textarea"
            label="Subjective"
            v-model="form.subjective"
            autogrow
            required
          />
          <q-input
            filled
            type="textarea"
            label="transcript"
            v-model="form.transcript"
            autogrow
            required
          />
          <q-input
            filled
            type="textarea"
            label="type"
            v-model="form.type"
            autogrow
            required
          />

          <div class="q-mt-md">
            <q-btn push label="Update Note" class="no-border no-shadow" type="submit" color="primary" />
            <q-btn label="Cancel" flat @click="cancelEdit" class="q-ml-sm" />
          </div>
        </q-form>
      </q-card-section>
    </q-card>
  </q-page>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import axios from 'axios';
import { getAuthHeaders } from 'src/stores/example-store';

const route = useRoute();
const router = useRouter();
const noteId = route.params.id; 
// console.log(route,'parm');


const form = ref({
  title: '',
  subjective: '',
  objective: '',
  plan: '',
  Assessment: '',
  type: '',
  transcript: '',
  status: 'pending' // Default status
});


onMounted(async () => {
  const headers = getAuthHeaders();
  try {
    const response = await axios.get(`http://localhost:8000/api/v1/notes/${noteId}`, { headers });
    const note = response.data.note;
    console.log(note)
    form.value = {
      title: note.title,
      subjective: note.note.subjective,
      transcript: note.transcript,
      type: note.type,
      status: note.status || 'pending'
    };
    
  } catch (error) {
    console.error('error:', error);
  }
});

async function updateNote() {
  const headers = getAuthHeaders();
  const updatedData = {
    title: form.value.title,
    transcript: form.value.transcript,
    type: form.value.type,
    status: form.value.status || 'pending', // Provide a default value if null
    note: { 
      subjective: form.value.subjective,
      plan: form.value.plan,
      Assessment: form.value.Assessment, 
      objective: form.value.objective,
    },
  };
  
  try {
    await axios.put(`http://localhost:8000/api/v1/notes/${noteId}`, updatedData, { headers });
    router.push('/dashboard/notes');
  } catch (error) {
    console.error('error', error.response?.data);
  }
}


function cancelEdit() {
  router.push('/dashboard/notes');
}
</script>