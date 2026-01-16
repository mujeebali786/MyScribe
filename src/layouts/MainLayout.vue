<template>
  <q-layout view="lHh Lpr lFf">
    <q-header class="bg-white bor">
      <div class="row q-py-xs flex-wrap" :class="$q.screen.gt.sm ?'q-px-xl':'on-left on-right'">
          <a href="/">
            <img src="src/assets/myscribe.png" :class="$q.screen.gt.md ?'self-end':'q-mr-md'" class="q-pt-xs on-right" :width="$q.screen.gt.md ? '150px': $q.screen.gt.sm ? '130px' : '150px' " :height="$q.screen.gt.md ?'81px':  $q.screen.gt.sm ? '66px' : '81px'">
          </a>
        <q-space class="gt-md " />
        <div class="on-left self-center gt-sm">
          <ul type="none" class="flex" :class="$q.screen.gt.md ? '' : 'q-pl-none q-my-none q-py-xs flex-wrap'">
            <NavComp :navbar="navbar" />
          </ul>
        </div>
        <div class="lt-md q-my-auto q-ml-auto on-left" @click="toggleLeftDrawer">
          <q-icon color="dark" name="menu" class="on-left" style="font-size: 30px;" />
        </div>
      </div>  
      <div v-if="leftDrawerOpen" class="lt-md column">
        <NavComp :navbar="navbar" />
      </div>
    </q-header>


    <q-page-container>
      <router-view />
    </q-page-container>
  </q-layout>
</template>

<script setup>
import NavComp from 'src/components/NavComp.vue';
import { ref } from 'vue'

const navbar = [
  {
    txt: 'Features',
    href: '#features'
  },
  {
    txt: 'How it Works',
  },
  {
    txt: 'Pricing',
  },
  {
    txt: 'About Us',
  },
  {
    txt: "FAQ's",
  },
  {
    txt: 'Contact Us',
  },
  {
    class:'px-l q-px-none flex',
    ancher: 'bg-primary q-mr-xs text-white radius py-13 flex d-ib text-center',
    txt: 'Login',
    anchersm:'bg-primary text-white radius py-13 d-ib ml-30',
    icon: 'person',
    border: 'border-n',
    href: '/login'
  },
  {
    class:'px-r q-px-none ',
    ancher: 'bg-primary text-white radius py-13 flex d-ib text-center',
    anchersm:'bg-primary text-white radius py-13 q-my-sm on-right d-ib',
    txt: ' Try for Free',
    icon: 'rocket_launch',
    border: 'border-n',
    href: '/signup'
  },
]


const leftDrawerOpen = ref(false)

function toggleLeftDrawer () {
  setTimeout(() => {
    leftDrawerOpen.value = !leftDrawerOpen.value
  }, 800);
  
}

</script>
