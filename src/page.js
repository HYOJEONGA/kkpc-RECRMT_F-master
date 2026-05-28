import Vue from 'vue'
import App from './Page.vue'
import router from './router/page.js'
import jquery from 'jquery'
import vuescroll from 'vuescroll/dist/vuescroll-native'
import 'vuescroll/dist/vuescroll.css'

window.$ = window.jQuery = window.jquery = jquery

Vue.use(vuescroll)

Vue.config.productionTip = false

new Vue({
  router,
  render: h => h(App)
}).$mount('#app')
