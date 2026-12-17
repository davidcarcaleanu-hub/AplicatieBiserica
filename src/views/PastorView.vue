<script setup>
import { ref, watch } from "vue"
import { useRouter } from "vue-router"
import { pastorDashboardContent as content } from "../content/pastorDashboard.js"
import PastorDailyVerse from "../components/PastorDailyVerse.vue"
import PastorDepartmentList from "../components/PastorDepartmentList.vue"
import PastorEventList from "../components/PastorEventList.vue"
import PastorMemberList from "../components/PastorMemberList.vue"
import PastorRecentActivity from "../components/PastorRecentActivity.vue"

// Gestionează revenirea pastorului la pagina de bun venit.
const router = useRouter()
// Reține elementul selectat pentru evidențierea activității în interfață.
const selectedButtonId = ref("")
// Identifică cheia folosită pentru păstrarea listelor în localStorage.
const storageKey = "pastor-dashboard-lists"
// Reține mesajul afișat când citirea sau salvarea datelor locale eșuează.
const storageError = ref("")

// Construiește lista inițială a conținutului dashboardului din datele configurate.
function initialLists() {
    return {
        events: content.events.map((event) => ({ ...event })),
        activities: content.activities.map((activity) => ({ ...activity })),
        members: content.members.map((member) => ({ ...member })),
        departments: content.departments.map((department) => ({ ...department })),
        dailyVerses: [],
    }
}

// Verifică că o listă conține elemente cu identificatori și câmpuri de tip text valide.
function isValidList(items, fields) {
    return (
        Array.isArray(items) &&
        items.every(
            (item) =>
                item &&
                typeof item === "object" &&
                typeof item.id === "string" &&
                fields.every((field) => typeof item[field] === "string"), //Expresia fields.every((field) => typeof item[field] === "string") verifică dacă toate proprietățile specificate în lista fields există în obiectul item și au valoarea de tip text (string).
        )
    )
}

// Validează întreaga structură citită din localStorage înainte de folosirea ei în interfață.
function isValidSavedLists(value) {// Verifică dacă obiectul value este valid și conține listele necesare cu câmpurile corespunzătoare.
    return (  //
        value &&
        typeof value === "object" && //
        isValidList(value.events, ["day", "month", "title", "time", "location"]) &&
        isValidList(value.activities, ["text", "time"]) &&
        isValidList(value.members, ["name"]) &&
        (value.departments === undefined || isValidList(value.departments, ["name"])) &&
        (value.dailyVerses === undefined || isValidDailyVerses(value.dailyVerses))
    )
}

// Verifică că versetele zilnice au câmpuri valide, date corecte și identificatori unici pe dată.
function isValidDailyVerses(verses) {
    return (
        isValidList(verses, ["date", "text", "reference"]) &&
        verses.every((verse) => /^\d{4}-\d{2}-\d{2}$/.test(verse.date)) && //
        new Set(verses.map((verse) => verse.date)).size === verses.length
    )
}

// Încarcă listele salvate, iar în caz de eroare păstrează datele inițiale și semnalează problema.
function loadLists() {
    try {
        const savedLists = window.localStorage.getItem(storageKey) //
        if (savedLists === null) return initialLists()

        const parsedLists = JSON.parse(savedLists) //
        if (!isValidSavedLists(parsedLists)) {
            throw new Error("Structura listelor salvate este invalidă.")
        }

        return {
            ...parsedLists,
            departments:
                parsedLists.departments ?? content.departments.map((department) => ({ ...department })),
            dailyVerses: parsedLists.dailyVerses ?? [],
        }
    } catch (error) {
        console.error("Nu s-au putut încărca listele pastorului.", error)
        storageError.value = "Listele salvate nu au putut fi citite. Datele nu au fost modificate."
        return null
    }
}

// Conține listele folosite de dashboard și redate în componentele copil.
const lists = ref(loadLists())

// Salvează automat modificările listelor în localStorage după fiecare actualizare reactivă.
watch(
    lists,
    (value) => {
        if (!value || storageError.value) return

        try {
            window.localStorage.setItem(storageKey, JSON.stringify(value))
        } catch (error) {
            console.error("Nu s-au putut salva listele pastorului.", error)
            storageError.value = "Modificările nu au putut fi salvate în acest browser."
        }
    },
    { deep: true },
)

// Marchează butonul selectat în panoul pastorului pentru a reflecta starea vizuală activă.
function selectButton(buttonId) {
    selectedButtonId.value = buttonId
}

// Adaugă un element nou într-o listă și îi generează un identificator unic.
function addListItem(listName, item) {
    if (!lists.value) return
    lists.value[listName].push({
        ...item,
        id: `${listName}-${window.crypto.randomUUID()}`,
    })
}

// Actualizează elementul căutat dintr-o listă, păstrându-i identificatorul existent.
function updateListItem(listName, { id, changes }) {
    if (!lists.value) return
    lists.value[listName] = lists.value[listName].map((item) =>
        item.id === id ? { ...item, ...changes, id } : item,
    )
}

// Elimină dintr-o listă elementul care are identificatorul primit.
function deleteListItem(listName, id) {
    if (!lists.value) return
    lists.value[listName] = lists.value[listName].filter((item) => item.id !== id)
}

// Adaugă versetul pentru o dată sau îl actualizează dacă pentru acea dată există deja unul.
function addDailyVerse(verse) {
    if (!lists.value) return

    const existingVerse = lists.value.dailyVerses.find((item) => item.date === verse.date)
    if (existingVerse) {
        updateListItem("dailyVerses", {
            id: existingVerse.id,
            changes: { text: verse.text, reference: verse.reference },
        })
        return
    }

    lists.value.dailyVerses.push({
        ...verse,
        id: `daily-verse-${window.crypto.randomUUID()}`,
    })
}

// Marchează revenirea la pagina principală și navighează utilizatorul către ecranul de bun venit.
function returnToWelcome() {
    selectButton("return-to-login")
    router.push("/")
}
</script>

<template>
    <!-- Structura principală a dashboardului pastorului. -->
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

                    <p
                        v-if="storageError"
                        class="rounded-xl border border-red-300 bg-red-50 p-3 text-sm text-red-800"
                        role="alert"
                    >
                        {{ storageError }}
                    </p>
                    <div
                        v-else
                        class="grid min-w-0 grid-cols-1 items-stretch gap-3 md:grid-cols-2 xl:grid-cols-6"
                    >
                        <PastorEventList
                            class="xl:col-span-2"
                            :heading="content.eventsHeading"
                            :events="lists.events"
                            :selected-id="selectedButtonId"
                            @add="addListItem('events', $event)"
                            @update="updateListItem('events', $event)"
                            @delete="deleteListItem('events', $event)"
                            @select="selectButton"
                        />
                        <PastorRecentActivity
                            class="xl:col-span-2"
                            :heading="content.activityHeading"
                            :activities="lists.activities"
                            :shortcuts="content.shortcuts"
                            :selected-id="selectedButtonId"
                            @add="addListItem('activities', $event)"
                            @update="updateListItem('activities', $event)"
                            @delete="deleteListItem('activities', $event)"
                            @select="selectButton"
                            @select-view-all="selectButton('view-all-activity')"
                        />
                        <PastorMemberList
                            class="xl:col-span-2"
                            :heading="content.membersHeading"
                            :members="lists.members"
                            :selected-id="selectedButtonId"
                            @add="addListItem('members', $event)"
                            @update="updateListItem('members', $event)"
                            @delete="deleteListItem('members', $event)"
                            @select="selectButton"
                        />
                        <PastorDepartmentList
                            class="xl:col-span-3"
                            :heading="content.departmentsHeading"
                            :departments="lists.departments"
                            :selected-id="selectedButtonId"
                            @add="addListItem('departments', $event)"
                            @update="updateListItem('departments', $event)"
                            @delete="deleteListItem('departments', $event)"
                            @select="selectButton"
                        />
                        <PastorDailyVerse
                            class="md:col-span-2 xl:col-span-3"
                            :heading="content.dailyVerseHeading"
                            :verses="lists.dailyVerses"
                            @add="addDailyVerse"
                            @update="updateListItem('dailyVerses', $event)"
                            @delete="deleteListItem('dailyVerses', $event)"
                        />
                    </div>
                </section>
            </div>
        </div>
    </main>
</template>
