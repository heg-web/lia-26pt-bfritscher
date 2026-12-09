import { createRouter, createWebHashHistory } from "vue-router";

import AboutView from "../views/AboutView.vue";
import HomeView from "../views/HomeView.vue";
import DetailsView from "../views/DetailsView.vue";

const routes = [
  { path: "/", component: HomeView },
  { path: "/apropos", component: AboutView },
  { path: "/item/:id", component: DetailsView }
];

const router = createRouter({
  history: createWebHashHistory(import.meta.env.BASE_URL),
  routes,
});

export default router;
