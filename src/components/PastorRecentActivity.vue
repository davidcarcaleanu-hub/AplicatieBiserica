<script setup>
import { ref } from "vue"

const props = defineProps({
    heading: {
        type: String,
        required: true,
    },
    activities: {
        type: Array,
        required: true,
    },
    shortcuts: {
        type: Array,
        required: true,
    },
    selectedId: {
        type: String,
        default: "",
    },
})

const emit = defineEmits(["add", "update", "delete", "select", "select-view-all"])

const formOpen = ref(false)
const editingId = ref("")
const draft = ref(emptyActivity())

function emptyActivity() {
    return { text: "", time: "" }
}

function startAdd() {
    editingId.value = ""
    draft.value = emptyActivity()
    formOpen.value = true
}

function startEdit(activity) {
    editingId.value = activity.id
    draft.value = { text: activity.text, time: activity.time }
    formOpen.value = true
}

function saveActivity() {
    if (editingId.value) {
        emit("update", { id: editingId.value, changes: { ...draft.value } })
    } else {
        emit("add", { ...draft.value })
    }

    formOpen.value = false
    editingId.value = ""
    draft.value = emptyActivity()
}
</script>

<template>
    <section
        class="flex min-w-0 flex-col rounded-[25px] border-2 border-[#eee4d8] bg-[#fffdfa] p-3 sm:p-4"
        aria-labelledby="pastor-activity-heading"
    >
        <div class="mb-2 flex flex-wrap items-center justify-between gap-2">
            <h2
                id="pastor-activity-heading"
                class="m-0 border-l-[3px] border-[#c99b54] pl-2.5 text-[17px]"
            >
                {{ props.heading }}
            </h2>
            <button
                class="cursor-pointer whitespace-nowrap rounded-md border-2 px-1 py-1 text-[9px] text-[#a87942] transition-colors hover:bg-[#c08e4b] active:bg-[#b17a2b]"
                :class="
                    props.selectedId === 'view-all-activity'
                        ? 'border-[#a87942] bg-[#edca93]'
                        : 'border-transparent bg-transparent'
                "
                :aria-pressed="props.selectedId === 'view-all-activity'"
                type="button"
                @click="emit('select-view-all')"
            >
                Vezi toate →
            </button>
        </div>

        <button
            class="mb-2 self-start rounded-md border border-[#d8c6ad] px-2 py-1 text-[11px] text-[#77562e] hover:bg-[#f3e5ce]"
            type="button"
            @click="startAdd"
        >
            Adaugă activitate
        </button>

        <form
            v-if="formOpen"
            class="mb-3 grid gap-2 rounded-xl bg-[#f8eee2] p-2 text-[11px]"
            @submit.prevent="saveActivity"
        >
            <label class="grid gap-1">
                Activitate
                <input v-model.trim="draft.text" class="min-w-0 rounded border px-2 py-1" required />
            </label>
            <label class="grid gap-1">
                Timp
                <input v-model.trim="draft.time" class="min-w-0 rounded border px-2 py-1" required />
            </label>
            <div class="flex justify-end gap-2">
                <button class="rounded px-2 py-1 text-[#77562e]" type="button" @click="formOpen = false">
                    Anulează
                </button>
                <button class="rounded bg-[#c99b54] px-2 py-1 text-white" type="submit">
                    Salvează activitatea
                </button>
            </div>
        </form>

        <ul class="mb-0 mt-0 grid gap-2 p-0">
            <li
                v-for="activity in props.activities"
                :key="activity.id"
                class="flex min-w-0 items-start justify-between gap-2 rounded-lg border border-transparent p-1 text-[11px]"
                :class="props.selectedId === activity.id ? 'border-[#a87942] bg-[#f8eee2]' : ''"
            >
                <button
                    class="flex min-w-0 cursor-pointer items-start gap-2 text-left"
                    type="button"
                    :aria-pressed="props.selectedId === activity.id"
                    @click="emit('select', activity.id)"
                >
                    <i class="bi bi-circle-fill mt-1 text-[8px] text-[#24414b]" aria-hidden="true"></i>
                    <span class="break-words">{{ activity.text }}</span>
                </button>
                <div class="flex shrink-0 flex-col items-end gap-1">
                    <span class="text-[9px] text-[#7b8587]">{{ activity.time }}</span>
                    <button class="text-[10px] text-[#77562e] underline" type="button" @click="startEdit(activity)">
                        Editează
                    </button>
                    <button
                        class="text-[10px] text-red-700 underline"
                        type="button"
                        :aria-label="`Șterge activitatea ${activity.text}`"
                        @click="emit('delete', activity.id)"
                    >
                        Șterge
                    </button>
                </div>
            </li>
        </ul>

        <div class="mt-auto grid grid-cols-2 gap-1.5 pt-3">
            <button
                v-for="shortcut in props.shortcuts"
                :key="shortcut.id"
                class="flex min-h-9 cursor-pointer flex-col items-center justify-center gap-0.5 rounded-lg border-2 bg-transparent px-1 py-1 text-center text-[10px] leading-tight transition-colors hover:bg-[#c08e4b] active:bg-[#b17a2b]"
                :class="
                    props.selectedId === `shortcut-${shortcut.id}`
                        ? 'border-[#a87942] bg-[#edca93]'
                        : 'border-transparent'
                "
                :aria-pressed="props.selectedId === `shortcut-${shortcut.id}`"
                type="button"
                @click="emit('select', `shortcut-${shortcut.id}`)"
            >
                <i class="bi text-[15px]" :class="shortcut.icon" aria-hidden="true"></i>
                {{ shortcut.label }}
            </button>
        </div>
    </section>
</template>
