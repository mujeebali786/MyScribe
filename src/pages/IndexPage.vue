<template>
  <section class="bg-primary q-py-xl">
    <div class="on-left on-right">
      <div class="row " :class="$q.screen.lt.md ? 'q-px-md':'q-px-xl'">
        <div class="col-12 col-sm-6 col-md-5 q-pt-sm self-center" :class="$q.screen.lt.lg ? '':'q-pr-xl'">
          <div :class="$q.screen.lt.lg ? '':'q-pr-xl'" class="text-h1 q-mb-sm fs-65 text-white text-weight-medium lh-12">
            You Heal,<br class="gt-md"> We Document.<br class="gt-md"> It's That Simple.
          </div>
          <p class="fs-22 text-white " :class="$q.screen.lt.md ? '':'q-pr-lg'">
            At MyScribe, we transcribe, summarize, and streamline your medical notes, so you can focus on what truly matters — patient care
          </p>
          <q-btn push color="white" no-caps class="fs-20 text-weight-medium icon q-py-sm q-px-md border-1 no-shadow" flat icon="rocket_launch" label="Try for Free" />
          <p class="q-py-sm q-mt-sm text-muted">
            No credit card needed
          </p>
        </div>
        <div class="col-12 col-sm-6 col-md-7 self-center">
          <q-img src="src/assets/myscribe-img.png"/>
        </div>
      </div>
    </div>
  </section>

  <section class="py-80 relative-position reviews">
    <div class="text-center text-h1 fs-48 text-weight-medium q-py-md">
      Our Clinicians Love Us
    </div>
    <CarouselComp/>
  </section>

  <section class="bg-primary py-80"  id="features">
    <div class="row">
      <CardComp1/>
    </div>
  </section>

  <section class="bg-dots py-80">
    <div class="row">
      <div class="col-lg-10 q-mx-auto">
        <div class="text-center fs-48 text-h2 text-weight-medium">
          As easy as 1, 2, 3...
        </div>
        <Card2Comp/>
      </div>
    </div>
  </section>

  <section class="py-80 bg-primary">
    <div class="row q-py-sm on-left on-right">
      <div class="col-12 text-h2 fs-48 text-weight-medium text-white text-center">
        Our Pricing Plans 
      </div>
      <div class="col-12 col-lg-10 q-mx-auto" :class="$q.screen.lt.lg ? '':'q-px-xl pad-0'">
        <div class="row" :class="$q.screen.lt.md ? 'q-px-md':'q-mx-xl'">
          <Card3Comp/>
          <div class="col-12 text-white text-center q-pt-lg q-mt-sm">
            We're dedicated to making MyScribe available to all future clinicians.
            <div>
              Please <span style="text-decoration: underline;">contact</span>
              us for a discount if you're a student or trainee.
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>

  <section class="py-80 bg-dots2">
    <div class="row justify-center"> 
      <div class="col-11 col-sm-8 col-md-6 relative-position">
        <div class="box effect5 relative-position" :class="$q.screen.lt.md ? 'q-pa-md':' my-40 q-pa-xl'">
          <div class="fs-40 text-weight-medium text-center q-py-lg txt-primary">
            Crafted with Precision 
          </div>
          <p class="fs-20 q-pa-md">
            MyScribe is designed by clinicians for clinicians, prioritizing patient interaction over
            time-consuming notetaking. We aim to enhance productivity and efficiency,
            allowing you to focus more on patient care. Join us in our mission to be the
            most clinician-centric company in the industry.
          </p>
        </div>
      </div>
    </div>
  </section>

  <section class="py-80 q-pb-xl row faq-bg relative-position">
    <ExpansionComp/>
  </section>

  <FormComp/>

  <div class="row bg-primary">
    <div class="col-12 q-py-xl col-lg-8 q-mx-auto q-my-xl">
      <div class="bg-dark">
        <div class="q-py-lg on-left on-right bg-ban">
          <div class="q-py-sm text-center q-mb-sm text-h4 txt-primary text-weight-medium">
            Invest Your Time in Patients
          </div>
          <div class="text-center q-mb-sm text-h4 text-weight-medium text-white">
            Not in Notes 
          </div>
          <div class="q-py-md text-center">
            <q-btn dense no-caps class="fs-20 q-px-lg q-py-sm text-white bg-primary" label="Try MyScribe Today" />
          </div>
        </div>
      </div>
    </div>
  </div>

  <div class="row q-py-md">
    <div class="col-12 col-md-10 col-lg-8 q-mx-auto q-py-lg q-px-md">
      <div class="row">
        <div class="col-12 col-sm-5 col-md-8 q-pb-md" :class="$q.screen.sm ? 'q-px-lg':'q-px-sm'">
          <q-img :class="$q.screen.sm ? 'q-ml-md':''" src="/src/assets/myscribe-logo-trans.webp" :width="$q.screen.lt.md ? '261px': '271px'" style="max-height: 130px;" />
        </div>
        <div class="col-12 col-sm-5 col-md-4" :class="$q.screen.lt.md ? 'q-px-md': ''">
          <div class=" text-h4 fs-20 text-weight-medium q-py-xs">
            Security
          </div>
          <div class="q-pb-lg color-108">
            <div class="fs-16" :class="$q.screen.lt.sm ? '':'q-pb-lg'">
              Our technology is HIPAA-compliant, uses industry best practices, and doesn't store patient recordings. 
            </div>
            <p class="q-pb-sm">
              © 2024 MyScribe Inc.
            </p>
            <div class="q-py-sm"></div>
          </div>
        </div>
        <div class="col-12 text-center q-pb-xl lt-sm">
          <q-btn class=" q-py-sm q-px-lg bg-dark text-white q-mb-md" label="Try For Free" />
        </div>
      </div>
    </div>
  </div>

</template>

<script setup>
import Card2Comp from 'src/components/Card2Comp.vue';
import Card3Comp from 'src/components/Card3Comp.vue';
import CardComp1 from 'src/components/CardComp1.vue';
import CarouselComp from 'src/components/CarouselComp.vue';
import ExpansionComp from 'src/components/ExpansionComp.vue';
import FormComp from 'src/components/FormComp.vue';
import { ref } from 'vue';

const val = ref(false);

defineOptions({
  name: 'IndexPage'
});

</script>


<style>
.q-field--outlined.q-field--highlighted .q-field__control:after {
  border-color: #86b7fe !important;
  box-shadow: 0 0 0 .25rem rgba(13,110,253,.25) !important;
}
</style>
