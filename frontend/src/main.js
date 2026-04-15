import { createApp } from 'vue'
import App from './App.vue'
import router from './router'
import i18n from './i18n'
import './assets/deliberate-theme.css'
import './shadcn.css'

const app = createApp(App)

app.use(router)
app.use(i18n)

app.mount('#app')
