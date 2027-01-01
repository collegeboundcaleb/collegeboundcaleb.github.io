import { createApp } from 'vue'
import '@fontsource-variable/fraunces/opsz.css'
import '@fontsource-variable/fraunces/opsz-italic.css'
import '@fontsource-variable/source-sans-3'
import './styles/base.css'
import App from './App.vue'
import { reveal } from './reveal'

createApp(App).directive('reveal', reveal).mount('#app')

// The sections don't exist until Vue mounts, so links like /#contact need a manual scroll
if (location.hash) {
  document.getElementById(location.hash.slice(1))?.scrollIntoView()
}
