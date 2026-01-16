<template>
  <div class="row" :class="$q.screen.lt.sm ? 'q-px-lg':'q-px-md'">
    <div class="col-sm-4 col-12 flex" :class="$q.screen.lt.md ? 'q-pa-sm' : 'q-pa-md'" v-for="card in cards">
      <q-card class="q-pa-md bg-primary border-6">
        <div class="text-center justify-center flex q-mt-md">
          <div class="icon-circle2 content-center bg-white">
            <img :src="card.url" alt="">
          </div>
        </div>
        <div class="q-py-md text-white" :class="$q.screen.lt.md ? '' : 'q-px-xl'">
          <p :class="$q.screen.lt.md ? '' : 'q-px-lg'" class="q-py-md fs-28 text-weight-medium lh-normal">
            {{ card.txt }}
          </p>
          <p :class="$q.screen.lt.md ? '' : 'q-px-lg'" class="lh-normal">
            {{ card.para }}
          </p>
        </div>
      </q-card>
    </div>
    <div class="col-10 q-mx-auto text-center">
      <q-btn push no-caps :class="$q.screen.lt.md ? '' : 'q-px-lg'" class="fs-20 bg-primary text-white q-my-md text-weight-medium" label="Try it for Free"  />
    </div>
  </div>
</template>

<script setup>
const cards = [
  {
    url: '/src/assets/recording.svg',
    txt: '1. Record',
    para: 'Start MyScribe to record hours of consultations, whether  virtual or in-office.'
  },
  {
    url: '/src/assets/review.svg',
    txt: '2. Review',
    para: "Stop recording and review your completed notes almost instantly. Every edit helps MyScribe learn and adapt to your style."
  },
  {
    url: '/src/assets/copy.svg',
    txt: '3. Copy ',
    para: 'Copy and paste your notes into any EHR with ease. '
  }
]
</script>