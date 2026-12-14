import { createApp } from 'vue'
import App from './App.vue'
import { library } from '@fortawesome/fontawesome-svg-core'
import { faSmile, faGrinHearts, faAngry,
  faBars, faPlay, faCog, faChartBar, faQuestionCircle, faTrash,
  faBullseye, faMousePointer, faLightbulb, faTrophy}
  from '@fortawesome/free-solid-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/vue-fontawesome'

library.add(faSmile, faGrinHearts, faAngry,
  faBars, faPlay, faCog, faChartBar, faQuestionCircle, faTrash,
  faBullseye, faMousePointer, faLightbulb, faTrophy);

const app = createApp(App);
app.component('font-awesome-icon', FontAwesomeIcon);
app.mount('#app');
