import 'element-ui/lib/theme-chalk/index.css'
import Vue from 'vue'
import App from './App.vue'
import store from './store'
import router from './router'
import i18n from './i18n'
// 개발의 용의성을 위해 권한 부분은 해제 한 상태
// import './auth'
import ElementUI from 'element-ui'
import jquery from 'jquery'
import lodash from 'lodash'
import directives from '@/directives'
// vuescroll 추가
import vuescroll from 'vuescroll/dist/vuescroll-native'
import 'vuescroll/dist/vuescroll.css'
// 로그 & 에러 관리
import logger from '@/utils/log'
// 커스텀 라이브러리
import jglib from '@/utils/jglib'
import Croppa from 'vue-croppa'
import 'vue-croppa/dist/vue-croppa.css'
// 에러 관리
// import ErrorTracer from 'error-tracer'
// vue-data-tables
// import { DataTables, DataTablesServer } from 'vue-data-tables'
// import VueDataTables from 'vue-data-tables'
// Validation 처리를 위한 전용 라이브러리
import SimpleVueValidation from 'simple-vue-validator'
import '@/utils/loading'
import '@/assets/api-progress.less'
// 금액을 input 필드에 특정 형태로 표시하기 위한 라이브러리
import VueNumeric from 'vue-numeric'
import TheMask from 'vue-the-mask'

require('vue2-animate/dist/vue2-animate.min.css')

const Validator = SimpleVueValidation.Validator

// jquery 호환 라이브러리를 위한 조치
window.$ = window.jQuery = window.jquery = jquery
// Lodash window 전체 영역 부여
window._ = lodash
// framework내 커스텀 라이브러리 셋
window.jglib = jglib
// Validation 전체 사용을 위한 전역 설정
window.Validator = Validator

let TimePicker = require('@/components/TimePicker').default

// 에러 핸들링을 위한 재 정의
// eslint-disable-next-line no-unused-vars
// let errorHandler = new ErrorTracer(function (errorItem) {
//   console.error('[UI Framework ERR]', errorItem)
// })

// element ui의 기본 locale 정보를 셋팅한다.
var elLocale = require('element-ui/lib/locale/lang/' + i18n.getInitLocale())

// 사용자 Event에 따른 Log & Error 처리 로직을 실행한다.
logger.init(Vue)

Vue.use(ElementUI, { locale: elLocale.default })
Vue.use(vuescroll)
Vue.use(directives)
// Vue.use(DataTables)
// Vue.use(DataTablesServer)
// Vue.use(VueDataTables)
Vue.use(Croppa)
Vue.use(SimpleVueValidation)
Vue.use(VueNumeric)
Vue.use(TheMask)

Vue.component('TimePicker', TimePicker)

Vue.config.productionTip = false

new Vue({
  router,
  store,
  i18n,
  render: h => h(App)
}).$mount('#app')

// 마지막에 무거운 라이브러리들을 적용
require('./lazy.js')
