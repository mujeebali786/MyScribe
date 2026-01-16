<template>
  <q-layout view="lHh Lpr lFf">
    <q-header class="text-black column q-gutter-y-md bg-transparent">
      <div class="row q-py-md" :class="$q.screen.xs ? 'q-px-lg':''" style="background-color: rgb(253, 239, 255);">
        <div class="col-md-8 col-sm-10 col-12 q-mx-auto">
          <div class="row justify-between items-center">
            <q-img src="/src/assets/logo1.png" width="120px" />
            <NoteComp class="gt-xs" />
            <q-btn-dropdown rounded flat class="dropdown q-pr-xl">
              <template v-slot:label>
                <q-avatar class="bg-gradient" text-color="white">
                  {{ firstletter }}
                </q-avatar>
              </template>
              <div>
                <q-list class=" rounded-borders q-pa-sm">
                  <q-item>
                    <q-item-section avatar>
                      <q-avatar text-color="white" class="bg-gradient">
                       {{firstletter}}
                      </q-avatar>
                    </q-item-section>
                    <q-item-section>
                      <q-item-label class="fs-14">
                        {{ userName }}
                      </q-item-label>
                    </q-item-section>
                  </q-item>
                  <q-separator inset class="q-ma-md" />
                  <q-item clickable @click="onLogout">
                    <q-item-section avatar>
                      <q-img src="/src/assets/logout.svg" width="30px" />
                    </q-item-section>
                    <q-item-section>
                      <q-item-label class="fs-14">
                        Logout
                      </q-item-label>
                    </q-item-section>
                  </q-item>
                </q-list>
              </div>
            </q-btn-dropdown>
          </div>
        </div>
      </div>
    </q-header>

    <q-page-container class="bg-color">
      <router-view />
    </q-page-container>
  </q-layout>
</template>
<script setup>
import NoteComp from 'src/components/NoteComp.vue';
import { ref } from 'vue';
import { useRouter } from 'vue-router';
let userName = ref('');
let firstletter = ref('')

const router = useRouter();

userName.value = localStorage.getItem('username');
firstletter.value = userName.value.charAt(0);


const onLogout = () => {
  localStorage.removeItem('token')
  localStorage.removeItem('username')
  console.log('token and name removed');
  router.push('/login');
}

</script>

<style scoped>
:deep(.dropdown  .col .q-icon) {
  display: none;
}

.color-darkblue {
  color: rgb(85, 26, 139);
}
.bg-color {
  background: linear-gradient(to bottom, #fcedff, #ffffff) !important;
}
</style>