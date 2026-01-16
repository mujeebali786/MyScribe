<script setup>
import 'vue3-carousel/dist/carousel.css';
import { Carousel, Slide } from 'vue3-carousel';

// Testimonial items array
const items = [
    {
        id: 1,
        caption: 'Dr. Hammad Zafar',
        para: 'Mirage Podiatry',
        text: '"MyScribe has taken the weight of documentation off my shoulders. The accuracy is there, it transcribes."'
    },
    {
        id: 2,
        caption: 'Dr. Jane Doe',
        para: 'Health First Clinic',
        text: '"Using MyScribe has been a game-changer for our practice. The ease of use and efficiency is remarkable."'
    },
    {
        id: 3,
        caption: 'Dr. John Smith',
        para: 'Wellness Center',
        text: '"I have more time to focus on my patients rather than paperwork. Highly recommended!"'
    },
    {
        id: 4,
        caption: 'Dr. Alice Green',
        para: 'Care Plus',
        text: '"Seamless integration and precise transcription. MyScribe has made my life so much easier!"'
    },
    {
        id: 5,
        caption: 'Dr. Tom Brown',
        para: 'Elite Healthcare',
        text: '"The second opinion feature is a lifesaver! I love how it enhances my reports."'
    }
];

// Carousel configuration
const config = {
  itemsToShow: 1,
  autoplay: 2000,
  pauseAutoplayOnHover: true,
  wrapAround: true,
  snapAlign: 'center',
  breakpoints: {
    300: { itemsToShow: 1 },
    500: { itemsToShow: 2 },
    1200: { itemsToShow: 4 }
  }
};
</script>

<template>
  <Carousel v-bind="config">
    <Slide v-for="item in items" :key="item.id">
      <div class="slide q-mx-sm">
        <div class="testimonial-card text-center q-pt-lg q-px-sm">
          <div class="q-py-lg">
            <p class="fs-24">{{ item.caption }}</p>
            <p class="fs-20">{{ item.para }}</p>
            <div class="fs-18 q-px-sm">{{ item.text }}</div>
          </div>
          <div class="q-pb-xl">
            <q-icon v-for="n in 5" :key="n" style="font-size: 20px;" class="text-weight-bolder" name="star" />
          </div>
        </div>
      </div>
    </Slide>
  </Carousel>
</template>
