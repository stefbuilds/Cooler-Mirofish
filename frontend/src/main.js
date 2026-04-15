import { createApp } from 'vue'
import App from './App.vue'
import router from './router'
import './assets/deliberate-theme.css'
import './shadcn.css'

const app = createApp(App)

app.use(router)

app.mount('#app')
