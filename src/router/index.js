// import { route } from 'quasar/wrappers'
// import { createRouter, createMemoryHistory, createWebHistory, createWebHashHistory } from 'vue-router'
// import routes from './routes'

// /*
//  * If not building with SSR mode, you can
//  * directly export the Router instantiation;
//  *
//  * The function below can be async too; either use
//  * async/await or return a Promise which resolves
//  * with the Router instance.
//  */

// export default route(function (/* { store, ssrContext } */) {
//   const createHistory = process.env.SERVER
//     ? createMemoryHistory
//     : (process.env.VUE_ROUTER_MODE === 'history' ? createWebHistory : createWebHashHistory)

//   const Router = createRouter({
//     scrollBehavior: () => ({ left: 0, top: 0 }),
//     routes,

//     // Leave this as is and make changes in quasar.conf.js instead!
//     // quasar.conf.js -> build -> vueRouterMode
//     // quasar.conf.js -> build -> publicPath
//     history: createHistory(process.env.VUE_ROUTER_BASE)
//   })

//   return Router
// })
import { route } from "quasar/wrappers";
import { createRouter, createWebHistory } from "vue-router";
import routes from "./routes";
import { LocalStorage } from "quasar";

export default route(function () {
  const Router = createRouter({
    scrollBehavior: () => ({ left: 0, top: 0 }),
    routes,
    history: createWebHistory(process.env.VUE_ROUTER_BASE),
  });

  Router.beforeEach((to, from, next) => {
    const isAuthenticated = LocalStorage.getItem("token") !== null; // Check for auth token

    // Define public routes that don't require authentication
    const publicRoutes = ["/", "/signup","/login"];

    // If the user is not authenticated and trying to access a protected route
    if (to.meta.auth && !isAuthenticated) {
      console.log("Redirecting to login because user is not authenticated.");
      next({
        path: "/", // Redirect to login page
        replace: true,
        query: { redirect: to.fullPath }, // Preserve the original destination
      });
    } else if (isAuthenticated && publicRoutes.includes(to.path)) {
      // If the user is authenticated and trying to access login/sign-up, redirect to the dashboard
      next({ path: "/dashboard", replace: true });
    } else {
      next(); // Allow access to the requested route
    }
  });

  return Router;
});