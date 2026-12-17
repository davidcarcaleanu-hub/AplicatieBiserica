<script setup>
import { computed, ref, watch } from "vue"

// Primește conținutul afișat, versetele și notificările disponibile pentru componentă.
const props = defineProps({
    heading: {
        type: String,
        required: true,
    },
    verses: {
        type: Array,
        required: true,
    },
})

// Declarați evenimentele pe care această componentă le poate transmite către dashboard.
const emit = defineEmits(["add", "update", "delete"])

// Calculează data curentă în formatul folosit de câmpurile și listele de versete.
function todayDate() {
    const today = new Date()
    const year = today.getFullYear()
    const month = String(today.getMonth() + 1).padStart(2, "0")
    const day = String(today.getDate()).padStart(2, "0")
    return `${year}-${month}-${day}`
}

// Creează un obiect gol folosit pentru câmpurile formularului de verset.
function emptyDraft() {
    return { text: "", reference: "" }
}

// Păstrează data aleasă de utilizator.
const selectedDate = ref(todayDate())
// Controlează vizibilitatea formularului de verset.
const formOpen = ref(false)
// Reține versetul aflat în editare.
const editingId = ref("")
// Păstrează valorile introduse în formular.
const draft = ref(emptyDraft())
// Reține eroarea de validare afișată utilizatorului.
const formError = ref("")
// Construiește referința reactivă către versetul corespunzător datei selectate.
const currentVerse = computed(() =>
    props.verses.find((verse) => verse.date === selectedDate.value),
)

// Resetează formularul atunci când utilizatorul schimbă data versetului.
watch(selectedDate, () => {
    formOpen.value = false
    editingId.value = ""
    draft.value = emptyDraft()
    formError.value = ""
})

// Pregătește formularul pentru adăugarea unui verset nou.
function startAdd() {
    editingId.value = ""
    draft.value = emptyDraft()
    formError.value = ""
    formOpen.value = true
}

// Încarcă versetul pentru data selectată în formular pentru editare.
function startEdit() {
    if (!currentVerse.value) return
    editingId.value = currentVerse.value.id
    formError.value = ""
    draft.value = {
        text: currentVerse.value.text,
        reference: currentVerse.value.reference,
    }
    formOpen.value = true
}

// Validează versetul și emite adăugarea sau actualizarea lui.
function saveVerse() {
    if (!selectedDate.value) {
        formError.value = "Selectează data versetului."
        return
    }

    const verse = {
        date: selectedDate.value,
        text: draft.value.text.trim(),
        reference: draft.value.reference.trim(),
    }

    if (editingId.value) {
        emit("update", {
            id: editingId.value,
            changes: { text: verse.text, reference: verse.reference },
        })
    } else {
        emit("add", verse)
    }

    formOpen.value = false
    editingId.value = ""
    draft.value = emptyDraft()
    formError.value = ""
}

// Închide formularul și resetează toate valorile temporare.
function cancelForm() {
    formOpen.value = false
    editingId.value = ""
    draft.value = emptyDraft()
    formError.value = ""
}
</script>

<template>
    <!-- Secțiunea de gestionare a versetului zilnic. -->
    <section
        class="flex min-w-0 flex-col rounded-[25px] border-2 border-[#eee4d8] bg-[#f8eee2] p-4 sm:p-5"
        aria-labelledby="pastor-daily-verse-heading"
    >
        <h2
            id="pastor-daily-verse-heading"
            class="m-0 border-l-[3px] border-[#c99b54] pl-2.5 text-[17px]"
        >
            {{ props.heading }}
        </h2>
        <label class="mt-3 grid gap-1 text-[11px]">
            Data versetului
            <input
                v-model="selectedDate"
                class="w-full rounded-lg border border-[#e7ded2] bg-white px-3 py-2 text-[13px]"
                type="date"
                required
            />
        </label>
        <p v-if="formError" class="mb-0 mt-2 text-[11px] text-red-700" role="alert">
            {{ formError }}
        </p>

        <div v-if="currentVerse" class="mt-3 flex flex-1 flex-col rounded-xl bg-[#fffdfa] p-4">
            <p class="m-0 text-[15px] italic leading-relaxed text-[#24414b]">
                {{ currentVerse.text }}
            </p>
            <cite class="mt-3 self-end text-[12px] not-italic text-[#77562e]">
                {{ currentVerse.reference }}
            </cite>
            <div class="mt-3 flex justify-end gap-3 text-[11px]">
                <button class="text-[#77562e] underline" type="button" @click="startEdit">
                    Editează versetul
                </button>
                <button
                    class="text-red-700 underline"
                    type="button"
                    @click="emit('delete', currentVerse.id)"
                >
                    Șterge versetul
                </button>
            </div>
        </div>
        <p v-else class="mt-3 rounded-xl bg-[#fffdfa] p-4 text-[13px] text-[#61757a]">
            Nu există încă un verset pentru această zi.
        </p>

        <button
            v-if="!currentVerse && !formOpen"
            class="mt-3 self-start rounded-md border border-[#d8c6ad] px-3 py-1.5 text-[11px] text-[#77562e] hover:bg-[#fffdfa]"
            type="button"
            :disabled="!selectedDate"
            @click="startAdd"
        >
            Adaugă versetul pentru această zi
        </button>

        <form
            v-if="formOpen"
            class="mt-3 grid gap-2 rounded-xl bg-[#fffdfa] p-3 text-[11px]"
            @submit.prevent="saveVerse"
        >
            <label class="grid gap-1">
                Text verset
                <textarea
                    v-model.trim="draft.text"
                    class="min-w-0 rounded border px-2 py-1.5 text-[13px]"
                    rows="3"
                    required
                ></textarea>
            </label>
            <label class="grid gap-1">
                Referință
                <input
                    v-model.trim="draft.reference"
                    class="min-w-0 rounded border px-2 py-1.5 text-[13px]"
                    required
                />
            </label>
            <div class="flex justify-end gap-2">
                <button class="rounded px-2 py-1 text-[#77562e]" type="button" @click="cancelForm">
                    Anulează
                </button>
                <button class="rounded bg-[#c99b54] px-2 py-1 text-white" type="submit">
                    Salvează versetul
                </button>
            </div>
        </form>
    </section>
</template>
