<script setup>
import { ref } from "vue"
import { useRouter } from "vue-router"

// Gestionează redirecționarea după autentificarea conducerii.
const router = useRouter()

// Păstrează datele demonstrative acceptate pentru autentificarea conducerii.
const CREDENTIALS = {
    email: "admin@emanuel.ro",
    password: "1234",
}

// Stochează valorile introduse de utilizator în formular.
const email = ref("")
const password = ref("")
// Controlează dacă parola este afișată ca text sau mascată.
const showPassword = ref(false)
// Reține mesajul de eroare afișat utilizatorului.
const error = ref("")
// Reține notificarea afișată pentru resetarea parolei.
const notice = ref("")

// Validează datele introduse și autentifică conducerea doar când acestea corespund datelor configurate.
function login() {
    error.value = ""
    notice.value = ""

    if (!email.value || !password.value) {
        error.value = "E-mailul și parola sunt obligatorii."
        return
    }

    if (!email.value.includes("@")) {
        error.value = "Introduceți o adresă de e-mail validă."
        return
    }

    if (email.value === CREDENTIALS.email && password.value === CREDENTIALS.password) {
        router.push("/pastor")
        return
    }

    error.value = "E-mail sau parolă incorecte."
}

// Afișează un mesaj informativ atunci când utilizatorul cere resetarea parolei.
function forgotPassword() {
    notice.value = "Resetarea parolei nu este configurată încă."
}
</script>

<template>
    <!-- Containerul principal al paginii de autentificare a conducerii. -->
    <main
        class="fixed inset-0 grid min-h-screen min-h-[100svh] place-items-center overflow-auto bg-[#f4a754] bg-[url('/images/biserica-background.png')] bg-cover bg-center p-6 font-['Times_New_Roman',Times,serif] font-bold text-[#173942] max-[480px]:bg-[67%_center] max-[480px]:p-4"
    >
        <section
            class="flex w-full max-w-[410px] flex-col rounded-[38px] border-[3px] border-[#c9a56d] bg-[#fffaF2] px-[42px] py-6 shadow-[0_12px_30px_rgb(30_34_31_/_14%)] max-[480px]:rounded-[32px] max-[480px]:px-[22px]"
            aria-labelledby="pastor-login-title"
        >
            <h1
                id="pastor-login-title"
                class="mb-4 text-center text-[clamp(24px,5vw,29px)] leading-[1.2]"
            >
                Autentificare conducere
            </h1>

            <form class="grid gap-[7px]" @submit.prevent="login">
                <label class="sr-only" for="pastor-email">E-mail</label>
                <input
                    id="pastor-email"
                    v-model.trim="email"
                    type="email"
                    name="email"
                    autocomplete="email"
                    placeholder="E-mail"
                    required
                    class="min-h-12 w-full rounded-[11px] border-2 border-[#c7d7d8] bg-white px-[10px] py-[9px] font-[inherit] text-[19px] text-[#173942] placeholder:text-[#718589] placeholder:opacity-100 focus-visible:outline-3 focus-visible:outline-offset-3 focus-visible:outline-[#58828b]"
                />

                <label class="sr-only" for="pastor-password">Parolă</label>
                <div class="relative">
                    <input
                        id="pastor-password"
                        v-model="password"
                        :type="showPassword ? 'text' : 'password'"
                        name="password"
                        autocomplete="current-password"
                        placeholder="Parolă"
                        required
                        class="min-h-12 w-full rounded-[11px] border-2 border-[#c7d7d8] bg-white py-[9px] pl-[10px] pr-[88px] font-[inherit] text-[19px] text-[#173942] placeholder:text-[#718589] placeholder:opacity-100 focus-visible:outline-3 focus-visible:outline-offset-3 focus-visible:outline-[#58828b]"
                    />
                    <button
                        class="absolute inset-y-0 right-0 cursor-pointer border-0 bg-transparent px-[10px] font-[inherit] text-[13px] text-[#557079] focus-visible:outline-3 focus-visible:outline-offset-3 focus-visible:outline-[#58828b]"
                        type="button"
                        :aria-label="showPassword ? 'Ascunde parola' : 'Afișează parola'"
                        :aria-pressed="showPassword"
                        @click="showPassword = !showPassword"
                    >
                        <span aria-hidden="true">{{ showPassword ? "Ascunde" : "Afișează" }}</span>
                    </button>
                </div>

                <button
                    class="justify-self-center cursor-pointer border-0 bg-transparent p-0 font-[inherit] text-[19px] text-[#a87942] focus-visible:outline-3 focus-visible:outline-offset-3 focus-visible:outline-[#58828b]"
                    type="button"
                    @click="forgotPassword"
                >
                    Am uitat parola
                </button>

                <p v-if="error" class="m-0 text-center text-[14px] text-[#a53232]" role="alert">
                    {{ error }}
                </p>
                <p v-if="notice" class="m-0 text-center text-[14px]" role="status">{{ notice }}</p>

                <button
                    class="flex min-h-12 items-center justify-center rounded-xl border-0 bg-[#173942] font-[inherit] text-[19px] text-white hover:bg-[#24515c] focus-visible:outline-3 focus-visible:outline-offset-3 focus-visible:outline-[#58828b]"
                    type="submit"
                >
                    Autentificare
                </button>
            </form>

            <div class="my-2 text-center text-[17px] text-[#718589]" aria-hidden="true">sau</div>

            <button
                class="flex min-h-12 items-center justify-center gap-[10px] rounded-xl border-2 border-[#aebfc0] bg-white font-[inherit] text-[19px] text-[#173942] disabled:cursor-not-allowed"
                type="button"
                disabled
                aria-describedby="pastor-google-sign-in-note"
            >
                <span class="font-[Arial,sans-serif] text-[26px] text-[#4285f4]" aria-hidden="true">
                    G
                </span>
                Continuă cu Google
            </button>
            <span id="pastor-google-sign-in-note" class="sr-only">
                Autentificarea Google nu este configurată.
            </span>
        </section>
    </main>
</template>
