  const routes = [
    {
      path: '/',
      component: () => import('layouts/MainLayout.vue'),
      children: [
        { path: '', component: () => import('pages/IndexPage.vue') },
        { path: 'login', component: () => import('pages/LoginPage.vue') },
        { path: 'signup', component: () => import('pages/SignupPage.vue') },
      ],
      meta: { auth: false }, // یعنی یہ صفحات authentication کے بغیر accessible ہیں۔
    },
    {
      path: "/dashboard",
      component: () => import("layouts/DashboardLayout.vue"),
      children: [
        { path: "record", component: () => import("pages/LogoutPage.vue") },
        { path: "/dashboard/notes", component: () => import("pages/NotesPage.vue") },
        { path: "/dashboard/edit:id", component: () => import("pages/EditPage.vue") },
      ],
      meta: { auth: true }, // This route requires authentication
      //یعنی ان pages کو access کرنے کے لیے authentication ضروری ہے۔
    },

    // Always leave this as last one,
    // but you can also remove it
    {
      path: '/:catchAll(.*)*',
      component: () => import('pages/ErrorNotFound.vue')
    }
  ]

  export default routes
