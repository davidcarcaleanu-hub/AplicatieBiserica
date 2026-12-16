<script setup>
import { ref } from "vue"
import { useRouter } from "vue-router"
import { pastorDashboardContent as content } from "../content/pastorDashboard.js"

const router = useRouter()
const selectedButtonId = ref("")

function selectButton(buttonId) {
    selectedButtonId.value = buttonId
}

function returnToWelcome() {
    selectButton("return-to-login")
    router.push("/")
}
</script>

<template>
    <main
        class="min-h-screen bg-[#fffdf9] p-2 font-['Times_New_Roman',Times,serif] font-bold text-[#173942] sm:p-4"
    >
        <div
            class="mx-auto flex min-h-[calc(100vh-1rem)] w-full max-w-[1420px] flex-col overflow-hidden border-2 border-[#e7d8c6] bg-[#fffcf8] sm:min-h-[calc(100vh-2rem)]"
        >
            <header
                class="flex flex-wrap items-center justify-between gap-x-6 gap-y-3 border-b-2 border-[#eee4d8] px-4 py-3 sm:px-6 lg:gap-x-3 lg:px-8"
            >
                <div class="flex shrink-0 items-center gap-2" aria-label="NewlifeChurch">
                    <span class="text-[34px] leading-none text-[#c99b54]" aria-hidden="true">✝</span>
                    <span class="text-[21px] italic sm:text-[24px]">{{ content.churchName }}</span>
                </div>

                <nav
                    class="order-3 flex w-full flex-wrap items-center justify-center gap-x-3 gap-y-1 text-[14px] lg:order-none lg:w-auto lg:flex-1 lg:flex-nowrap lg:gap-x-1 lg:text-[13px]"
                    aria-label="Navigare principală"
                >
                    <button
                        v-for="item in content.navigation"
                        :key="item"
                        class="cursor-pointer whitespace-nowrap rounded-md border-2 bg-transparent px-2 py-1 font-[inherit] text-inherit transition-colors hover:bg-[#c08e4b] active:bg-[#b17a2b] lg:px-0.5"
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

                <div class="flex w-full items-center justify-between gap-2 sm:w-auto sm:justify-end">
                    <label class="relative min-w-0 flex-1 sm:flex-none">
                        <span class="sr-only">Caută</span>
                        <i
                            class="bi bi-search absolute left-3 top-1/2 -translate-y-1/2 text-[14px]"
                            aria-hidden="true"
                        ></i>
                        <input
                            type="search"
                            :placeholder="content.searchPlaceholder"
                            class="w-full rounded-lg border-2 border-[#e7ded2] bg-[#f7f3ed] py-1.5 pl-9 pr-2 text-[13px] text-[#173942] placeholder:text-[#8e8d88] sm:w-24 lg:w-20"
                        />
                    </label>
                    <button
                        class="flex shrink-0 cursor-pointer items-center gap-1.5 rounded-lg border-2 bg-transparent px-2 py-1.5 text-[13px] font-[inherit] text-[#173942] transition-colors hover:bg-[#c08e4b] active:bg-[#b17a2b] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#58828b] sm:px-3"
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

            <div class="grid min-h-0 flex-1 grid-cols-1 md:grid-cols-[190px_minmax(0,1fr)]">
                <aside
                    class="flex flex-col border-b-2 border-[#eee4d8] p-3 md:border-b-0 md:border-r-2 md:p-4"
                    aria-label="Meniu pastor"
                >
                    <div class="mb-4 flex flex-col items-center text-center">
                        <span
                            class="mb-1.5 grid size-[58px] place-items-center rounded-full border border-[#e8e2d8] bg-[#eeece5] text-[31px] text-[#45616a]"
                            aria-hidden="true"
                        >
                            <i class="bi bi-person-fill"></i>
                        </span>
                        <h2 class="m-0 text-[15px]">{{ content.pastor.name }}</h2>
                        <p class="mb-0 mt-0.5 text-[12px]">{{ content.pastor.role }}</p>
                    </div>

                    <nav
                        class="grid grid-cols-2 gap-1 sm:grid-cols-3 md:grid-cols-1"
                        aria-label="Navigare pastor"
                    >
                        <button
                            v-for="item in content.pastor.navigation"
                            :key="item.id"
                            class="flex min-h-8 cursor-pointer items-center gap-2 rounded-md border-2 bg-transparent px-2 py-1 text-left font-[inherit] text-[12px] text-[#24414b] transition-colors hover:bg-[#c08e4b] active:bg-[#b17a2b] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#58828b]"
                            :class="
                                selectedButtonId === `sidebar-${item.id}`
                                    ? 'border-[#a87942] bg-[#edca93]'
                                    : 'border-transparent'
                            "
                            :aria-pressed="selectedButtonId === `sidebar-${item.id}`"
                            type="button"
                            @click="selectButton(`sidebar-${item.id}`)"
                        >
                            <i class="bi text-[15px]" :class="item.icon" aria-hidden="true"></i>
                            <span>{{ item.label }}</span>
                        </button>
                    </nav>
                </aside>

                <section class="min-w-0 p-3 sm:p-4 lg:p-5" aria-label="Panou pastor">
                    <div
                        class="relative mb-3 overflow-hidden rounded-[26px] bg-[#f8eee2] px-5 py-5 sm:px-7 sm:py-6"
                    >
                        <svg
                            class="pointer-events-none absolute right-3 top-2 hidden h-24 w-24 text-[#d9d9ce] opacity-80 sm:block"
                            viewBox="0 0 100 100"
                            fill="none"
                            aria-hidden="true"
                        >
                            <path d="M13 87 84 15" stroke="currentColor" stroke-width="2" />
                            <ellipse cx="34" cy="61" rx="9" ry="15" transform="rotate(-48 34 61)" fill="currentColor" />
                            <ellipse cx="51" cy="45" rx="9" ry="15" transform="rotate(42 51 45)" fill="currentColor" />
                            <ellipse cx="63" cy="29" rx="8" ry="14" transform="rotate(24 63 29)" fill="currentColor" />
                            <ellipse cx="72" cy="63" rx="9" ry="15" transform="rotate(-42 72 63)" fill="currentColor" />
                        </svg>
                        <h1 class="relative m-0 max-w-3xl text-[clamp(27px,4vw,39px)] leading-[1.05]">
                            {{ content.greeting }}
                        </h1>
                        <p class="relative mb-0 mt-2 text-[14px] sm:text-[16px]">
                            {{ content.welcomeMessage }}
                        </p>
                        <div class="mt-2 h-0.5 w-16 bg-[#c99b54]" aria-hidden="true"></div>
                    </div>

                    <section
                        class="mb-3 grid grid-cols-2 gap-2 sm:grid-cols-4"
                        aria-label="Statistici pastorale"
                    >
                        <article
                            v-for="stat in content.statistics"
                            :key="stat.label"
                            class="min-w-0 rounded-[20px] border-2 border-[#eee4d8] bg-[#fffdfa] px-3 py-3"
                        >
                            <div class="flex items-center gap-2">
                                <i class="bi text-[18px]" :class="stat.icon" aria-hidden="true"></i>
                                <strong class="text-[19px]">{{ stat.value }}</strong>
                            </div>
                            <p class="mb-0 mt-2 break-words text-center text-[11px] sm:text-[12px]">
                                {{ stat.label }}
                            </p>
                        </article>
                    </section>

                    <div class="grid min-w-0 grid-cols-1 gap-3 md:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)]">
                        <section
                            class="min-w-0 rounded-[25px] border-2 border-[#eee4d8] bg-[#fffdfa] p-3 sm:p-4"
                            aria-labelledby="pastor-events-heading"
                        >
                            <h2
                                id="pastor-events-heading"
                                class="mb-2 mt-0 border-l-[3px] border-[#c99b54] pl-2.5 text-[17px]"
                            >
                                {{ content.eventsHeading }}
                            </h2>
                            <div class="grid gap-2">
                                <article
                                    v-for="event in content.events"
                                    :key="event.title"
                                    class="flex min-w-0 items-center gap-3"
                                >
                                    <div
                                        class="flex min-h-[52px] min-w-[46px] flex-col items-center justify-center rounded-lg bg-[#f3e5ce] text-center"
                                    >
                                        <span class="text-[18px] leading-none">{{ event.day }}</span>
                                        <span class="mt-1 text-[9px]">{{ event.month }}</span>
                                    </div>
                                    <div class="min-w-0">
                                        <h3 class="m-0 break-words text-[13px]">{{ event.title }}</h3>
                                        <div class="mt-1 flex flex-wrap gap-x-2 gap-y-0.5 text-[10px]">
                                            <span class="flex items-center gap-1">
                                                <i class="bi bi-clock" aria-hidden="true"></i>
                                                {{ event.time }}
                                            </span>
                                            <span class="flex items-center gap-1">
                                                <i class="bi bi-geo-alt" aria-hidden="true"></i>
                                                {{ event.location }}
                                            </span>
                                        </div>
                                    </div>
                                </article>
                            </div>
                        </section>

                        <section
                            class="flex min-w-0 flex-col rounded-[25px] border-2 border-[#eee4d8] bg-[#fffdfa] p-3 sm:p-4"
                            aria-labelledby="pastor-activity-heading"
                        >
                            <div class="mb-2 flex items-center justify-between gap-2">
                                <h2
                                    id="pastor-activity-heading"
                                    class="m-0 border-l-[3px] border-[#c99b54] pl-2.5 text-[17px]"
                                >
                                    {{ content.activityHeading }}
                                </h2>
                                <button
                                    class="cursor-pointer whitespace-nowrap rounded-md border-2 bg-transparent px-1 py-1 text-[9px] font-[inherit] text-[#a87942] transition-colors hover:bg-[#c08e4b] active:bg-[#b17a2b]"
                                    :class="
                                        selectedButtonId === 'view-all-activity'
                                            ? 'border-[#a87942] bg-[#edca93]'
                                            : 'border-transparent'
                                    "
                                    :aria-pressed="selectedButtonId === 'view-all-activity'"
                                    type="button"
                                    @click="selectButton('view-all-activity')"
                                >
                                    Vezi toate →
                                </button>
                            </div>
                            <ul class="mb-3 mt-0 grid gap-2 p-0">
                                <li
                                    v-for="activity in content.activities"
                                    :key="activity.text"
                                    class="flex min-w-0 items-start justify-between gap-2 text-[11px]"
                                >
                                    <span class="flex min-w-0 items-start gap-2">
                                        <i class="bi bi-circle-fill mt-1 text-[8px] text-[#24414b]" aria-hidden="true"></i>
                                        <span>{{ activity.text }}</span>
                                    </span>
                                    <span class="shrink-0 text-[9px] text-[#7b8587]">
                                        {{ activity.time }}
                                    </span>
                                </li>
                            </ul>

                            <div class="mt-auto grid grid-cols-2 gap-1.5">
                                <button
                                    v-for="shortcut in content.shortcuts"
                                    :key="shortcut.id"
                                    class="flex min-h-9 cursor-pointer flex-col items-center justify-center gap-0.5 rounded-lg border-2 bg-transparent px-1 py-1 text-center font-[inherit] text-[10px] leading-tight transition-colors hover:bg-[#c08e4b] active:bg-[#b17a2b]"
                                    :class="
                                        selectedButtonId === `shortcut-${shortcut.id}`
                                            ? 'border-[#a87942] bg-[#edca93]'
                                            : 'border-transparent'
                                    "
                                    :aria-pressed="selectedButtonId === `shortcut-${shortcut.id}`"
                                    type="button"
                                    @click="selectButton(`shortcut-${shortcut.id}`)"
                                >
                                    <i class="bi text-[15px]" :class="shortcut.icon" aria-hidden="true"></i>
                                    {{ shortcut.label }}
                                </button>
                            </div>
                        </section>
                    </div>
                </section>
            </div>
        </div>
    </main>
</template>
