import Login from "./components/Login.vue"
import AddContact from "./components/AddContact.vue"
import EditContact from "./components/EditContact.vue"
import Home from "./components/Home.vue"
import { createRouter, createWebHistory } from "vue-router"

const routes = [
    {
        name: 'Login',
        path: '/',
        component: Login
    },
    {
        name: 'AddContact',
        path: '/create-contact',
        component: AddContact
    },
    {
        name: 'EditContact',
        path: '/contact/:id?',
        component: EditContact
    },
    {
        name: 'Home',
        path: '/home',
        component: Home
    }
];

const router = createRouter({
    history: createWebHistory(),
    routes
});

export default router;