<script setup>
import { useRouter } from "vue-router"
const router = useRouter()

import { ref } from "vue"
// import Ceas from "./Ceas.vue"

const CREDENTIALS = {
    email: "admin@emanuel.ro",
    password: "1234",
}

const title = "Task List"

const isAuthenticate = ref(false)
const email = ref("")
const password = ref("")

// function login() {
//     alert("Login clicked!")
// }
function login(event) {
    event.preventDefault()
    if (!validation()) return

    if (email.value === CREDENTIALS.email && password.value === CREDENTIALS.password) {
        isAuthenticate.value = true
        router.push("/tasks")
    } else {
        error.value = "E-mail sau parolă incorecte."
        isAuthenticate.value = false
    }
}

function writeEmail(event) {
    email.value = event.target.value
}

const showPassword = ref(false)

const error = ref("")

function validation() {
    if (email.value === "" || password.value === "") {
        error.value = "E-mail și parolă sunt obligatorii."
        return false
    }
    if (!email.value.includes("@")) {
        error.value = "E-mail invalid."
        return false
    }
    error.value = ""
    return true
}

</script>

<template>
    <!-- <form @submit="login" class="w-full max-w-sm space-y-4 rounded-2xl bg-white p-8 shadow"> -->
    <form v-if="!isAuthenticate" class="w-full max-w-sm space-y-4 rounded-2xl bg-white p-8 shadow">
        <h1 class="text-2xl font-bold text-brand">
            <i class="bi bi-check2-square"></i> {{ title }} <br />
            <!-- <span class="text-sm font-normal text-slate-500">{{ message }}</span> -->
        </h1>
        <label class="block">
            E-mail
            <!-- <input type="email" @input="email = $event.target.value" class="mt-1 w-full rounded-lg border px-3 py-2" /> -->
            <!-- <input type="email" @input="writeEmail($event)" class="mt-1 w-full rounded-lg border px-3 py-2" /> -->
            <input type="email" v-model.trim="email" class="mt-1 w-full rounded-lg border px-3 py-2" />
        </label>
        <label class="block">
            Parolă
            <div class="relative mt-1">
                <input :type="showPassword ? 'text' : 'password'" v-model="password"
                    class="w-full rounded-lg border px-3 py-2 pr-10" />
                <button type="button" class="absolute inset-y-0 right-0 flex items-center px-3 text-slate-400"
                    @click="showPassword = !showPassword">
                    <i :class="showPassword ? 'bi bi-eye' : 'bi bi-eye-slash'"></i>
                </button>
            </div>
        </label>
        <!-- <button type="submit" class="w-full rounded-lg bg-brand py-2 font-semibold text-white"> -->
        <p v-if="error" class="text-sm text-red-500">{{ error }}</p>
        <button @click="login" :class="{ 'opacity-50': email === '' }"
            class="w-full rounded-lg bg-brand py-2 font-semibold text-white">
            Intră
        </button>
    </form>
</template>

<style scoped></style>