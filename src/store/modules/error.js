import EventBus from '@/utils/eventBus'

export default {
  state: {
    showConfirm: false,
    confirmMsg: '',
    showErrConfirm: false,
    msgList: [],
    summary: {}
  },
  mutations: {
    CLEAR_MSG_LIST: state => {
      state.msgList = []
    },
    CLEAR_SUMMARY: state => {
      state.summary = {}
    },
    SET_SHOW_CONFIRM: (state, showConfirm) => {
      state.showConfirm = showConfirm
    },
    SET_SHOW_CONFIRM_MSG: (state, confirmMsg) => {
      state.confirmMsg = confirmMsg
    },
    SET_SHOW_ERR_CONFIRM: (state, showErrConfirm) => {
      state.showErrConfirm = showErrConfirm
    },
    PUSH_MSG: (state, msg) => {
      state.msgList.push(msg)
    },
    SET_SUMMARY: (state, status) => {
      if (state.summary[status]) {
        state.summary[status]++
      } else {
        state.summary[status] = 1
      }
    }
  },
  actions: {
    ShowConfirm({ commit }, msg) {
      return new Promise((resolve, reject) => {
        commit('SET_SHOW_CONFIRM_MSG', msg)
        commit('SET_SHOW_CONFIRM', true)
        EventBus.$once('close-confirm', ok => {
          if (ok) {
            resolve()
          } else {
            reject(new Error())
          }
        })
      })
    },
    CloseConfirm({ commit }) {
      commit('SET_SHOW_CONFIRM_MSG', '')
      commit('SET_SHOW_CONFIRM', false)
    },
    CloseErrorConfirm({ commit }) {
      commit('CLEAR_MSG_LIST')
      commit('CLEAR_SUMMARY')
      commit('SET_SHOW_ERR_CONFIRM', false)
    },
    ShowErrorConfirm({ commit }) {
      commit('SET_SHOW_ERR_CONFIRM', true)
    },
    SetErrorMsg({ commit }, { msg, status }) {
      if (!msg || !status) return
      commit('PUSH_MSG', msg)
      commit('SET_SUMMARY', status)
    }
  }
}
