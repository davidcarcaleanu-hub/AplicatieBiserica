import { createRouter, createWebHashHistory } from "vue-router";
import LoginView from "./views/LoginView.vue";
import TaskView from "./views/TaskView.vue";

const router = createRouter({
  history: createWebHashHistory(),
  routes: [
    { path: "/", component: LoginView },
    { path: "/tasks", component: TaskView },
  ],
});

export default router;
