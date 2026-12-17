<script setup>
import { ref } from "vue"

// Primește titlul, evenimentele și elementul selectat din dashboard.
const props = defineProps({
    heading: {
        type: String,
        required: true,
    },
    events: {
        type: Array,
        required: true,
    },
    selectedId: {
        type: String,
        default: "",
    },
})

// Declara operațiile de adăugare, editare, ștergere și selectare ale evenimentelor.
const emit = defineEmits(["add", "update", "delete", "select"])

// Controlează vizibilitatea formularului de eveniment.
const formOpen = ref(false)
// Reține identificatorul evenimentului aflat în editare.
const editingId = ref("")
// Păstrează valorile introduse în formularul evenimentului.
const draft = ref(emptyEvent())

// Creează un obiect gol folosit pentru inițializarea formularului de eveniment.
function emptyEvent() {
    return { title: "", day: "", month: "", time: "", location: "" }
}

// Pregătește formularul pentru adăugarea unui eveniment nou.
function startAdd() {
    editingId.value = ""
    draft.value = emptyEvent()
    formOpen.value = true
}

// Încarcă datele evenimentului selectat în formular pentru editare.
function startEdit(event) {
    editingId.value = event.id
    draft.value = {
        title: event.title,
        day: event.day,
        month: event.month,
        time: event.time,
        location: event.location,
    }
    formOpen.value = true
}

// Emite adăugarea sau actualizarea evenimentului și închide formularul după salvare.
function saveEvent() {
    if (editingId.value) {
        emit("update", { id: editingId.value, changes: { ...draft.value } })
    } else {
        emit("add", { ...draft.value })
    }

    formOpen.value = false
    editingId.value = ""
    draft.value = emptyEvent()
}
</script>

<template>
    <!-- Secțiunea pentru afișarea și gestionarea evenimentelor. -->
    <section
        class="flex min-w-0 flex-col rounded-[25px] border-2 border-[#eee4d8] bg-[#fffdfa] p-3 sm:p-4"
        aria-labelledby="pastor-events-heading"
    >
        <div class="mb-2 flex flex-wrap items-center justify-between gap-2">
            <h2
                id="pastor-events-heading"
                class="m-0 border-l-[3px] border-[#c99b54] pl-2.5 text-[17px]"
            >
                {{ props.heading }}
            </h2>
            <button
                class="rounded-md border border-[#d8c6ad] px-2 py-1 text-[11px] text-[#77562e] hover:bg-[#f3e5ce]"
                type="button"
                @click="startAdd"
            >
                Adaugă eveniment
            </button>
        </div>

        <form
            v-if="formOpen"
            class="mb-3 grid grid-cols-2 gap-2 rounded-xl bg-[#f8eee2] p-2 text-[11px]"
            @submit.prevent="saveEvent"
        >
            <label class="col-span-2 grid gap-1">
                Titlu eveniment
                <input v-model.trim="draft.title" class="min-w-0 rounded border px-2 py-1" required />
            </label>
            <label class="grid gap-1">
                Zi
                <input v-model.trim="draft.day" class="min-w-0 rounded border px-2 py-1" required />
            </label>
            <label class="grid gap-1">
                Lună
                <input v-model.trim="draft.month" class="min-w-0 rounded border px-2 py-1" required />
            </label>
            <label class="grid gap-1">
                Oră
                <input v-model.trim="draft.time" class="min-w-0 rounded border px-2 py-1" required />
            </label>
            <label class="grid gap-1">
                Locație
                <input v-model.trim="draft.location" class="min-w-0 rounded border px-2 py-1" required />
            </label>
            <div class="col-span-2 flex justify-end gap-2">
                <button class="rounded px-2 py-1 text-[#77562e]" type="button" @click="formOpen = false">
                    Anulează
                </button>
                <button class="rounded bg-[#c99b54] px-2 py-1 text-white" type="submit">
                    Salvează evenimentul
                </button>
            </div>
        </form>

        <div class="grid gap-2">
            <article
                v-for="event in props.events"
                :key="event.id"
                class="flex min-w-0 items-center gap-2 rounded-xl border border-transparent p-1"
                :class="props.selectedId === event.id ? 'border-[#a87942] bg-[#f8eee2]' : ''"
            >
                <div
                    class="flex min-h-[52px] min-w-[46px] flex-col items-center justify-center rounded-lg bg-[#f3e5ce] text-center"
                >
                    <span class="text-[18px] leading-none">{{ event.day }}</span>
                    <span class="mt-1 text-[9px]">{{ event.month }}</span>
                </div>
                <div class="min-w-0 flex-1">
                    <button
                        class="block max-w-full cursor-pointer break-words text-left text-[13px]"
                        type="button"
                        :aria-pressed="props.selectedId === event.id"
                        @click="emit('select', event.id)"
                    >
                        {{ event.title }}
                    </button>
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
                    <div class="mt-1 flex gap-2 text-[10px]">
                        <button class="text-[#77562e] underline" type="button" @click="startEdit(event)">
                            Editează {{ event.title }}
                        </button>
                        <button class="text-red-700 underline" type="button" @click="emit('delete', event.id)">
                            Șterge {{ event.title }}
                        </button>
                    </div>
                </div>
            </article>
        </div>
    </section>
</template>
