<template>
    <div class="col-12 col-sm-4 q-mt-xl q-px-md flex" v-for="item in items">
        <div class="pricingTable full-width">
            <div class="pricingTable-header" :class="item.class">
                <div class="fs-40 q-my-sm text-h3">
                    {{ item.cap }}
                </div>
                <div class="fs-30 q-py-md">
                    {{ item.txt }}
                </div>
            </div>
            <div class="text-dark">
                <p>
                    <q-icon class=" txt-primary text-weight-bolder q-mr-sm" :name="item.name" />
                    {{ item.para }}
                </p>
                <p>
                    <q-icon class=" txt-primary text-weight-bolder q-mr-sm" :name="item.name" />
                    {{ item.para }}
                </p>
            </div>
            <div class="q-pt-lg">
                <q-btn push no-caps :class="$q.screen.lt.md ? '' : 'q-px-lg'"
                    class="fs-20 bg-primary text-white q-my-md text-weight-medium" :label="item.label" />
            </div>
            <div class=" q-pt-md q-px-lg">
                {{ item.lorem }}
            </div>
        </div>
    </div>
</template>

<script setup>
const items = [
    {
        cap: 'Trial',
        txt: 'Free',
        name: 'check',
        para: '20 Free visits',
        name: 'check',
        para: 'Cancel anytime',
        label: 'Try it for Free',
        lorem: 'Have them sign up with email and this would allow them to have 10 hours of recording'
    },
    {
        class: 'second',
        cap: 'Practitioner',
        txt: '$89 / month',
        name: 'check',
        para: 'Unlimited visits',
        name: 'check',
        para: ' Cancel anytime',
        label: 'First Month Free',
        lorem: 'No credit card needed until end of first month'
    },
    {
        cap: 'Enterprise',
        txt: 'Custom Pricing',
        name: 'check',
        para: ' License management',
        name: 'check',
        para: ' Organization-wide BAA',
        label: 'Contact Us',
        lorem: 'Tailored for teams and administrators: Comprehensive license management and organization-wide agreements'
    },
]
</script>