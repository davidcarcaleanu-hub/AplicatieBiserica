<script setup>
import { ref } from "vue"
import { useRouter } from "vue-router"

// Gestionează navigarea către pagina corespunzătoare rolului ales.
const router = useRouter()

// Definește rolurile disponibile în ecranul de bun venit.
const roles = [
    { id: "visitor", label: "Vizitator" },
    { id: "member", label: "Membru" },
    { id: "leadership", label: "Echipa de conducere" },
]

// Păstrează rolul selectat momentan de utilizator.
const selectedRole = ref("visitor")

// Memorizează rolul ales și redirecționează utilizatorul către pagina corespunzătoare.
function selectRole(roleId) {
    selectedRole.value = roleId

    if (roleId === "visitor") {
        router.push("/visitor")
    } else if (roleId === "member") {
        router.push("/member-login")
    } else if (roleId === "leadership") {
        router.push("/pastor-login")
    }
}
</script>

<template>
    <!-- Scena principală cu fundal și cardul de alegere a rolului. -->
    <section class="welcome-scene" aria-labelledby="welcome-title">
        <!-- Cardul central care grupează toate opțiunile de autentificare. -->
        <div class="welcome-card">
            <h1 id="welcome-title">Bine ai venit!</h1>

            <!-- Grupul de opțiuni permite alegerea rolului utilizatorului. -->
            <div class="role-options" role="group" aria-label="Alege categoria">
                <button
                    v-for="role in roles"
                    :key="role.id"
                    type="button"
                    class="role-button"
                    :class="{ 'role-button-selected': selectedRole === role.id }"
                    :aria-pressed="selectedRole === role.id"
                    @click="selectRole(role.id)"
                >
                    {{ role.label }}
                </button>
            </div>

            <!-- Separatorul separă opțiunile de rol de autentificarea Google. -->
            <div class="divider" aria-hidden="true">Sau</div>

            <button
                type="button"
                class="google-button"
                disabled
                aria-describedby="google-sign-in-note"
            >
                <span class="google-mark" aria-hidden="true">G</span>
                Continuă cu Google
            </button>
            <span id="google-sign-in-note" class="visually-hidden">
                Autentificarea Google nu este configurată.
            </span>
        </div>
    </section>
</template>

<style scoped>
.welcome-scene {
    position: fixed;
    inset: 0;
    display: grid;
    min-height: 100vh;
    min-height: 100svh;
    place-items: center;
    overflow: hidden;
    border: 0;
    border-radius: 0;
    background: #f4a754 url("/images/biserica-background.png") center / cover no-repeat;
}

.welcome-card {
    position: relative;
    z-index: 1;
    display: flex;
    width: min(620px, 60vw, calc(100% - 36px));
    flex-direction: column;
    align-items: stretch;
    padding: 20px 74px 38px;
    border: 4px solid #c9a56d;
    border-radius: 48px;
    background: #fffaF2;
    box-shadow: 0 12px 30px rgb(30 34 31 / 14%);
}

h1 {
    margin: 0 0 20px;
    color: #173942;
    font-family: "Times New Roman", Times, serif;
    font-size: clamp(30px, 4vw, 42px);
    font-weight: 700;
    line-height: 1.25;
    text-align: center;
}

.role-options {
    display: grid;
    gap: 9px;
}

.role-button,
.google-button {
    min-height: 64px;
    border-radius: 16px;
    font-family: "Times New Roman", Times, serif;
    font-size: clamp(18px, 2.4vw, 27px);
    font-weight: 700;
    transition:
        background-color 150ms ease,
        border-color 150ms ease,
        color 150ms ease,
        transform 150ms ease;
}

.role-button {
    border-radius: 0;
    border: 3px solid #ddcfbb;
    background: #fff;
    color: #292929;
    cursor: pointer;
}

.role-button:hover {
    border-color: #c9a56d;
    transform: translateY(-1px);
}

.role-button:focus-visible,
.google-button:focus-visible {
    outline: 3px solid #58828b;
    outline-offset: 3px;
}

.role-button-selected {
    border-color: #173942;
    background: #173942;
    color: #fff;
}

.role-button-selected:hover {
    border-color: #173942;
}

.divider {
    margin: 11px 0 15px;
    color: #718589;
    font-family: "Times New Roman", Times, serif;
    font-size: 19px;
    font-weight: 700;
    text-align: center;
}

.google-button {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 12px;
    border: 3px solid #aebfc0;
    background: #fff;
    color: #173942;
    cursor: not-allowed;
}

.google-mark {
    color: #4285f4;
    font-family: Arial, sans-serif;
    font-size: 32px;
    font-weight: 700;
}

.visually-hidden {
    position: absolute;
    width: 1px;
    height: 1px;
    padding: 0;
    overflow: hidden;
    clip: rect(0, 0, 0, 0);
    white-space: nowrap;
    clip-path: inset(50%);
}

@media (max-width: 600px) {
    .welcome-scene {
        background-position: 67% center;
    }

    .welcome-card {
        width: calc(100% - 32px);
        padding: 24px 20px 30px;
        border-width: 3px;
        border-radius: 34px;
    }

    .role-button,
    .google-button {
        min-height: 58px;
    }

    .google-button {
        border-radius: 14px;
    }
}

@media (prefers-reduced-motion: reduce) {
    .role-button,
    .google-button {
        transition: none;
    }
}
</style>
