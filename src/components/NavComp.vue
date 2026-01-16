<template>
    <li v-for="nav in navbar" class="" :class="nav.class" v-bind:class="$q.screen.gt.md ? 'q-px-md self-center' : 'q-px-sm'">
        <a :href="nav.href" class="q-pa-sm nav-link text-dark text-weight-medium" :class="$q.screen.gt.sm ? nav.ancher: nav.anchersm" v-bind:class="nav.border">
            <q-icon size="xs" class="me-2 text-weight-bolder text-white" v-if="nav.icon" :name="nav.icon" />
            {{ nav.txt }}
        </a>
    </li>
</template>

<script setup>
const prop = defineProps(['navbar']) 
</script>