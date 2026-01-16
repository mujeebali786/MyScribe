<template>
    <div class="q-gutter-x-sm col-lg-4 col-md-5 col-sm-7 text-center block" :class="$q.screen.lt.sm ? 'q-mx-auto q-mb-lg q-mt-md':'flex  items-center no-wrap q-gutter-y-md'">
        <div class="q-gutter-x-md q-pl-sm">
            <RouterLink to="/dashboard/record"
            active-class="bg-gradient text-white"
                class="color-darkblue bg-purple-2 underline-none rounded q-px-md q-py-sm text-uppercase text-weight-normal text-subtitle1">
                <span>
                    Record now
                </span>
            </RouterLink>
            <RouterLink to="/dashboard/notes" 
            active-class="bg-gradient text-white"
                class="color-darkblue bg-purple-2 underline-none rounded q-px-md q-py-sm text-uppercase text-weight-normal text-subtitle1" aria-current="page">
                <span>
                    notes
                </span>
            </RouterLink>
        </div>
    </div>
</template>