import { getMenus, getMenusByRoles } from '@/api/common/menu'
import i18n from '@/i18n'
import EventHandler from '@/utils/eventHandler'

var menuUtils = {
  /**
   * 부모(menulevel 낮음)가 먼저 오도록 정렬 — resolveTreeMenu 가 순서에 민감함.
   */
  sortMenusForTree(menuData) {
    if (!Array.isArray(menuData)) return []
    return menuData.slice().sort((a, b) => {
      const la = a.menulevel | 0
      const lb = b.menulevel | 0
      if (la !== lb) return la - lb
      const sa = a.sort | 0
      const sb = b.sort | 0
      if (sa !== sb) return sa - sb
      return String(a.menu_id || '').localeCompare(String(b.menu_id || ''))
    })
  },
  setTreeMenu(menuData) {
    const sorted = this.sortMenusForTree(menuData)
    const byId = {}
    sorted.forEach(item => {
      if (!item || !item.menu_id) return
      byId[item.menu_id] = Object.assign({}, item, { children: [] })
    })

    const roots = []
    sorted.forEach(item => {
      if (!item || !item.menu_id) return
      const node = byId[item.menu_id]
      const pid = item.prnt_menu_id
      if (!pid || pid === '#' || !byId[pid]) {
        roots.push(node)
      } else {
        byId[pid].children.push(node)
      }
    })

    const sortChildren = (nodes) => {
      nodes.sort((a, b) => (a.sort | 0) - (b.sort | 0))
      nodes.forEach(n => {
        if (n.children && n.children.length) sortChildren(n.children)
      })
    }
    sortChildren(roots)
    return roots
  },
  resolveTreeMenu(menuItem, targetMenuItem, tree) {
    if ((menuItem.menulevel | 0) === 1) {
      tree.children.push(menuItem)
      return
    }

    if (menuItem['prnt_menu_id'] === targetMenuItem['menu_id']) {
      if (!targetMenuItem.children) targetMenuItem.children = []
      targetMenuItem.children.push(menuItem)
      return
    }
    if (targetMenuItem.children) {
      targetMenuItem.children.forEach(newTargetMenuItem => {
        this.resolveTreeMenu(menuItem, newTargetMenuItem, tree)
      })
    }
  }
}

export default {
  state: {
    menus: [],
    treeMenus: [],
    // 선택된 메뉴 정보, 1depth 메뉴가 선택 시, 변경을 위해 사용된다.
    selectedMenu: {
      menu_id: ''
    },
    selectService: {},
    flag: {
      asideVisiable: false,
      asideUse: true,
      tagViewUse: true,
      headerUse: true,
      footerUse: true,
      myMenuVisible: false,
      orgVisible: false,
      gnbBoxVisiable: false
    },
    // C type 상단메뉴를 표시할 때 사용한다.
    topbarMenu: {
      showMenuCount: 5,
      startMenuIndex: 0,
      topbarVisible: false
    }
  },
  mutations: {
    SET_MENU: (state, menus) => {
      state.menus = menus
    },
    SET_TREE_MENU: (state, treeMenus) => {
      state.treeMenus = treeMenus
    },
    SET_CURRENT_MENU: (state, selectedMenu) => {
      state.selectedMenu = selectedMenu
    },
    SET_ASIDE_MENU_USE: (state, flag) => {
      state.flag.asideUse = flag
    },
    SET_TAG_VIEW_USE: (state, flag) => {
      state.flag.tagViewUse = flag
    },
    SET_HEADER_USE: (state, flag) => {
      state.flag.headerUse = flag
    },
    SET_FOOTER_USE: (state, flag) => {
      state.flag.footerUse = flag
    },
    TOGGLE_ASIDE_MENU_VISIABLE: state => {
      state.flag.asideVisiable = !state.flag.asideVisiable
    },
    SET_SHOW_ASIDE_MENU: (state, flag) => {
      state.flag.asideVisiable = !!flag
    },
    SET_SHOW_MENU_COUNT: (state, showMenuCount) => {
      state.topbarMenu.showMenuCount = showMenuCount
    },
    SET_START_MENU_INDEX: (state, startMenuIndex) => {
      state.topbarMenu.startMenuIndex = startMenuIndex
    },
    SET_TOPBAR_MENU_VISIBLE: (state, visible) => {
      state.topbarMenu.topbarVisible = visible
    },
    TOGGLE_MY_MENU_VISIBLE: state => {
      state.flag.myMenuVisible = !state.flag.myMenuVisible
    },
    SET_ORG_VISIBLE_IN_MENU_SIDE: (state, visible) => {
      state.flag.orgVisible = visible
    },
    SET_SELECT_MENU_SERVCIE: (state, service) => {
      state.selectService = service
    },
    SET_GNB_BOX_VISIABLE: (state, visible) => {
      state.flag.gnbBoxVisiable = visible
    }
  },
  actions: {
    GetMenus({ commit }, isMobile) {
      return new Promise((resolve, reject) => {
        // 초기화
        commit('SET_MENU', [])
        commit('SET_TREE_MENU', [])
        getMenus(isMobile)
          .then(response => {
            const sorted = menuUtils.sortMenusForTree(response)
            commit('SET_MENU', sorted)
            commit('SET_TREE_MENU', menuUtils.setTreeMenu(sorted))
            // FIXME: 금호석유화학 현재 기준으로 하드 코드된 내역... 차후 수정 되어야 함.
            // 가져온 메뉴 값을 가지고 i18n에 값을 셋팅한다.
            let ko = {}
            let en = {}
            sorted.forEach(menu => {
              ko[menu.menu_id] = menu.title
              en[menu.menu_id] = menu.title_eng ? menu.title_eng : menu.menu_id
            })
            i18n.mergeLocaleMessage('ko', ko)
            i18n.mergeLocaleMessage('en', en)
            // 메뉴가 다 불러오면, 이를 사용하는 측에 이벤트를 발송한다.
            EventHandler.emit('loaded-menu')
            resolve()
          })
          .catch(error => {
            reject(error)
          })
      })
    },
    /**
     * [향후 백엔드 연동용 - 현재 미사용]
     * 로그인 후 권한(role) 기반으로 메뉴를 가져오는 전용 액션.
     * 현재 서비스에서는 GetMenus를 그대로 사용하며, 백엔드 권한체계 도입 시 이 액션으로 전환한다.
     */
    GetMenusByRoles({ commit }, payload = {}) {
      return new Promise((resolve, reject) => {
        commit('SET_MENU', [])
        commit('SET_TREE_MENU', [])
        getMenusByRoles(payload)
          .then(response => {
            const sorted = menuUtils.sortMenusForTree(response)
            commit('SET_MENU', sorted)
            commit('SET_TREE_MENU', menuUtils.setTreeMenu(sorted))

            let ko = {}
            let en = {}
            sorted.forEach(menu => {
              ko[menu.menu_id] = menu.title
              en[menu.menu_id] = menu.title_eng ? menu.title_eng : menu.menu_id
            })
            i18n.mergeLocaleMessage('ko', ko)
            i18n.mergeLocaleMessage('en', en)
            EventHandler.emit('loaded-menu')
            resolve()
          })
          .catch(error => {
            reject(error)
          })
      })
    },
    SetSelectedMenu({ commit }, menu) {
      commit('SET_CURRENT_MENU', menu)
    },
    SetAsideMenuUse({ commit }, flag) {
      if (typeof flag !== 'boolean') return
      commit('SET_ASIDE_MENU_USE', flag)
    },
    SetTagViewUse({ commit }, flag) {
      if (typeof flag !== 'boolean') return
      commit('SET_TAG_VIEW_USE', flag)
    },
    SetHeaderUse({ commit }, flag) {
      if (typeof flag !== 'boolean') return
      commit('SET_HEADER_USE', flag)
    },
    SetFooterUse({ commit }, flag) {
      if (typeof flag !== 'boolean') return
      commit('SET_FOOTER_USE', flag)
    },
    ToggleAsideMenuVisiable({ commit }) {
      commit('TOGGLE_ASIDE_MENU_VISIABLE')
    },
    SetShowAsideMenu({ commit }, flag) {
      commit('SET_SHOW_ASIDE_MENU', flag)
    },
    SetShowMenuCount({ commit }, showMenuCount) {
      commit('SET_SHOW_MENU_COUNT', showMenuCount)
    },
    SetStartMenuIndex({ commit }, startMenuIndex) {
      commit('SET_START_MENU_INDEX', startMenuIndex)
    },
    SetTopbarMenuVisible({ commit }, visible) {
      commit('SET_TOPBAR_MENU_VISIBLE', visible)
    },
    ToggleMyMenuVisible({ commit }) {
      commit('TOGGLE_MY_MENU_VISIBLE')
    },
    SetSelectMenuService({ commit }, service) {
      commit('SET_SELECT_MENU_SERVCIE', service)
    },
    SetGnbBoxVisiable({ commit }, visiable) {
      commit('SET_GNB_BOX_VISIABLE', visiable)
    }
  }
}
