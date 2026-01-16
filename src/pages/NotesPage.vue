<script setup>
import NoteComp from 'src/components/NoteComp.vue';
import RecordComp from 'src/components/RecordComp.vue';

</script>

<template>
    <NoteComp class="lt-sm" />
    <div class="row justify-center">
        <div class="col-12 col-md-6 col-lg-5 text-center">
            <h3 class="q-my-md text-weight-medium">
                Notes
            </h3>
        </div>
        <RecordComp />
    </div>
</template>