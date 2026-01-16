<template>
    <div class="col-11 col-md-11 q-mx-auto q-px-md text-white text-center">
      <div class=" text-h2 fs-48 text-weight-medium">
        Frequently Asked Questions (FAQ's) 
      </div>
      <p class="fs-22 q-pb-md">
        Questions you might ask about MyScribe Medical Notes and services.
      </p>
    </div>
    <div class="col-11 col-sm-8 col-md-6 q-mx-auto"  :class="$q.screen.lt.lg ? 'q-px-md':'q-px-xl'">
      <div class=" rounded-borders shadow-lg bg-white" :class="$q.screen.gt.md ? 'q-pa-lg':'q-pa-md'">
        <q-expansion-item v-for="expand in expansion" :header-class="$q.screen.lt.md ? 'q-py-md':'q-py-lg'" header-class="ex-border text-weight-medium" class="q-my-sm" :label="expand.label" expand-separator :default-opened="expand.default">
          <p class="px-20">
            {{ expand.para }}
          </p>
        </q-expansion-item>
      </div>
    </div>
</template>

<script setup>

const expansion = [
  {
    label: '1. What is MyScribe?',
    para: 'MyScribe is an AI-powered medical transcription software that helps healthcare professionals streamline clinical documentation. It transcribes, summarizes, and simplifies patient notes, allowing you to focus more on patient care and less on paperwork.',
    default: 'default-opened'
  },
  {
    label: '2. How does MyScribe work?',
    para: 'MyScribe listens to your patient interactions and transcribes them into clear and concise medical notes. It also adapts to your unique writing style, and you can review, edit, and copy the notes directly into your EHR.'
  },
  {
    label: '3. Is MyScribe HIPAA compliant?',
    para: 'MyScribe is an AI-powered medical transcription software that helps healthcare professionals streamline clinical documentation. It transcribes, summarizes, and simplifies patient notes, allowing you to focus more on patient care and less on paperwork.'
  },
  {
    label: '4. Can MyScribe be used in different medical specialties?',
    para: 'MyScribe is an AI-powered medical transcription software that helps healthcare professionals streamline clinical documentation. It transcribes, summarizes, and simplifies patient notes, allowing you to focus more on patient care and less on paperwork.'
  },
  {
    label: '5. How does the second opinion feature work?',
    para: 'MyScribe is an AI-powered medical transcription software that helps healthcare professionals streamline clinical documentation. It transcribes, summarizes, and simplifies patient notes, allowing you to focus more on patient care and less on paperwork.'
  },
  {
    label: '6. Do I need to be tech-savvy to use MyScribe?',
    para: 'MyScribe is an AI-powered medical transcription software that helps healthcare professionals streamline clinical documentation. It transcribes, summarizes, and simplifies patient notes, allowing you to focus more on patient care and less on paperwork.'
  },
  {
    label: '7. What happens if I need support?',
    para: 'MyScribe is an AI-powered medical transcription software that helps healthcare professionals streamline clinical documentation. It transcribes, summarizes, and simplifies patient notes, allowing you to focus more on patient care and less on paperwork.'
  },
  {
    label: '8. Can I use MyScribe with my current EHR system?',
    para: 'MyScribe is an AI-powered medical transcription software that helps healthcare professionals streamline clinical documentation. It transcribes, summarizes, and simplifies patient notes, allowing you to focus more on patient care and less on paperwork.'
  },
  {
    label: '9. What are the pricing plans?',
    para: 'MyScribe is an AI-powered medical transcription software that helps healthcare professionals streamline clinical documentation. It transcribes, summarizes, and simplifies patient notes, allowing you to focus more on patient care and less on paperwork.'
  },
  {
    label: '10. How can I get started?',
    para: 'MyScribe is an AI-powered medical transcription software that helps healthcare professionals streamline clinical documentation. It transcribes, summarizes, and simplifies patient notes, allowing you to focus more on patient care and less on paperwork.'
  }
]
</script>