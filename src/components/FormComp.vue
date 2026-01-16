<template>
    <div class="row justify-center">
    <div class="col-12 col-md-11 col-lg-8">
      <div :class="$q.screen.lt.md ? 'q-px-lg':''" class="fs-40 text-weight-medium text-h2 text-center">
        Improve your clinical notes with MyScribe
      </div>
      <div :class="$q.screen.lt.md ? 'q-px-lg':''" class="row">
        <div class="col-12 col-md-7 q-mx-auto q-pb-lg q-mb-sm">
          <p class="text-dark text-center">
        If you haven't found your answer from our FAQ, please send us a message by filling out our form and we'll get back to you shortly.
      </p>
        </div>
      </div>
      <div class="row">
        <div class="col-12 col-sm-6 self-end gt-xs" :class="$q.screen.lt.md ? 'q-pl-xl':''">
          <q-img src="/src/assets/contact-myscribe.webp" />
        </div>
        <div class="col-12 col-sm-6 q-mb-xl" :class="$q.screen.lt.sm ? 'q-pa-sm':'q-px-md'">
          <div class="row bg-white shadow-lg" :class="$q.screen.lt.sm ? '':'q-pa-lg'" style="border:#D6D6D6 solid 1px;">
            <div class="q-pa-sm col-12">
              <div class="q-pb-sm q-mb-sm text-h4 text-weight-medium fs-40 txt-primary">
                Ready to get started?  
              </div>
              <q-form class="text-dark row">
                <div class="q-mb-md col-12">
                  <label class="q-mb-sm block" for="">
                    Your Name
                  </label>
                  <q-input dense outlined type="text" placeholder="Your Name" required/>
                </div>
                <div class="q-mb-md col-12">
                  <label class="q-mb-sm block" for="">
                    Your Name
                  </label>
                  <q-input dense outlined type="email" placeholder="Email" required/>
                  <div class="fs-12 q-mt-xs">
                    We'll never share your email with anyone else.
                  </div>
                </div>
                <label for="" class="q-mb-sm block">
                  Your Question / Message
                </label>
                <q-input class="col-12" outlined type="textarea" />
                <div class="q-mt-lg q-mb-sm">
                  <label class="q-mb-sm block" for="">
                    Please Verify Recaptcha
                  </label>
                  <div class="self-center col-12 flex" style="height: 78px; border: 1px solid #d3d3d3;" :style="$q.screen.lt.sm ? 'width: 284px' :'width: 304px'">
                    <q-checkbox class=" on-left on-right" v-model="val" />
                    <label for="" class="self-center">
                      I'm not a robot
                    </label>
                    <div class="q-mt-sm float-right q-ml-auto">
                      <div class="ancher-logo">
                      </div>
                      <div class="fs-10 q-mt-xs">
                        reCAPTCHA
                      </div>
                    </div>
                  </div>
                </div>
                <div class="col-12 q-mt-lg q-mb-sm">
                  <q-btn no-caps class="bg-primary float-right fs-18 text-white" label="Send Message" />
                </div>
              </q-form>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue';

const val = ref(false);

</script>
