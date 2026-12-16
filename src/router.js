import { createRouter, createWebHashHistory } from "vue-router";
import LoginView from "./views/LoginView.vue";
import TaskView from "./views/TaskView.vue";
import VizitatorView from "./views/VizitatorView.vue";

const router = createRouter({
  history: createWebHashHistory(),
  routes: [
    { path: "/", component: LoginView },
    { path: "/visitor", component: VizitatorView },
    { path: "/tasks", component: TaskView },
  ],
});

export default router;
