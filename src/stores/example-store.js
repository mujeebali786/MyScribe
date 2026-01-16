// import { defineStore } from 'pinia';

// export const useCounterStore = defineStore('counter', {
//   state: () => ({
//     counter: 0,
//   }),
//   getters: {
//     doubleCount: (state) => state.counter * 2,
//   },
//   actions: {
//     increment() {
//       this.counter++;
//     },
//   },
// });
import { defineStore } from "pinia";
import { LocalStorage } from "quasar";

export const useAuthStore = defineStore("auth", {
  state: () => ({
    authToken: LocalStorage.getItem("authToken") ?? null,
    authUserName: LocalStorage.getItem("authUserName") ?? null,  // Store the username too
  }),

  actions: {
    setAuthUserData(data) {
      if (data.authToken) {
        LocalStorage.set("authToken", data.authToken);
        this.authToken = data.authToken;
      }
      if (data.authUserName) {
        LocalStorage.set("authUserName", data.authUserName);
        this.authUserName = data.authUserName;
      }
    },

    removeAuthUserData() {
      LocalStorage.remove("authToken");
      LocalStorage.remove("authUserName");  // Remove username as well
      this.authToken = null;
      this.authUserName = null;
    },

    isAuthenticated() {
      return this.authToken !== null;
    }
  },
});
// authHeader.js
export function getAuthHeaders() {
  const token = localStorage.getItem('token');
  
  return token ? { 'Authorization': `Bearer ${token}` } : {};
}