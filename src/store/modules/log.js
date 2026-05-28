import { getAgentType } from '@/utils/check'
import store from '@/store'

export default {
  state: {
    path: '',
    name: '',
    fullPath: '',
    agentType: '',
    // path 기반으로 menu 정보를 가져와 반영한다.
    // 이때, ID 값을 셋팅한다. 값이 없을 경우, 화면(프로그램) name 값이 들어간다.
    menuId: ''
  },
  mutations: {
    SET_PATH: (state, path) => {
      state.path = path
    },
    SET_NAME: (state, name) => {
      state.name = name
    },
    SET_FULL_PATH: (state, fullPath) => {
      state.fullPath = fullPath
    },
    SET_AGENT_TYPE: (state, agentType) => {
      state.agentType = agentType
    },
    SET_MENU_ID: (state, menuId) => {
      state.menuId = menuId
    }
  },
  actions: {
    SetCurrnetRoute({ commit }, to) {
      // 변경이되는 to 정보를 받아와 정보를 셋팅한다.
      // 차후 이 정보는 사용자 이벤트 로깅 시 사용된다.
      commit('SET_PATH', to.path)
      commit('SET_NAME', to.name)
      commit('SET_FULL_PATH', to.fullPath)
      let currentMenuObj = _.find(store.state.menu.menus, { href: to.path })
      let currentMenu = ''
      if (!currentMenuObj) currentMenu = to.name
      else currentMenu = currentMenuObj.menu_id

      // kkpc costom MSS 하위 메뉴는 showOrg 값을 가지고 있고 이에 따라 조직도를 출력 제어
      let showOrg = 'N'
      if (currentMenuObj && currentMenuObj.showOrg === 'Y') {
        showOrg = 'Y'
      }
      commit('SET_ORG_VISIBLE_IN_MENU_SIDE', showOrg)

      commit('SET_MENU_ID', currentMenu)
    },
    SetAgentType({ commit }, agentType) {
      commit('SET_AGENT_TYPE', getAgentType())
    }
  }
}
