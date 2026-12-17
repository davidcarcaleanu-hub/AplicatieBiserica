<script setup>
import { ref } from "vue"

// Primește titlul, departamentele și elementul selectat din dashboard.
const props = defineProps({
    heading: {
        type: String,
        required: true,
    },
    departments: {
        type: Array,
        required: true,
    },
    selectedId: {
        type: String,
        default: "",
    },
})

// Declara operațiile de adăugare, editare, ștergere și selectare ale departamentelor.
const emit = defineEmits(["add", "update", "delete", "select"])

// Controlează vizibilitatea formularului de departament.
const formOpen = ref(false)
// Reține identificatorul departamentului aflat în editare.
const editingId = ref("")
// Păstrează numele introdus în formular.
const draftName = ref("")

// Pregătește formularul pentru adăugarea unui departament nou.
function startAdd() {
    editingId.value = ""
    draftName.value = ""
    formOpen.value = true
}

// Încarcă numele departamentului selectat în formular pentru editare.
function startEdit(department) {
    editingId.value = department.id
    draftName.value = department.name
    formOpen.value = true
}

// Validează numele și emite adăugarea sau actualizarea departamentului.
function saveDepartment() {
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
    <!-- Secțiunea pentru afișarea și gestionarea departamentelor. -->
    <section
        class="flex min-w-0 flex-col rounded-[25px] border-2 border-[#eee4d8] bg-[#fffdfa] p-3 sm:p-4"
        aria-labelledby="pastor-departments-heading"
    >
        <div class="mb-2 flex flex-wrap items-center justify-between gap-2">
            <h2
                id="pastor-departments-heading"
                class="m-0 border-l-[3px] border-[#c99b54] pl-2.5 text-[17px]"
            >
                {{ props.heading }}
            </h2>
            <button
                class="rounded-md border border-[#d8c6ad] px-2 py-1 text-[11px] text-[#77562e] hover:bg-[#f3e5ce]"
                type="button"
                @click="startAdd"
            >
                Adaugă departament
            </button>
        </div>

        <form
            v-if="formOpen"
            class="mb-3 grid gap-2 rounded-xl bg-[#f8eee2] p-2 text-[11px]"
            @submit.prevent="saveDepartment"
        >
            <label class="grid gap-1">
                Nume departament
                <input v-model.trim="draftName" class="min-w-0 rounded border px-2 py-1" required />
            </label>
            <div class="flex justify-end gap-2">
                <button class="rounded px-2 py-1 text-[#77562e]" type="button" @click="formOpen = false">
                    Anulează
                </button>
                <button class="rounded bg-[#c99b54] px-2 py-1 text-white" type="submit">
                    Salvează departamentul
                </button>
            </div>
        </form>

        <ul class="mb-0 mt-0 grid gap-2 p-0">
            <li
                v-for="department in props.departments" 
                :key="department.id"
                class="flex min-w-0 items-center gap-2 rounded-lg border border-transparent p-1"
                :class="props.selectedId === department.id ? 'border-[#a87942] bg-[#f8eee2]' : ''"
            >
                <button
                    class="grid size-8 shrink-0 place-items-center rounded-full bg-[#f3e5ce] text-[14px] text-[#77562e]"
                    type="button"
                    :aria-pressed="props.selectedId === department.id"
                    :aria-label="`Selectează departamentul ${department.name}`"
                    @click="emit('select', department.id)"
                >
                    <i class="bi bi-diagram-3" aria-hidden="true"></i>
                </button>
                <span class="min-w-0 flex-1 break-words text-[12px]">{{ department.name }}</span>
                <button
                    class="text-[10px] text-[#77562e] underline"
                    type="button"
                    :aria-label="`Editează departamentul ${department.name}`"
                    @click="startEdit(department)"
                >
                    Editează
                </button>
                <button
                    class="text-[10px] text-red-700 underline"
                    type="button"
                    :aria-label="`Șterge departamentul ${department.name}`"
                    @click="emit('delete', department.id)"
                >
                    Șterge
                </button>
            </li>
        </ul>
    </section>
</template>
