<script setup>
import { ref } from "vue"
import { useRouter } from "vue-router"
import { memberDashboardContent as content } from "../content/memberDashboard.js"

// Gestionează revenirea membrului la pagina de bun venit.
const router = useRouter()
// Reține butonul selectat pentru evidențierea activității în interfață.
const selectedButtonId = ref("")

// Marchează butonul selectat în panoul membrului pentru a reflecta starea vizuală activă.
function selectButton(buttonId) {
    selectedButtonId.value = buttonId
}

// Marchează revenirea la pagina principală și navighează utilizatorul către ecranul de bun venit.
function returnToWelcome() {
    selectButton("return-to-login")
    router.push("/")
}
</script>

<template>
    <!-- Structura principală a dashboardului membrului. -->
    <main
        class="min-h-screen bg-[#fffdf9] p-2 font-['Times_New_Roman',Times,serif] font-bold text-[#173942] sm:p-4"
    >
        <div
            class="mx-auto flex min-h-[calc(100vh-1rem)] w-full max-w-[1420px] flex-col overflow-hidden border-2 border-[#e7d8c6] bg-[#fffcf8] sm:min-h-[calc(100vh-2rem)]"
        >
            <header
                class="flex flex-wrap items-center justify-between gap-x-6 gap-y-3 border-b-2 border-[#eee4d8] px-4 py-4 sm:px-6 lg:gap-x-3 lg:px-8"
            >
                <div class="flex shrink-0 items-center gap-3" aria-label="NewlifeChurch">
                    <span class="text-[38px] leading-none text-[#c99b54]" aria-hidden="true">✝</span>
                    <span class="text-[23px] italic sm:text-[27px] lg:text-[23px]">{{ content.churchName }}</span>
                </div>

                <nav
                    class="order-3 flex w-full flex-wrap items-center justify-center gap-x-4 gap-y-1 text-[15px] lg:order-none lg:w-auto lg:flex-1 lg:flex-nowrap lg:gap-x-2 lg:text-[14px]"
                    aria-label="Navigare principală"
                >
                    <button
                        v-for="item in content.navigation"
                        :key="item"
                        class="cursor-pointer whitespace-nowrap rounded-md border-2 bg-transparent px-3 py-1 font-[inherit] text-inherit transition-colors hover:bg-[#c08e4b] active:bg-[#b17a2b] lg:px-0.5"
                        :class="
                            selectedButtonId === `header-${item}`
                                ? 'border-[#a87942] bg-[#edca93]'
                                : 'border-transparent'
                        "
                        :aria-pressed="selectedButtonId === `header-${item}`"
                        type="button"
                        @click="selectButton(`header-${item}`)"
                    >
                        {{ item }}
                    </button>
                </nav>

                <div class="flex w-full items-center justify-between gap-3 sm:w-auto sm:justify-end">
                    <label class="relative min-w-0 flex-1 sm:flex-none">
                        <span class="sr-only">Caută</span>
                        <i
                            class="bi bi-search absolute left-3 top-1/2 -translate-y-1/2 text-[16px]"
                            aria-hidden="true"
                        ></i>
                        <input
                            type="search"
                            :placeholder="content.searchPlaceholder"
                            class="w-full rounded-lg border-2 border-[#e7ded2] bg-[#f7f3ed] py-2 pl-9 pr-3 text-[14px] text-[#173942] placeholder:text-[#8e8d88] sm:w-36 lg:w-32"
                        />
                    </label>
                    <button
                        class="flex shrink-0 cursor-pointer items-center gap-2 rounded-lg border-2 bg-transparent px-3 py-2 text-[14px] font-[inherit] text-[#173942] transition-colors hover:bg-[#c08e4b] active:bg-[#b17a2b] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#58828b] sm:px-4 lg:px-2"
                        :class="
                            selectedButtonId === 'return-to-login'
                                ? 'border-[#a87942] bg-[#edca93]'
                                : 'border-transparent'
                        "
                        type="button"
                        :aria-pressed="selectedButtonId === 'return-to-login'"
                        @click="returnToWelcome"
                    >
                        <i class="bi bi-person" aria-hidden="true"></i>
                        {{ content.returnButton }}
                    </button>
                </div>
            </header>

            <div class="grid min-h-0 flex-1 grid-cols-1 md:grid-cols-[230px_minmax(0,1fr)]">
                <aside
                    class="flex flex-col border-b-2 border-[#eee4d8] p-4 md:border-b-0 md:border-r-2 md:p-5"
                    aria-label="Meniu membru"
                >
                    <div class="mb-5 flex flex-col items-center text-center">
                        <span
                            class="mb-2 grid size-[70px] place-items-center rounded-full border border-[#e8e2d8] bg-[#eeece5] text-[37px] text-[#45616a]"
                            aria-hidden="true"
                        >
                            <i class="bi bi-person-fill"></i>
                        </span>
                        <h2 class="m-0 text-[17px]">{{ content.member.name }}</h2>
                        <p class="mb-0 mt-1 text-[14px] text-[#6d7778]">
                            {{ content.member.role }}
                        </p>
                    </div>

                    <nav
                        class="grid grid-cols-2 gap-2 sm:grid-cols-3 md:grid-cols-1"
                        aria-label="Navigare membru"
                    >
                        <button
                            v-for="item in content.member.navigation"
                            :key="item.label"
                            class="flex min-h-10 cursor-pointer items-center gap-3 rounded-lg border-2 bg-transparent px-3 py-2 text-left font-[inherit] text-[14px] text-[#24414b] transition-colors hover:bg-[#c08e4b] active:bg-[#b17a2b] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#58828b]"
                            :class="
                                selectedButtonId === `sidebar-${item.label}`
                                    ? 'border-[#a87942] bg-[#edca93]'
                                    : 'border-transparent'
                            "
                            :aria-pressed="selectedButtonId === `sidebar-${item.label}`"
                            type="button"
                            @click="selectButton(`sidebar-${item.label}`)"
                        >
                            <i class="bi text-[19px]" :class="item.icon" aria-hidden="true"></i>
                            <span>{{ item.label }}</span>
                        </button>
                    </nav>

                    <blockquote
                        class="mb-0 mt-5 rounded-2xl bg-[#f4ece0] px-4 py-3 text-center text-[13px] italic leading-relaxed text-[#6d7778] md:mt-auto"
                    >
                        <p class="m-0">{{ content.member.quote }}</p>
                        <cite class="mt-2 block not-italic">{{ content.member.quoteReference }}</cite>
                    </blockquote>
                </aside>

                <section class="min-w-0 p-3 sm:p-5 lg:p-7" aria-label="Panou principal">
                    <div
                        class="mb-5 rounded-[32px] bg-[#f8eee2] px-5 py-6 sm:px-8 sm:py-7 lg:px-10 lg:py-8"
                    >
                        <h1 class="m-0 max-w-3xl text-[clamp(30px,5vw,48px)] leading-[1.05]">
                            {{ content.greeting }}
                        </h1>
                        <p class="mb-0 mt-3 text-[17px] sm:text-[19px]">
                            {{ content.welcomeMessage }}
                        </p>
                    </div>

                    <section
                        class="mb-5 grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-4"
                        aria-label="Informații rapide"
                    >
                        <article
                            v-for="card in content.summaryCards"
                            :key="card.title"
                            class="min-w-0 rounded-[26px] border-2 border-[#eee4d8] bg-[#fffdfa] px-4 py-4"
                        >
                            <i class="bi text-[22px]" :class="card.icon" aria-hidden="true"></i>
                            <h2 class="mb-1 mt-1 text-[17px]">{{ card.title }}</h2>
                            <p class="m-0 break-words text-[14px] text-[#52676d]">
                                {{ card.description }}
                            </p>
                            <p
                                v-if="card.detail"
                                class="mb-0 mt-1 text-[13px] text-[#7b8587]"
                            >
                                {{ card.detail }}
                            </p>
                        </article>
                    </section>

                    <section
                        class="rounded-[30px] border-2 border-[#eee4d8] bg-[#fffdfa] p-4 sm:p-5"
                        aria-labelledby="upcoming-events-heading"
                    >
                        <div class="mb-3 flex flex-wrap items-center justify-between gap-2">
                            <h2
                                id="upcoming-events-heading"
                                class="m-0 border-l-4 border-[#c99b54] pl-3 text-[22px] sm:text-[24px]"
                            >
                                {{ content.eventsHeading }}
                            </h2>
                            <button
                                class="cursor-pointer rounded-md border-2 bg-transparent p-1 font-[inherit] text-[14px] text-[#a87942] transition-colors hover:bg-[#c08e4b] active:bg-[#b17a2b]"
                                :class="
                                    selectedButtonId === 'all-events'
                                        ? 'border-[#a87942] bg-[#edca93]'
                                        : 'border-transparent'
                                "
                                :aria-pressed="selectedButtonId === 'all-events'"
                                type="button"
                                @click="selectButton('all-events')"
                            >
                                {{ content.allEventsButton }}
                            </button>
                        </div>

                        <article
                            class="grid min-w-0 grid-cols-1 items-center gap-4 md:grid-cols-[minmax(0,1fr)_minmax(220px,0.9fr)]"
                        >
                            <div class="flex min-w-0 items-center gap-4">
                                <div
                                    class="flex min-h-[76px] min-w-[68px] flex-col items-center justify-center rounded-2xl bg-[#f3e5ce] px-3 text-center"
                                >
                                    <span class="text-[27px] leading-none">{{ content.upcomingEvent.day }}</span>
                                    <span class="mt-1 text-[12px]">{{ content.upcomingEvent.month }}</span>
                                </div>
                                <div class="min-w-0">
                                    <h3 class="m-0 break-words text-[18px]">
                                        {{ content.upcomingEvent.title }}
                                    </h3>
                                    <div class="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-[13px] text-[#61757a]">
                                        <span class="flex items-center gap-1">
                                            <i class="bi bi-clock" aria-hidden="true"></i>
                                            {{ content.upcomingEvent.time }}
                                        </span>
                                        <span class="flex items-center gap-1">
                                            <i class="bi bi-geo-alt" aria-hidden="true"></i>
                                            {{ content.upcomingEvent.location }}
                                        </span>
                                    </div>
                                </div>
                            </div>

                            <div
                                class="grid min-h-[132px] place-items-center overflow-hidden rounded-xl bg-gradient-to-br from-[#f7eee2] via-[#dfc89f] to-[#b4905f] text-[#77562e]"
                                aria-hidden="true"
                            >
                                <i class="bi bi-book-half text-[84px] drop-shadow-sm"></i>
                            </div>
                        </article>
                    </section>
                </section>
            </div>
        </div>
    </main>
</template>
