import localStore from '@/utils/localStore'
import i18n from '@/i18n'

export default {
  state: {
    pcTheme: '',
    mobileTheme: '',
    locale: '',
    restrictScrollTarget: [],
    applyModalView: false
  },
  mutations: {
    SET_PC_THEME: (state, theme) => {
      state.pcTheme = theme
    },
    SET_MOBILE_THEME: (state, theme) => {
      state.mobileTheme = theme
    },
    SET_LOCALE: (state, locale) => {
      state.locale = locale
    },
    PUSH_RESTRICT_SCROLL_TARGET: (state, key) => {
      state.restrictScrollTarget.push(key)
    },
    POP_RESTRICT_SCROLL_TARGET: state => {
      state.restrictScrollTarget.pop()
    },
    CLEAR_RESTRICT_SCROLL_TARGET: state => {
      state.restrictScrollTarget = []
    },
    SET_APPLY_MODAL_VIEW: (state, flag) => {
      state.applyModalView = flag
    }
  },
  actions: {
    SetTheme({ commit }, { type, theme }) {
      if (type === 'pc') {
        commit('SET_PC_THEME', theme)
      } else if (type === 'mobile') {
        commit('SET_MOBILE_THEME', theme)
      }
    },
    SetLocale({ commit, state }, locale) {
      localStore.set('locale', locale)
      commit('SET_LOCALE', locale)
      i18n.locale = locale
    },
    PushRestrictScrollTarget({ commit }, key) {
      commit('PUSH_RESTRICT_SCROLL_TARGET', key)
    },
    PopRestrictScrollTarget({ commit }, allFlag) {
      if (allFlag) {
        commit('CLEAR_RESTRICT_SCROLL_TARGET')
      } else {
        commit('POP_RESTRICT_SCROLL_TARGET')
      }
    },
    SetApplyModalView({ commit }, flag) {
      commit('SET_APPLY_MODAL_VIEW', flag)
    }
  }
}
