<template>
    <div class="col-12 col-md-9 col-lg-8 q-pt-md q-gutter-y-sm">
        <div>
            <div class="q-gutter-y-md q-px-md">
                <div class="bg-white custum-border q-pa-md row no-wrap items-start q-gutter-x-sm" v-if="notes"
                    v-for="note in notes" :key="note.id">
                    <div class="col-auto q-pr-md">
                        <q-btn round class="bg-gradient text-white" icon="mic" />
                    </div>
                    <div class="col text-start">
                        <div class="row items-center justify-between">
                            <div class="text-weight-bold text-subtitle1">
                                {{ note.title }}
                            </div>
                            <div class="text-weight-bold text-grey text-uppercase q-mr-md">
                                {{ note.status }}
                            </div>
                        </div>
                        <div class="q-py-sm">
                            {{ note.note.subjective }}
                        </div>
                        <div class="row">
                            <div class="col-7">
                                <div class="text-subtitle text-grey-8 text-weight-medium">
                                    {{ note.created_at }}
                                </div>
                                <div class="text-weight-bold">
                                    Deleting in 60 days
                                </div>
                            </div>
                            <div class="col-5 text-right">
                                <q-btn flat round tag="a"  :to="`/dashboard/edit${note.id}`" class="q-pa-none q-ma-none">
                                    <q-img src="/src/assets/editIcon.svg" width="20px"/>
                                </q-btn>
                                <q-btn @click="deletepopup = true" flat round class="q-pa-none q-ma-none">
                                    <q-img src="/src/assets/deleteIcon.svg" width="20px"/>
                                    <q-dialog v-model="deletepopup">
                                        <q-card>
                                            <q-card-section>
                                                <q-avatar icon="delete" text-color="white" class="bg-gradient" />
                                                <span class="q-ml-sm">
                                                    Are you sure you want to delete this note?
                                                </span>
                                            </q-card-section>
                                            <q-card-actions align="right">
                                                <q-btn flat label="cancel" v-close-popup class=" text-purple" />
                                                <q-btn @click="deleteNotes(note.id)" flat label="delete"
                                                    class=" text-red" />
                                            </q-card-actions>
                                        </q-card>
                                    </q-dialog>
                                </q-btn>
                            </div>
                        </div>
                    </div>
                </div>
                <div v-else>
                    No data available
                </div>
            </div>
        </div>
    </div>
</template>

<script setup>
import axios from 'axios';
import { onMounted, ref } from 'vue';
import { getAuthHeaders } from 'src/stores/example-store';
// import { useRouter } from 'vue-router';
// const router = useRouter()

const notes = ref([]);
let noteId = null;

onMounted(async () => {

    const headers = getAuthHeaders();

    try {
        let response = await axios.get('http://localhost:8000/api/v1/notes', { headers });

        notes.value = response.data.notes.data;
        // console.log(response);
        console.log('notes', notes);

    } catch (error) {
        console.log("Error fetching notes:", error);
    }
});

async function deleteNotes(noteId) {

    const headers = getAuthHeaders();
    deletepopup.value = false;

    try {
        await axios.delete(`http://localhost:8000/api/v1/notes/${noteId}`, { headers });
        console.log("Note Deleted:", noteId);

        notes.value = notes.value.filter(note => note.id !== noteId);
    } catch (error) {
        console.log(error);
    }

}

const deletepopup = ref(false)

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