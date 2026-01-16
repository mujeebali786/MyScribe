<template>
    <q-page class="bg-gradient q-pt-xl" padding>
        <div class="row justify-center">
            <div class="col-md-5 col-sm-7 col-12  q-gutter-y-md block text-center">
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
                <p class="text-center text-white text-18 text-weight-medium">
                    MyScribe is designed by clinicians for clinicians, prioritizing patient interaction over
                    time-consuming
                    notetaking.
                </p>
            </div>
            <q-separator inset vertical class="gt-md bg-white block "/>
            <div class="col-md-5 col-sm-7 col-12 column text-center q-gutter-y-lg" :class="$q.screen.lt.md ? 'q-px-md' : 'q-pl-xl'">
                <div class="bg-white shadow-1 rounded-lg q-gutter-y-md" :class="$q.screen.lt.lg ? '':'q-mx-xl'">
                    <div class="q-gutter-y-lg"  :class="$q.screen.lt.lg ? 'q-pa-lg':'q-pa-xl'">
                        <q-img src="src/assets/logo.png" width="160px" class="q-mx-auto" />
                        <p class="text-h4 text-weight-bold block">
                            Log In Your Account
                        </p>
                        <p class="block text-grey-7" :class="$q.screen.lt.lg ? '' : 'q-px-xl'">
                            At MyScribe, we transcribe, summarize, and streamline your medical notes, so you can focus
                            on what truly matters — patient care
                        </p>
                        <q-form @submit.prevent="login" class="q-gutter-y-lg" :class="$q.screen.lt.lg ? '' : ''">
                            <q-input rounded outlined dense class="q-px-lg" type="email" color="purple-12"
                                placeholder="Email" v-model="form.email" required>
                                <template v-slot:prepend>
                                    <q-icon name="mail" />
                                </template>
                            </q-input>
                            <q-input rounded outlined dense class="q-px-lg" type="password" color="purple-12"
                                placeholder="Password" v-model="form.password" required>
                                <template v-slot:prepend>
                                    <q-icon name="mail" />
                                </template>
                            </q-input>
                            <q-btn type="submit" rounded label="sign in" class="bg-gradient text-white q-px-xl" />
                        </q-form>
                        <p class="text-grey-8">
                            Don't have account ?
                            <a href="/signup" class="text-grey-10 text-weight-medium">Sign Up</a>
                        </p>
                    </div>
                </div>
            </div>
        </div>
    </q-page>
</template>

<script setup>
import axios from 'axios';
import { onMounted, ref } from 'vue';
import { useRouter } from 'vue-router';

const router = useRouter()
let token = ref('');
let name = ref('');

const form = ref({
    email: '',
    password: '',
})

const login = async () => {
    try {
        const res = await axios.post('http://localhost:8000/api/v1/login', form.value);
        console.log('API Response:', res.data); // Debugging response

        if (res.data.token && res.data.user.name) {

            token.value = res.data.token;
            name.value = res.data.user.name;

            console.log("stored token", token);
            console.log("stored name", name);
            localStorage.setItem('token', token.value);
            localStorage.setItem('username', name.value);

            router.push('/dashboard/record');
        } else {
            console.error('Login failed:', res.data);
        }
    } catch (error) {
        console.error('Login error:', error);
    }
}
</script>

<style scoped>
.bg-gradient {
    background-image: url(assets/bgImage.png), linear-gradient(to right, #d834f1 30%, #5e30ae);
    background-size: cover;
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