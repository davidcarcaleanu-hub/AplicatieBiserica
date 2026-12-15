<script setup>
import { ref } from "vue"
import TaskItem from "../components/TaskItem.vue"

const newTask = ref("")
// const addTaskToList = () => {}
function addTaskToList() {
    tasks.value.push({
        id: tasks.value[tasks.value.length - 1].id + 1,
        title: newTask.value,
        done: false,
    })
    newTask.value = ""
}

function deleteTask(id) {
    tasks.value = tasks.value.filter((task) => task.id !== id)
}

const tasks = ref([
    { id: 111, title: "Instalează Docker", done: true },
    { id: 112, title: "Fă Task List în Vue", done: false },
    { id: 113, title: "Pregătește Status 1", done: false },
])
</script>

<template>
    <div>
        <div class="text-center">
            <h2 class="text-xl font-bold">Task List</h2>
        </div>

        <input type="text" v-model="newTask" @keyup.escape="newTask = ''" @keyup.enter="addTaskToList"
            placeholder="Adaugă un task" class="mt-2 w-full rounded-lg border px-3 py-2" />

        <button @click="addTaskToList" class="mt-2 w-full rounded-lg bg-brand py-2 font-semibold text-white">
            Adaugă task
        </button>

        <ul>
            <li v-for="(task, index) of tasks" :key="task.id">
                <TaskItem :task="task" :index="index" @delete="deleteTask" />
            </li>
        </ul>


        <button @click="isAuthenticate = false" class="w-full rounded-lg bg-brand py-2 font-semibold text-white">
            Iesire
        </button>
    </div>
</template>

<style scoped></style>