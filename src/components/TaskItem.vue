<script setup>
const props = defineProps({
    task: {
        type: Object,
        required: true,
    },
    index: {
        type: Number,
        required: true,
    },
})

const emit = defineEmits(["delete"])

function deleteTask(id) {
    emit("delete", id)
}
</script>

<template>

    {{ index + 1 }}. 
    <input
        type="checkbox"
        v-model="task.done"
        class="mr-2 h-5 w-5 cursor-pointer accent-indigo-600 align-middle focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2" />
    {{ task.title }} - {{ task.id }}
    <button @click="deleteTask(task.id)" class="ml-2 rounded-lg bg-red-500 py-1 px-2 text-white">
        <span class="bi bi-trash"></span>
    </button>

</template>

<style scoped></style>