<script setup>
import { ref } from "vue"

// Primește titlul, membrii și elementul selectat din dashboard.
const props = defineProps({
    heading: {
        type: String,
        required: true,
    },
    members: {
        type: Array,
        required: true,
    },
    selectedId: {
        type: String,
        default: "",
    },
})

// Declara operațiile de adăugare, editare, ștergere și selectare ale membrilor.
const emit = defineEmits(["add", "update", "delete", "select"])

// Controlează vizibilitatea formularului de membru.
const formOpen = ref(false)
// Reține identificatorul membrului aflat în editare.
const editingId = ref("")
// Păstrează numele introdus în formular.
const draftName = ref("")

// Pregătește formularul pentru adăugarea unui membru nou.
function startAdd() {
    editingId.value = ""
    draftName.value = ""
    formOpen.value = true
}

// Încarcă numele membrului selectat în formular pentru editare.
function startEdit(member) {
    editingId.value = member.id
    draftName.value = member.name
    formOpen.value = true
}

// Validează numele și emite adăugarea sau actualizarea membrului.
function saveMember() {
    const name = draftName.value.trim()
    if (!name) return

    if (editingId.value) {
        emit("update", { id: editingId.value, changes: { name } })
    } else {
        emit("add", { name })
    }

    formOpen.value = false
    editingId.value = ""
    draftName.value = ""
}
</script>

<template>
    <!-- Secțiunea pentru afișarea și gestionarea membrilor. -->
    <section
        class="flex min-w-0 flex-col rounded-[25px] border-2 border-[#eee4d8] bg-[#fffdfa] p-3 sm:p-4"
        aria-labelledby="pastor-members-heading"
    >
        <div class="mb-2 flex flex-wrap items-center justify-between gap-2">
            <h2
                id="pastor-members-heading"
                class="m-0 border-l-[3px] border-[#c99b54] pl-2.5 text-[17px]"
            >
                {{ props.heading }}
            </h2>
            <button
                class="rounded-md border border-[#d8c6ad] px-2 py-1 text-[11px] text-[#77562e] hover:bg-[#f3e5ce]"
                type="button"
                @click="startAdd"
            >
                Adaugă membru
            </button>
        </div>

        <form
            v-if="formOpen"
            class="mb-3 grid gap-2 rounded-xl bg-[#f8eee2] p-2 text-[11px]"
            @submit.prevent="saveMember"
        >
            <label class="grid gap-1">
                Nume membru
                <input v-model.trim="draftName" class="min-w-0 rounded border px-2 py-1" required />
            </label>
            <div class="flex justify-end gap-2">
                <button class="rounded px-2 py-1 text-[#77562e]" type="button" @click="formOpen = false">
                    Anulează
                </button>
                <button class="rounded bg-[#c99b54] px-2 py-1 text-white" type="submit">
                    Salvează membrul
                </button>
            </div>
        </form>

        <ul class="mb-0 mt-0 grid gap-2 p-0">
            <li
                v-for="member in props.members"
                :key="member.id"
                class="flex min-w-0 items-center gap-2 rounded-lg border border-transparent p-1"
                :class="props.selectedId === member.id ? 'border-[#a87942] bg-[#f8eee2]' : ''"
            >
                <button
                    class="grid size-8 shrink-0 place-items-center rounded-full bg-[#f3e5ce] text-[11px] text-[#77562e]"
                    type="button"
                    :aria-pressed="props.selectedId === member.id"
                    :aria-label="`Selectează ${member.name}`"
                    @click="emit('select', member.id)"
                >
                    {{ member.name.slice(0, 1).toUpperCase() }}
                </button>
                <span class="min-w-0 flex-1 break-words text-[12px]">{{ member.name }}</span>
                <button
                    class="text-[10px] text-[#77562e] underline"
                    type="button"
                    :aria-label="`Editează ${member.name}`"
                    @click="startEdit(member)"
                >
                    Editează
                </button>
                <button
                    class="text-[10px] text-red-700 underline"
                    type="button"
                    :aria-label="`Șterge ${member.name}`"
                    @click="emit('delete', member.id)"
                >
                    Șterge
                </button>
            </li>
        </ul>
    </section>
</template>
