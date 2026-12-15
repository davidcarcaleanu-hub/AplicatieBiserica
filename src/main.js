import "./style.css";
import "bootstrap-icons/font/bootstrap-icons.css";

import router from "./router.js";

import { createApp } from "vue";
import App from "./App.vue";

createApp(App).use(router).mount("#app");
