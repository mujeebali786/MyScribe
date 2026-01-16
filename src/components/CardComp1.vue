<template>
    <div class="col-12 col-lg-10 q-mx-auto" :class="$q.screen.gt.xs ? 'q-px-md':''">
        <div class="fs-48 q-px-lg text-h2 text-center text-white q-mb-sm text-weight-medium q-py-md">
          Medical notes tailor-made for you within seconds
        </div>
        <div class="row" :class="$q.screen.lt.sm ? 'q-px-lg':''">
          <div class="col-sm-4 col-12 flex" :class="$q.screen.lt.md ? 'q-pa-sm':'q-pa-md'" v-for="card in cards">
            <q-card class="q-pa-md border-6">
              <div class="text-center justify-center flex q-mt-md">
              <div class="icon-circle content-center">
                <q-icon color="white" class="fs-72 " :name="card.icon" />
              </div>
              </div>
              <div class="q-py-md" :class="$q.screen.lt.md ? '':'q-px-xl'">
                <p :class="$q.screen.lt.md ? '':'q-px-lg'" class="q-py-md text-center txt-primary fs-28 text-weight-medium lh-normal">
                  {{ card.txt }}
                </p>
                <p :class="$q.screen.lt.md ? '':'q-px-lg'" class="text-dark text-center lh-normal">
                    {{card.para}}
                </p>
            </div>
            </q-card>
          </div>
        </div>
    </div>
</template>

<script setup>
const cards = [
    {
        icon: 'content_paste',
        txt: 'Tailored Medical Notes, Ready in Seconds',
        para: 'With MyScribe, your notes are customized to your style and delivered 10 times faster. The more you use it, the better it gets at matching your preferences.'
    },
    {
        icon: 'desktop_windows',
        txt: 'Seamless Accuracy, Anytime, Anywhere ',
        para: "Whether you're in a virtual meeting or a busy office, MyScribe captures notes accurately"
    },
    {
        icon: 'content_copy',
        txt: 'Simple, Elegant, and Efficient ',
        para: 'With MyScribe, your notes are customized to your style and delivered 10 times faster. The more you use it, the better it gets at matching your preferences.'
    }
]
</script>