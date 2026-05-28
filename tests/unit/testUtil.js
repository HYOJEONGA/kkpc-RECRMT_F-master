import Vue from 'vue'
import VueI18n from 'vue-i18n'
import jquery from 'jquery'
import vuescroll from 'vuescroll/dist/vuescroll-native'
import HighchartsVue from 'highcharts-vue'
import Highcharts from 'highcharts'
import HighchartsMore from 'highcharts/highcharts-more'
import solidGauge from 'highcharts/modules/solid-gauge'
import lodash from 'lodash'
import ElementUI from 'element-ui'

HighchartsMore(Highcharts)
solidGauge(Highcharts)

window._ = lodash
window.$ = window.jQuery = window.jquery = jquery

Vue.use(VueI18n)
Vue.use(HighchartsVue, { Highcharts })
Vue.use(ElementUI)
Vue.use(vuescroll)

module.exports = {
  // 렌더링된 Vue 인스턴스를 반환하는 함수
  getRenderedComponent(Component, propsData) {
    const Constructor = Vue.extend(Component)
    return new Constructor()
  }
}
