<template>
  <!-- 컬러 테마 설정에 필요한 클래스 color가 전체를 감싸고 있어야 한다 -->
  <el-container :class="[color, themeMode === 'dark' ? 'theme-dark' : '']">
    <!-- 헤더 영역 -->
    <el-header style="height: 55px;" class="fixed bg-white z-10">
      <!-- 로고, 기본메뉴 영역 -->
      <div class="top relative">
        <!-- 로고 -->
        <h1 class="logo absolute">
          <a @click="goServiceHome" :class="[kkpcGroupCI]">금호석유화학그룹</a>
        </h1>
        <!-- UI Framework -->
        <p :class="[systemNameClass]">{{ systemName }}</p>
        <!-- 시스템 담당자 -->
        <!-- <p
          v-if="this.$store.state.user.userInfo.BUKRS ==='2000' || this.$store.state.user.userInfo.BUKRS === '3000' || this.$store.state.user.userInfo.BUKRS === '4000' || this.$store.state.user.userInfo.BUKRS === '5000'"
          style="color: darkgray;font-size: 13px;margin-top: 5px;margin-left: 100px"
        >시스템 담당자 : 맹근동 대리 (02-6961-1430)</p>
        <p
          v-if="this.$store.state.user.userInfo.BUKRS ==='1000' || this.$store.state.user.userInfo.BUKRS === '6000'"
          style="color: darkgray;font-size: 13px;margin-top: 5px;margin-left: 100px"
        >
          시스템 담당자 : 맹근동 대리 (02-6961-1429)
        </p>-->
        <p style="color: darkgray;font-size: 13px;margin-top: 5px;margin-left: 100px">
          <span>{{systemUserClass}}</span>
          <a
            :href="menualDownloadUrl"
            target="_blank"
            style="color: darkgray;font-size: 13px;margin-top: 5px;margin-left: 10px"
          >매뉴얼↓</a>
        </p>
        <!-- 기본메뉴 -->
        <ul class="util absolute top-0 list-none p-0 header_font_style">
          <!-- admin 로그인시 보이는 메뉴 -->
          <!-- <li v-if="isAdmin">
            <router-link to="/">{{ $t('administrator') }}</router-link>
          </li>-->
          <li class="px-4 font_color_type_02">
            <span
              class="font-bold pr-2"
            >{{ $store.getters.userInfo.ENAME }}({{$store.state.user.userId}})</span>
            {{ $store.getters.userInfo.ORGTX + ' ' + $store.getters.userInfo.ZCODT_T }}
          </li>
          <!-- 로그인, 로그아웃 -->
          <li>
            <router-link to="/logout">{{ $t('logout') }}</router-link>
          </li>
          <!-- 시스템 담당자 -->
          <!-- <li
            class="px-4 font_color_type_02"
            v-if="this.$store.state.user.userInfo.BUKRS ==='2000' || this.$store.state.user.userInfo.BUKRS === '3000' || this.$store.state.user.userInfo.BUKRS === '4000' || this.$store.state.user.userInfo.BUKRS === '5000'"
          >시스템 담당자 : 맹근동 대리 (02-6961-1430)</li>
          <li
            class="px-4 font_color_type_02"
            v-if="this.$store.state.user.userInfo.BUKRS ==='1000' || this.$store.state.user.userInfo.BUKRS === '6000'"
          >시스템 담당자 : 맹근동 대리 (02-6961-1429)</li>-->
          <!-- 금호 석유 화학 그룹 채용관리 최 상위 메뉴 리스트 -->
          <li>
            <select class="frame_cbo" v-model="serviceMenu" @change="changeServiceMenu">
              <option
                v-for="menu in ServiceMenus"
                :key="`srv_menu_${menu.menu_id}`"
                :value="menu.menu_id"
              >{{ menu.title || $t(menu.menu_id) }}</option>
            </select>
          </li>
          <!-- 컬러 테마 설정 -->
          <li>
            <color-selector
              :colors="colors"
              :selectedColor="color"
              :changeUiColor="changeUiColor"
              :theme-mode="themeMode"
              :change-theme-mode="changeThemeMode"
            />
          </li>
          <!-- i18n 언어변경 -->
          <li>
            <!-- locale 선택 부분 -->
            <!-- <div class="lang_switch relative block text-center overflow-hidden">
              <input type="radio" id="lang-kr" value="ko" v-model="locale">
              <label for="lang-kr">KOR</label>
              <input type="radio" id="lang-en" value="en" v-model="locale">
              <label for="lang-en">ENG</label>
              <span class="switch_on"></span>
            </div>-->
          </li>
          <!-- 화면 확장 아이콘 부분 -->
          <li class="dashboard_full_icon">
            <div class>
              <button class="el-icon-rank" @click="callFullscreen"></button>
            </div>
          </li>
          <!-- 즐겨찾기 on/off 버튼 -->
          <li class="gnb_bookmark">
            <book-mark-button/>
          </li>
          <!-- 클릭했을 때 즐겨찾기 메뉴 나옴 -->
          <li class="gnb_bookmark bookmark_menu_btn">
            <div>
              <button type="button" class="el-icon-tickets" @click="bookMarkSideMenu"></button>
            </div>
          </li>
          <!-- gnb 버튼 -->
          <li class="gnb_btn">
            <button type="button" v-on:click="gnbBoxVisible = !gnbBoxVisible">
              <i class="el-icon-minus"></i>
              <i class="el-icon-minus"></i>
              <i class="el-icon-minus"></i>
            </button>
          </li>
        </ul>
      </div>
    </el-header>
    <!-- 컨텐츠 영역 -->
    <el-container
      class="w-full fixed_margin fixed z-20 block flex-none"
      :class="kkpcSectionWidthClassForFooter"
    >
      <!-- 즐겨찾기 사이드 영역 -->
      <book-mark v-if="this.$store.state.menu.flag.myMenuVisible"/>
      <!-- 좌측 업무 메뉴 (상단 GNB 2depth 기준 하위) -->
      <sidebar
        :menus="leftSidebarMenus"
        :aside-title-override="leftAsideTitle"
      />
      <!-- 네비 메뉴 영역 -->
      <div class="gnb -mt-px" v-if="gnbBoxVisible">
        <!-- 2depth 메뉴 생성 부 -->
        <div class="gnb_1dept flex">
          <ul class="1dept_title">
            <li
              title="클릭 시 메뉴가 닫힙니다."
              v-for="menu in highMenus"
              :key="`menu_1depth_${menu.menu_id}`"
              @click="changeParentMenu(menu)"
              class="w-1/5"
            >
              <router-link :to="menu.href">{{ $t(menu.menu_id) }}</router-link>
            </li>
          </ul>
          <div class="w-64 btn_arrow">
            <ul>
              <li>
                <button
                  type="text"
                  :disabled="toggleDisableGnbPrev"
                  @click="prevGnbMenu"
                  :class="{'disabled' : toggleDisableGnbPrev}"
                  class="btn_prev"
                >이전</button>
              </li>
              <li>
                <button
                  type="text"
                  :disabled="toggleDisableGnbNext"
                  @click="nextGnbMenu"
                  :class="{'disabled' : toggleDisableGnbNext}"
                  class="btn_next"
                >다음</button>
              </li>
            </ul>
          </div>
        </div>
        <!-- 3depth 메뉴 부분 -->
        <div class="topbar flex gnb_2dept">
          <el-menu :router="true" @select="selectMenu">
            <topbar-item
              v-for="menu in highMenus"
              :menus="getMenuItem(menu)"
              :key="menu.menu_id"
              :parentMenuId="menu.menu_id"
              :base-path="menu.href"
            />
          </el-menu>
          <div class="topbar_close">
            <el-button
              type="text"
              v-on:click="gnbBoxVisible = !gnbBoxVisible"
              class="btn_menu_close"
            >메뉴닫기</el-button>
          </div>
        </div>
      </div>
      <!-- 히스토리 탭 -->
      <tag-view @openMenu="gnbBoxVisible = !gnbBoxVisible"/>
      <div>
        <!-- main 영역 -->
        <div class="h-full bg-white main_section_scroll" ref="uiContent">
          <div :class="[preventScroll, kkpcSectionWidthClass]" class="w-full fixed_height-content">
            <vue-scroll :ops="options">
              <el-main class="scroll_y_hidden">
                <router-view/>
              </el-main>
            </vue-scroll>
          </div>
        </div>
      </div>
    </el-container>
    <pop-loading/>
  </el-container>
</template>

<script>
import BookMark from '../components/BookMark.vue'
import BookMarkButton from '../components/BookMarkButton.vue'
import Sidebar from '../components/Sidebar'
import TopbarItem from '../components/Topbar/TopbarItem'
import _ from 'lodash'
// import ThemeSelect from '../components/ThemeSelect'
import store from '@/store'
import envs from '@/envs'
import ColorSelector from '@/Layout/components/ColorSelector'
import localStore from '@/utils/localStore'
import TagView from '@/components/TagView'
import { getScrollOption } from '@/utils/scroll'
import EventHandler from '@/utils/eventHandler'
import PopLoading from './PopLoading'
import { setBodyThemeDark, clearBodyThemeDark } from '@/utils/themeBodyDark'

export default {
  name: 'LayoutPC',
  components: {
    BookMark,
    BookMarkButton,
    Sidebar,
    TopbarItem,
    // ThemeSelect,
    ColorSelector,
    TagView,
    PopLoading
  },
  data() {
    return {
      locale: 'ko',
      locales: envs.framework.supportLocales,
      color: 'ui_framework_color_type_02',
      colors: [
        {
          id: 'ui_framework_color_type_02',
          name: '컬러 타입 2',
          mainColorClass: 'color_03',
          colorSet: require('@/assets/theme/default/color02.less')
        },
        {
          id: 'default',
          name: '기본',
          mainColorClass: 'color_01'
        },
        {
          id: 'ui_framework_color_type_01',
          name: '컬러 타입 1',
          mainColorClass: 'color_02',
          colorSet: require('@/assets/theme/default/color01.less')
        }
      ],
      options: {},
      siteList: [{ name: '금호석유화학' }, { name: '사이트2' }, { name: '사이트3' }],
      bookMarkMenuInfo: [], // 북마크 저장시 사용할 현재 메뉴 정보
      sideBookMarkMenu: false, // 초기 side 북마크 값
      bookMark: false, // 북마크 별 초기 값,
      // 금호 석유 화학 그룹에서 사용하는 기본 값
      serviceMenu: 'M', // RECRMT 1레벨(채용담당자) — 로드 후 treeMenus 기준으로 보정
      /** 화면 모드: light | dark */
      themeMode: 'light'
    }
  },
  watch: {
    $route(to) {
      // 메뉴 정보를 확인하고, 확인 간 자신의 메뉴의 1depth 정보를 추출하고, 이를 적용해야 함
      this.changeRoute()
    },
    // 메뉴를 다시 불러올 경우 현재 위치를 기준으로 다시 재 구성
    '$store.state.menu.menus'(newVal, oldVal) {
      if (newVal.length !== 0) {
        this.syncDefaultServiceMenu()
        this.changeRoute()
      }
    },
    locale(selectedLocale) {
      this.changeLocale(selectedLocale)
    },
    // 현재 화면 path 가 변경될 경우 실행되는 함수
    '$store.state.log.path'(newVal) {
      // 선택된 메뉴가 변경될 경우 bookmark 정보 재셋팅
      // 마이 메뉴 리스트에서 현재 화면 path 가 존재하는지 확인한다.
      var bookMarkMenu = this.$store.state.user.myMenu.find(menuItem => {
        return menuItem.PNAME === newVal
      })
      if (bookMarkMenu) {
        // 존재할 경우 북마크 별 칠해준다.
        this.bookMark = true
      } else {
        // 존재하지 않으면 북마크 별 비워준다.
        this.bookMark = false
      }
    },
    themeMode: {
      immediate: true,
      handler(val) {
        setBodyThemeDark(val === 'dark')
      }
    }
  },
  computed: {
    // Custom popup 출력 시, 마우스 이벤트에 의해 스크롤 됨을 방지
    preventScroll() {
      let check = this.$store.state.ui.restrictScrollTarget.length !== 0
      let classObj = {}
      classObj['overflow_y_hidden'] = check
      return classObj
    },
    // System name 적용하는 부분
    systemName() {
      return envs.name
    },

    // System user 적용하는 부분
    systemUser() {
      return envs.name
    },
    // 1 Level 메뉴 — DB treeMenus 기준 (flat menus 에는 children 없음)
    ServiceMenus() {
      const trees = store.state.menu.treeMenus || []
      if (trees.length) {
        return trees.filter(t => (t.menulevel | 0) === 1)
      }
      return store.state.menu.menus.filter(menu => (menu.menulevel | 0) === 1)
    },
    // 2 Level — 선택한 1depth(M 등) 의 tree children
    highMenus() {
      const svc = _.find(store.state.menu.treeMenus, { menu_id: this.serviceMenu })
      const list =
        svc && svc.children && svc.children.length
          ? svc.children
          : store.state.menu.menus.filter(menu => menu.prnt_menu_id === this.serviceMenu)
      const startIdx = store.state.menu.topbarMenu.startMenuIndex
      const endIdx = startIdx + store.state.menu.topbarMenu.showMenuCount
      return list.slice(startIdx, endIdx)
    },
    // 1depth 소속되어 있는 각 2depth 영역 메뉴 정보 가져와 반영
    childrenMenus() {
      var currentMenu = store.state.menu.selectedMenu.menu_id
      if (!currentMenu) currentMenu = envs.framework.template.home

      var childrenMenus = []
      var targetMenu = _.find(store.state.menu.treeMenus, {
        menu_id: currentMenu
      })
      if (targetMenu && targetMenu.children) childrenMenus = targetMenu.children
      return childrenMenus
    },
    isAdmin() {
      if (store.getters.roles.indexOf('admin') !== -1) return true
      return false
    },
    toggleDisableGnbPrev() {
      return store.state.menu.topbarMenu.startMenuIndex < 1
    },
    toggleDisableGnbNext() {
      var endIdx = store.state.menu.topbarMenu.startMenuIndex + store.state.menu.topbarMenu.showMenuCount
      const svc = _.find(store.state.menu.treeMenus, { menu_id: this.serviceMenu })
      const count =
        svc && svc.children ? svc.children.length : store.state.menu.menus.filter(m => m.prnt_menu_id === this.serviceMenu).length
      return endIdx > count - 1
    },
    // 본문 가로: LNB는 .side_menu_box 가 position:absolute 이므로 본문은 항상 100% 폭 유지
    // (열림/접힘 시 margin-left 토글로 오른쪽으로 밀리는 현상 방지 — 메뉴는 본문 위에 겹침)
    kkpcSectionWidthClass() {
      return 'section_width_offSideber'
    },
    kkpcSectionWidthClassForFooter() {
      let footerUse = this.$store.state.menu.flag.footerUse
      return footerUse ? '' : 'fix_height_accord_footer'
    },
    /** 현재 URL에 대응하는 메뉴 행(동일 href가 여러 단계일 때 더 깊은 레벨 우선) */
    menuRowForCurrentPath() {
      const path = this.$route.path
      const rows = this.$store.state.menu.menus.filter(m => m.href === path)
      if (!rows.length) return null
      return _.maxBy(rows, m => (m.menulevel | 0) || 0)
    },
    leftSidebarContext() {
      const svc = _.find(this.$store.state.menu.treeMenus, { menu_id: this.serviceMenu })
      if (!svc || !svc.children) return null
      const secondDepthMenus = svc.children
      if (!secondDepthMenus.length) return null

      // 1) changeParentMenu에서 지정한 selectedMenu 기준(고정 우선)
      const selectedMenu = this.$store.state.menu.selectedMenu || {}
      const selectedGroup = this.resolveSecondDepthMenu(selectedMenu.menu_id, secondDepthMenus)
      if (selectedGroup) {
        return { parent: selectedGroup, items: selectedGroup.children || [] }
      }

      // 2) selectedMenu로 못 찾는 경우에만 현재 URL 기준
      const leaf = this.menuRowForCurrentPath
      const routeGroup = this.resolveSecondDepthMenu(leaf && leaf.menu_id, secondDepthMenus)
      if (routeGroup) {
        return { parent: routeGroup, items: routeGroup.children || [] }
      }

      // 3) 그 외에는 서비스 첫 번째 2depth 기본 노출
      const firstGroup = secondDepthMenus[0]
      if (firstGroup) return { parent: firstGroup, items: firstGroup.children || [] }

      return null
    },
    leftSidebarMenus() {
      const secondDepthMenus = this.getServiceSecondDepthMenus(this.serviceMenu)
      if (!secondDepthMenus.length) return []
      return _.cloneDeep(secondDepthMenus).map(menu => {
        if (!menu.children) menu.children = []
        return menu
      })
    },
    leftAsideTitle() {
      const ctx = this.leftSidebarContext
      if (!ctx || !ctx.parent) return ''
      return this.$t(ctx.parent.menu_id)
    },
    ctypeLeftMenuVisible() {
      return this.$store.state.menu.flag.asideUse && this.leftSidebarMenus.length > 0
    },
    // 로고 클래스
    kkpcGroupCI() {
      let kkpcGroup = this.$store.state.user.userInfo.BUKRS
      if (kkpcGroup === '1000') {
        return 'ci_ko'
      } else if (kkpcGroup === '2000') {
        return 'pnb_ci'
      } else if (kkpcGroup === '3000') {
        return 'mitsui_ci'
      } else if (kkpcGroup === '4000') {
        return 'polychem_ci'
      } else if (kkpcGroup === '5000') {
        return 'kt_ci'
      } else if (kkpcGroup === '6000') {
        return 'tnl_ci'
      }
      return ''
    },
    // 채용관리 클래스
    systemNameClass() {
      let userInfoBUKRS = this.$store.state.user.userInfo.BUKRS
      if (userInfoBUKRS === '2000' || userInfoBUKRS === '3000') {
        return 'system_name_180'
      } else if (userInfoBUKRS === '4000') {
        return 'system_name_140'
      } else if (userInfoBUKRS === '6000') {
        return 'system_name_130'
      }
      return ''
    },
    // 시스템 담당자 클래스
    systemUserClass() {
      let userInfoBUKRS = this.$store.state.user.userInfo.BUKRS
      if (
        userInfoBUKRS === '2000' ||
        userInfoBUKRS === '3000' ||
        userInfoBUKRS === '4000' ||
        userInfoBUKRS === '5000'
      ) {
        return '시스템 담당자 : 맹근동 대리 02-6961-1430'
      } else if (userInfoBUKRS === '1000' || userInfoBUKRS === '6000') {
        return '시스템 담당자 : 맹근동 대리 02-6961-1430'
      }
      return ''
    },

    // 시스템별 매뉴얼 바인딩
    menualDownloadUrl() {
      let userInfoBUKRS = this.$store.state.user.userInfo.BUKRS
      let downUrl = ''
      if (userInfoBUKRS === '1000') {
        // 석유화학
        // downUrl = 'http://10.16.4.13/download/01.kkpc_manual.zip'  // 개발
        downUrl = 'http://hr1.kkpcgroup.com/download/01.kkpc_manual.zip' // 운영
      } else if (userInfoBUKRS === '2000') {
        // 피앤비
        // downUrl = http://10.16.4.13:8094/download/02.kpb_manual.zip' // 개발
        downUrl = 'http://hr2.kkpcgroup.com:8093/download/02.kpb_manual.zip' // 운영
      } else if (userInfoBUKRS === '3000') {
        // 미쓰이
        // downUrl = 'http://10.16.4.13:8095/download/03.kmci_manual.zip' // 개발
        downUrl = 'http://hr2.kkpcgroup.com:8093/download/03.kmci_manual.zip' // 운영
      } else if (userInfoBUKRS === '4000') {
        // 폴리켐
        // downUrl = 'http://10.16.4.13:8095/download/04.kp_manual.zip' // 개발
        downUrl = 'http://hr2.kkpcgroup.com:8093/download/04.kp_manual.zip' // 운영
      } else if (userInfoBUKRS === '5000') {
        // 개발상사
        // downUrl = 'http://10.16.4.13:8091/download/05.kt_manual.zip' // 개발
        downUrl = 'http://hr2.kkpcgroup.com:8091/download/05.kt_manual.zip' // 운영
      } else if (userInfoBUKRS === '6000') {
        // 티앤엘
        // downUrl = 'http://10.16.4.13:8092/download/06.ktnl_manual.zip' // 개발
        downUrl = 'http://hr2.kkpcgroup.com:8092/download/06.ktnl_manual.zip' // 운영
      }
      return downUrl
    },
    gnbBoxVisible: {
      get() {
        return this.$store.state.menu.flag.gnbBoxVisiable
      },
      set(visiable) {
        this.$store.dispatch('SetGnbBoxVisiable', visiable)
      }
    }
  },
  created() {
    this.scrollOps()
    // 이전에 저장된 컬러 값이 있을 경우 가져와 반영한다.
    let localSavedColor = localStore.get('pc-ctype-color')
    if (localSavedColor) this.color = localSavedColor
    const savedMode = localStore.get('pc-ctype-theme-mode')
    if (savedMode === 'dark' || savedMode === 'light') this.themeMode = savedMode
  },
  mounted() {
    EventHandler.once(() => {
      this.syncDefaultServiceMenu()
      this.changeRoute()
    }, 'loaded-menu')
    if (store.state.menu.menus.length) {
      this.syncDefaultServiceMenu()
    }
    this.changeRoute()
  },
  methods: {
    getServiceSecondDepthMenus(serviceMenuId) {
      const serviceMenu = _.find(store.state.menu.treeMenus, {
        menu_id: serviceMenuId
      })
      if (!serviceMenu || !serviceMenu.children) return []
      return serviceMenu.children
    },
    changeServiceMenu() {
      // console.log('change service Menu :', this.serviceMenu)
      // 최 상위 메뉴인 1 level이 변경 되면, GNB start index를 0으로 셋팅해야 한다.
      store.dispatch('SetStartMenuIndex', 0)
      var serviceMenu = _.find(store.state.menu.treeMenus, {
        menu_id: this.serviceMenu
      })
      const secondDepthMenus = this.getServiceSecondDepthMenus(this.serviceMenu)
      if (secondDepthMenus.length) {
        store.dispatch('SetSelectedMenu', secondDepthMenus[0])
      } else if (serviceMenu) {
        // 하위 2depth가 없는 서비스라도 기준 메뉴가 비지 않도록 보정
        store.dispatch('SetSelectedMenu', serviceMenu)
      }
      // 서비스 메뉴를 바꾸면 좌측 메뉴는 닫힌 상태(>)로 시작
      store.dispatch('SetShowAsideMenu', false)
      if (serviceMenu) {
        this.$router.push(serviceMenu.href)
      }
    },
    changeParentMenu(menu) {
      store.dispatch('SetSelectedMenu', menu)
      // 메뉴그룹 선택 직후 좌측 메뉴를 열 수 있도록 접힘 아이콘(>)을 노출
      store.dispatch('SetShowAsideMenu', false)
      if (!menu.children || menu.children.length === 0) {
        this.$router.push(menu.href)
      }
      // 메뉴를 클릭하면 Topbar를 닫는다.
      this.gnbBoxVisible = false
    },
    /**
     * 상단 서비스 콤보 기본값: treeMenus 에 실제 존재하는 1레벨(우선 M) 로 맞춤.
     */
    syncDefaultServiceMenu() {
      const trees = this.$store.state.menu.treeMenus || []
      if (!trees.length) return
      const current = _.find(trees, { menu_id: this.serviceMenu })
      if (current) return
      const preferred = _.find(trees, { menu_id: 'M' })
      if (preferred) {
        this.serviceMenu = 'M'
        return
      }
      const firstL1 = trees.find(t => (t.menulevel | 0) === 1)
      if (firstL1) {
        this.serviceMenu = firstL1.menu_id
      } else if (trees[0]) {
        this.serviceMenu = trees[0].menu_id
      }
    },
    changeRoute() {
      let currentUrl = this.$route.path
      // 각 1depth 아래 메뉴들을 찾는 기능 (treeMenus 기준 — flat menus 에는 children 없음)
      function deepSearchMenuTree(target) {
        if (target.href === currentUrl) {
          return true
        }

        if (target.children) {
          for (let menu of target.children) {
            if (deepSearchMenuTree(menu)) return true
          }
        }
        return false
      }
      this.syncDefaultServiceMenu()
      for (let serviceMenu of this.$store.state.menu.treeMenus) {
        if (deepSearchMenuTree(serviceMenu)) {
          this.serviceMenu = serviceMenu.menu_id
          let service = { ...serviceMenu }
          service.name = (serviceMenu.PNAME || serviceMenu.href).replace(/\//g, '')
          store.dispatch('SetSelectMenuService', service)
          EventHandler.emit('set-service-type')
          break
        }
      }
      const leafMenu = this.menuRowForCurrentPath
      if (leafMenu) {
        const selectedMenu = this.$store.state.menu.selectedMenu || {}
        const secondDepthMenus = this.getServiceSecondDepthMenus(this.serviceMenu)
        const selectedGroup = this.resolveSecondDepthMenu(selectedMenu.menu_id, secondDepthMenus)
        const leafGroup = this.resolveSecondDepthMenu(leafMenu.menu_id, secondDepthMenus)

        // 같은 2depth 그룹 내 이동은 changeParentMenu로 잡은 좌측 기준을 유지한다.
        if (!selectedGroup || !leafGroup || selectedGroup.menu_id !== leafGroup.menu_id) {
          store.dispatch('SetSelectedMenu', leafMenu)
        }
      }
    },
    resolveSecondDepthMenu(menuId, secondDepthMenus) {
      if (!menuId || !secondDepthMenus || !secondDepthMenus.length) return null
      for (const l2 of secondDepthMenus) {
        if (l2.menu_id === menuId || this.treeContainsMenuId(l2, menuId)) {
          return l2
        }
      }
      return null
    },
    treeContainsMenuId(node, menuId) {
      if (!node.children || !node.children.length) return false
      for (const ch of node.children) {
        if (ch.menu_id === menuId) return true
        if (this.treeContainsMenuId(ch, menuId)) return true
      }
      return false
    },
    changeLocale(command) {
      store.dispatch('SetLocale', command)
    },
    // 컬러 버튼을 선택했을때 실행되는 메소드
    changeUiColor(type) {
      this.color = type.id
      // 컬러 값 로컬에 저장
      localStore.set('pc-ctype-color', this.color)
    },
    changeThemeMode(mode) {
      this.themeMode = mode
      localStore.set('pc-ctype-theme-mode', mode)
    },
    setTopbarMenuVisible(visible) {
      store.dispatch('SetTopbarMenuVisible', visible)
    },
    getMenuItem(menu) {
      var childrenMenus = []
      // 1 Level Menu 기준으로 하위 메뉴 추출
      var serviceMenu = _.find(store.state.menu.treeMenus, {
        menu_id: this.serviceMenu
      })
      if (!serviceMenu || !serviceMenu.children) return childrenMenus

      // 2 Level Menu 중 각각의 하위 메뉴들을 추출
      var targetMenu = _.find(serviceMenu.children, {
        menu_id: menu.menu_id
      })
      if (targetMenu && targetMenu.children) childrenMenus = targetMenu.children
      return childrenMenus
    },
    prevGnbMenu() {
      var startMenuIndex = (store.state.menu.topbarMenu.startMenuIndex -= store.state.menu.topbarMenu.showMenuCount)
      store.dispatch('SetStartMenuIndex', startMenuIndex)
    },
    nextGnbMenu() {
      var startMenuIndex = (store.state.menu.topbarMenu.startMenuIndex += store.state.menu.topbarMenu.showMenuCount)
      store.dispatch('SetStartMenuIndex', startMenuIndex)
    },
    selectMenu(selected) {
      // 메뉴가 hide 되었다가 show 되는 경우 focus가 사라지므로 focus 유지를 위하여 선택된 메뉴id를 갖고 있는다.
      // console.log('Ctype:::selected Menu >>> selected >>>', selected)
      let selectedMenu = _.find(this.$store.state.menu.menus, { href: selected })
      // 선택한 메뉴 정보 내 팝업으로 출력여부를 확인하여, 팝업으로 출력하면 메뉴 선택을 바꾸지 않는다.
      if (!selectedMenu || selectedMenu.IS_POPUP !== 'X') {
        store.dispatch('SetSelectedMenu', selectedMenu)
      }
      // 메뉴를 클릭하면 Topbar를 닫는다.
      this.gnbBoxVisible = false
    },
    goServiceHome() {
      // 좌측상단 로고 선택 시, 각 서비스 홈으로 이동한다.
      let targetMenu = _.find(this.$store.state.menu.menus, {
        menu_id: this.serviceMenu
      })
      this.$router.push(targetMenu.href)
    },
    // 즐겨찾기 리스트 선택했을 때 사이드 메뉴 노출 여부
    bookMarkSideMenu() {
      store.dispatch('ToggleMyMenuVisible')
    },
    // 화면 로드시 초기 북마크 셋팅 함수
    setBookMarkStar() {
      // store 내 myMenu 리스트에 현재 화면이 있는지 체크한다.
      var bookMarkMenu = this.$store.state.user.myMenu.find(menuItem => {
        return menuItem.PNAME === this.$store.state.log.path
      })
      if (bookMarkMenu) {
        // 현재 화면이 myMenu 에 속한 화면이면
        this.bookMark = true // 북마크 별을 칠해준다.
      } else {
        // myMenu에 속한 화면이 아니면
        this.bookMark = false // 북마크 별을 해제해준다.
      }
    },
    getMyMenu() {
      // myMenuList 를 조회하는 함수
      store.dispatch('GetMyMenu', store.state.user.userId).then(() => {
        this.setBookMarkStar() // myMenuList 조회가 성공하면, 현재 화면에 대한 bookMark 셋팅을 해준다.
      }).catch(() => {})
    },
    scrollOps() {
      this.options = getScrollOption()
    },
    callFullscreen() {
      jglib.openFullscreen(this.$refs.uiContent)
    }
  },
  beforeDestroy() {
    clearBodyThemeDark()
  }
}
</script>

<style lang="less">
@import '../../assets/theme/ctype/main.less';
@import '../../assets/theme/dark-mode-layout.less';

@tailwind base;
@tailwind components;
@tailwind utilities;

#app {
  font-family: 'Malgun Gothic', 'Dotum', 'Gulim', Arial, Helvetica, sans-serif;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  text-align: center;
  color: #2c3e50;
  width: 100%;
}

/* hover, focus 등은 @variants로 정의한다 */
/* @responsive 안먹음 */
@variants hover {
  .color_01 {
    background-color: #ed1c24;
  }
  .color_02 {
    background-color: #2ab6ad;
  }
  .color_03 {
    background-color: #999;
  }
}

.fix_height_accord_footer {
  // height: calc(100% - 60px);
  height: 100%;
}
// 금호그룹 헤더 공동 폰트 / 리스트 크기 조정 스타일
.el-header {
  .top {
    ul.util.header_font_style {
      li {
        font-size: 1.3rem;

        select.frame_cbo {
          height: 24px;
          line-height: 22px;
          margin-top: calc(32px / 2);
          font-size: 14px;
        }
      }
      .gnb_btn {
        font-size: 23px;
      }
    }
  }
}
</style>
