<template>
    <q-page class="bg-gradient q-pt-xl" padding>
        <div class="row justify-center items-center">
            <div class="col-md-5 col-sm-7 text-center col-12  q-gutter-y-md block">
                <span>
                    <p class="fs-40 q-ma-none text-white text-center text-weight-bold">
                        You Heal, We Document.
                    </p>
                    <p class="fs-40 q-ma-none text-white text-center text-weight-bold">
                        It's That Simple.
                    </p>
                </span>
                <q-img src="src/assets/iphone.png" class="text-center" :width="$q.screen.lt.lg ? '' : '500px'"
                    :height="$q.screen.lt.lg ? '' : '500px'" />
                <p class="text-center text-white text-18 text-weight-medium q-px-xl q-mx-xl">
                    MyScribe is designed by clinicians for clinicians, prioritizing patient interaction over
                    time-consuming
                    notetaking.
                </p>
            </div>
            <q-separator inset vertical class="gt-sm bg-white block " />
            <div class="col-md-5 col-sm-7 col-12 column text-center q-gutter-y-lg"
                :class="$q.screen.lt.md ? 'q-px-md' : 'q-pl-xl'">
                <div class="bg-white shadow-1 rounded-lg q-gutter-y-md" :class="$q.screen.lt.lg ? '' : 'q-mx-xl'">
                    <q-form @submit.prevent="onSubmit" class="q-gutter-y-lg"
                        :class="$q.screen.lt.lg ? 'q-pa-lg' : 'q-pa-xl'">
                        <q-img src="src/assets/logo.png" width="160px" class=" q-mx-auto" />
                        <p class="text-h4 text-weight-bold block">
                            Signup
                        </p>
                        <q-input v-model="form.name" rounded outlined dense class="q-px-lg" type="text"
                            color="purple-12" placeholder="Name" required>
                            <template v-slot:prepend>
                                <q-icon name="badge" />
                            </template>
                        </q-input>
                        <q-input v-model="form.email" rounded outlined dense class="q-px-lg" type="email"
                            color="purple-12" placeholder="Email" required>
                            <template v-slot:prepend>
                                <q-icon name="mail" />
                            </template>
                        </q-input>
                        <q-select outlined rounded dense v-model="form.speciality_id" class="q-px-lg" color="purple-12"
                            :options="options" label="Speciality" behavior="menu" />
                        <q-input v-model="form.password" rounded outlined dense class="q-px-lg" type="password"
                            color="purple-12" placeholder="Passward" required>
                            <template v-slot:prepend>
                                <q-icon name="lock" />
                            </template>
                        </q-input>
                        <q-input v-model="form.password_confirmation" rounded outlined dense class="q-px-lg"
                            type="password" color="purple-12" placeholder="Confirm Password" required>
                            <template v-slot:prepend>
                                <q-icon name="lock" />
                            </template>
                        </q-input>
                        <q-btn rounded label="sign up" type="submit" class="bg-gradient td text-white q-px-xl" />
                        <p class="text-grey-8">
                            Already have an account?
                            <a href="/login" class="text-grey-10 text-weight-medium">log in</a>
                        </p>
                    </q-form>
                </div>
            </div>
        </div>
    </q-page>
</template>

<script setup>
import axios from 'axios';
import { onMounted, ref } from 'vue';
import { useRouter } from 'vue-router';

const router = useRouter();

const form = ref({
    name: '',
    email: '',
    speciality_id: '',
    password: '',
    password_confirmation: ''
});

const options = ref([])

const onSubmit = async () => {
    const formData = {
        name: form.value.name,
        email: form.value.email,
        speciality_id: form.value.speciality_id.Id,
        password: form.value.password,
        password_confirmation: form.value.password_confirmation
    }

    try {
        const res = await axios.post('http://localhost:8000/api/v1/register', formData);
        console.log(res.data)
        router.push('/login');
    } catch (error) {
        console.log(error);
    }
}

onMounted(async () => {
    try {
        const response = await axios.get('http://localhost:8000/api/v1/specialties');
        console.log(response)
        options.value = response.data.data.map(item => ({
            label: item.name,
            Id: item.id
        }));

    } catch (error) {
        console.log(error);
    }
})

</script>

<style scoped>
.bg-gradient {
    background-image: url(assets/bgImage.png), linear-gradient(to right, #d834f1 30%, #5e30ae);
    background-size: cover;
}

.td {
    text-decoration: none;
}

.text-18 {
    font-size: 18px;
}

.border {
    border: #D6D6D6 solid 1px;
}

.fs-40 {
    font-size: clamp(1.5625rem, 1.3889rem + 0.9259vw, 2.5rem);
}

.bg-gradient {
    background: linear-gradient(to right, #d834f1 30%, #5e30ae) !important;
}

a {
    text-decoration: underline;
}

.rounded-lg {
    border-radius: 2vh;
}
</style>