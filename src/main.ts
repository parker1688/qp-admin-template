import { createApp } from 'vue'
import App from './App.vue'
import install from './install'
import './permission'
import './styles/index.scss'
import 'virtual:svg-icons-register'
import i18n from "@/locales/index";
const app = createApp(App)
app.use(install)
app.use(i18n)
app.mount('#app')
