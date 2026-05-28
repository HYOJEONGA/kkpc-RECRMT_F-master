<template>
  <!-- 컬러 테마 설정에 필요한 클래스 color가 전체를 감싸고 있어야 한다 -->
  <el-container :class="[color, themeMode === 'dark' ? 'theme-dark' : '']">
    <!-- 헤더 영역 -->
    <el-header
      v-if="this.$store.state.menu.flag.headerUse"
      style="height: 100px;"
      class="fixed z-10 bg-white"
    >
      <!-- 로고, 기본메뉴 영역 -->
      <div class="top">
        <!-- 로고 -->
        <h1>
          <router-link to="/" :class="$t('header-ci')">금호석유화학</router-link>
        </h1>
        <!-- UI Framework -->
        <p>{{ systemName }}</p>
        <!-- 기본메뉴 -->
        <ul v-if="isSigned">
          <!-- admin 로그인시 보이는 메뉴 -->
          <!--<li v-role="['admin']">
            <router-link to="/">{{ $t('administrator') }}</router-link>
          </li>-->
          <li>
            <router-link to="/">{{ userName }}</router-link>
          </li>
          <!-- 로그인, 로그아웃 -->
          <li>
            <router-link to="/logout">{{ $t('logout') }}</router-link>
          </li>
          <!-- 시스템 담당자 -->
          <li
            class="px-5 font_color_type_02"
            v-if="this.$store.state.user.userInfo.BUKRS ==='2000' || this.$store.state.user.userInfo.BUKRS === '3000' || this.$store.state.user.userInfo.BUKRS === '4000' || this.$store.state.user.userInfo.BUKRS === '5000'"
          >시스템 담당자 : 맹근동 대리 (02-6961-1430)</li>
          <li
            class="px-5 font_color_type_02"
            v-if="this.$store.state.user.userInfo.BUKRS ==='1000' || this.$store.state.user.userInfo.BUKRS === '6000'"
          >시스템 담당자 : 맹근동 대리 (02-6961-1430)</li>
          <!-- help -->
          <li>
            <router-link to="/">{{ $t('help') }}</router-link>
          </li>
          <!-- 알림 -->
          <li>
            <el-badge :value="2" class="item">
              <router-link to="/" class="el-icon-bell"></router-link>
            </el-badge>
          </li>
          <!-- 타입 설정 -->
          <li>
            <theme-select/>
          </li>
          <!-- 컬러 테마 설정 -->
          <li>
            <!-- color를 선택하는 컴포넌트 -->
            <!-- colors가 각 테마 타입 마다 정의되어야 한다. (각 테마별 다른 컬러 값을 지원 가능) -->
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
            <!-- @command로 변경되는 핸들러 정의 -->
            <el-dropdown @command="changeLocale">
              <el-button type="primary" :class="$t('i18n-btn')"></el-button>
              <el-dropdown-menu slot="dropdown">
                <el-dropdown-item
                  v-for="locale in locales"
                  :key="'drop_'+locale.id"
                  :command="locale.id"
                >{{ locale.name }}</el-dropdown-item>
              </el-dropdown-menu>
            </el-dropdown>
          </li>
          <!-- 대시보드 확장 아이콘 부분 -->
          <li class="dashboard_full_icon ml-2">
            <div class>
              <button class="el-icon-rank" @click="callFullscreen"></button>
            </div>
          </li>
        </ul>
      </div>
      <!-- 네비 메뉴 영역 -->
      <div class="gnb relative">
        <ul>
          <!-- 1depth 메뉴 생성 부 -->
          <li
            v-for="menu in highMenus"
            :key="'menu_1depth_' + menu.menu_id"
            @click="changeParentMenu(menu)"
          >
            <!-- 선택을 하면 바로 그 1depth의 하위 기본 화면으로 넘어가는 것을 넘어가지 않게 변경 -->
            <!-- <router-link :to="menu.href">{{ $t(menu.menu_id) }}</router-link> -->
            <a>{{ $t(menu.menu_id) }}</a>
          </li>
        </ul>
        <!-- 즐겨찾기 영역 버튼 -->
        <div class="top_book_mark flax absolute">
          <!-- 즐겨찾기 on/off 버튼 -->
          <button
            type="button"
            class="el-icon-star-on mr-2"
            v-if="bookMark"
            @click="toggleBookMark"
          ></button>
          <button
            type="button"
            class="el-icon-star-off mr-2"
            v-if="!bookMark"
            @click="toggleBookMark"
          ></button>
          <!-- 클릭했을 때 즐겨찾기 메뉴 나옴 -->
          <button type="button" class="el-icon-tickets" @click="bookMarkSideMenu"></button>
        </div>
        <!-- 즐겨찾기 배경색 -->
        <div class="bookmark_bg absolute"></div>
      </div>
    </el-header>
    <!-- 컨텐츠 영역 -->
    <el-container class="fixed_margin z-20">
      <!-- 사이드 메뉴 영역 -->
      <sidebar :menus="childrenMenus"/>
      <!-- 즐겨찾기 사이드 영역 -->
      <book-mark v-if="this.$store.state.menu.flag.myMenuVisible"/>
      <el-container>
        <!-- Tab Container 들어 가는 영역 염두 -->
        <div class="fixed fixed_height" :class="sectionWidthClass">
          <!-- 히스토리 탭 -->
          <tag-view/>
          <div class="h-full bg-white main_section_scroll" ref="uiContent">
            <vue-scroll :ops="options">
              <div class="w-full">
                <el-main class="mt-2">
                  <router-view></router-view>
                </el-main>
              </div>
            </vue-scroll>
          </div>
        </div>
      </el-container>
    </el-container>
    <!-- 푸터 영역 -->
    <el-footer
      v-if="this.$store.state.menu.flag.footerUse"
      style="height: 60px;"
      class="fixed bg-white z-10 bottom-0"
    >
      <!-- 로고, 주소, 카피 -->
      <div class="footer">
        <!-- 로고 -->
        <h2 :class="$t('footer-ci')">금호석유화학</h2>
        <!-- 주소, 카피 -->
        <div class="copy">
          <p>
            {{ $t('address') }}
            <span>{{ $t('tel') }}</span>
          </p>
          <p>Copyrigt &#169; 2018 ABACUS Co., Ltd All Rights Reserved.</p>
        </div>
      </div>
      <!-- 버튼, 사이트종류 -->
      <div class="info_policy">
        <button type="button">{{ $t('legal') }}</button>
        <button type="button" class="ml-1 mr-6">{{ $t('email') }}</button>
        <form name="siteForm">
          <p>
            <select>
              <option v-for="(site, idx) in siteList" :key="`site_${idx}`">{{ site.name }}</option>
            </select>
          </p>
          <button type="button">Go</button>
        </form>
      </div>
    </el-footer>
  </el-container>
</template>

<script>
import BookMark from '../components/BookMark.vue'
import Sidebar from '../components/Sidebar'
import ThemeSelect from '../components/ThemeSelect'
import store from '@/store'
import _ from 'lodash'
import envs from '@/envs'
import request from '@/utils/request'
import axios from 'axios'
import TagView from '@/components/TagView'
import ColorSelector from '@/Layout/components/ColorSelector'
import localStore from '@/utils/localStore'
import Message from '@/utils/message'
import { saveMyMenu } from '@/api/common/user'
import { getScrollOption } from '@/utils/scroll'
import { setBodyThemeDark, clearBodyThemeDark } from '@/utils/themeBodyDark'

// API 연동을 위한 모듈들을 window 스코프에 등록
window.request = request
window.axios = axios

export default {
  name: 'LayoutPC',
  components: {
    BookMark,
    Sidebar,
    ThemeSelect,
    TagView,
    ColorSelector
  },
  data() {
    return {
      locales: envs.framework.supportLocales,
      color: 'default',
      colors: [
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
        },
        {
          id: 'ui_framework_color_type_02',
          name: '컬러 타입 2',
          mainColorClass: 'color_03',
          colorSet: require('@/assets/theme/default/color02.less')
        }
      ],
      options: {},
      siteList: [{ name: '사이트1' }, { name: '사이트2' }, { name: '사이트3' }],
      bookMarkMenuInfo: [], // 북마크 저장시 사용할 현재 메뉴 정보
      sideBookMarkMenu: false, // 초기 side 북마크 값
      bookMark: false, // 북마크 별 초기 값
      userName: '',
      themeMode: 'light'
    }
  },
  watch: {
    // 선택한 메뉴에 따라 좌측 사이드 바의 상태도 변경 되어야 한다.
    $route(to) {
      // 메뉴 정보를 확인하고, 확인 간 자신의 메뉴의 1depth 정보를 추출하고, 이를 적용해야 함
      this.changeRoute()
    },
    // 메뉴를 다시 불러올 경우 현재 위치를 기준으로 다시 재 구성
    '$store.state.menu.menus'(newVal, oldVal) {
      if (newVal.length !== 0) this.changeRoute()
    },
    // 현재 화면 path 가 변경될 경우 실행되는 함수
    '$store.state.log.path'(newVal) {
      this.setBookMarkStar(newVal)
    },
    '$store.state.user.userName'(newVal) {
      this.userName = newVal
    },
    themeMode: {
      immediate: true,
      handler(val) {
        setBodyThemeDark(val === 'dark')
      }
    }
  },
  computed: {
    // System name 적용하는 부분
    systemName() {
      return envs.name
    },
    // Store에서 1depth 메뉴 리스트 가져오기
    highMenus() {
      return store.state.menu.menus.filter(menu => (menu.menulevel | 0) === 1)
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
      // 권한 별로 출력이 가능 여부를 제어할 경우 이를 사용한다.
      if (store.getters.roles.indexOf('admin') !== -1) return true
      return false
    },
    isSigned() {
      // login session이 있을 경우 token 값이 존재한다.
      return !!store.getters.token
    },
    // 사이드바 유무에 따른 section 가로값설정
    sectionWidthClass() {
      let asideUse = this.$store.state.menu.flag.asideUse
      let asideVisiable = this.$store.state.menu.flag.asideVisiable
      // let parentMenu = this.$store.state.menu.selectedMenu.menu_id
      // router 내 meta 값과, 1depth 메뉴 여부를 확인하여 contents 영역 width를 구성
      return asideUse && asideVisiable ? 'section_width_onSideber' : 'section_width_offSideber'
    }
  },
  created() {
    this.scrollOps()
    // 이전에 저장된 컬러 값이 있을 경우 가져와 반영한다.
    let localSavedColor = localStore.get('pc-atype-color')
    if (localSavedColor) this.color = localSavedColor
    const savedMode = localStore.get('pc-atype-theme-mode')
    if (savedMode === 'dark' || savedMode === 'light') this.themeMode = savedMode
  },
  mounted() {
    this.changeRoute()
  },
  methods: {
    changeParentMenu(menu) {
      store.dispatch('SetSelectedMenu', menu)
      if (!menu.children) {
        // 하위 메뉴가 없을 경우, 그곳으로 redirect 한다.
        this.$router.push(menu.href)
        store.dispatch('SetShowAsideMenu', false)
      } else {
        // 상단 메뉴를 선택할 경우 무조건 메뉴를 출력한다.
        store.dispatch('SetShowAsideMenu', true)
      }
      this.$nextTick(() => {
        jglib.callResizeEvent()
      })
    },
    changeLocale(command) {
      store.dispatch('SetLocale', command)
    },
    changeRoute() {
      let currentUrl = this.$route.path
      // 각 1depth 아래 메뉴들을 찾는 기능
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
      for (let highMenu of this.highMenus) {
        if (deepSearchMenuTree(highMenu)) {
          store.dispatch('SetSelectedMenu', highMenu)
          break
        }
      }
    },
    // 컬러 버튼을 선택했을때 실행되는 메소드
    changeUiColor(type) {
      this.color = type.id
      // 컬러 값 로컬에 저장
      localStore.set('pc-atype-color', this.color)
    },
    changeThemeMode(mode) {
      this.themeMode = mode
      localStore.set('pc-atype-theme-mode', mode)
    },
    // 즐겨찾기 선택했을때 별모양 체크 여부
    toggleBookMark() {
      this.bookMark = !this.bookMark // 북마크의 값을 반전시켜준다.
      // 현재 메뉴 정보를 전체 메뉴에서 찾아온다
      this.bookMarkMenuInfo = _.cloneDeep(
        this.$store.state.menu.menus.find(menuItem => {
          return menuItem.href === this.$store.state.log.path
        })
      )
      // 북마크 값이 true 이면
      if (this.bookMark) {
        // 추가하는 메뉴는 무조건 1레벨로 추가한다.
        this.bookMarkMenuInfo.menulevel = 1
        this.bookMarkMenuInfo.prnt_menu_id = '#'
        // 마이메뉴 상에서 생성된 메뉴와 구분하기 위한 데이터 셋팅
        this.bookMarkMenuInfo['node_type'] = 'M'
        let bookMarkSaveData = {
          created: [],
          retrieveData: { userId: this.$store.state.user.userId }
        } // 신규로 마이메뉴 추가
        bookMarkSaveData.created.push(this.bookMarkMenuInfo)
        saveMyMenu(bookMarkSaveData)
          .then(res => {
            this.getMyMenu()
            Message.success('즐겨찾기 메뉴가 추가되었습니다.') // 성공시 메시지를 표시한다.
          })
          .catch(() => {
            this.bookmark = !this.bookMark // API 에러시 북마크 상태 원래대로 되돌림
            Message.err('잠시 후 다시 시도해주세요.') // API 에러시 메시지를 표시한다
          })
      } else {
        // 북마크 값이 false 이면
        let bookMarkSaveData = {
          deleted: [],
          retrieveData: { userId: this.$store.state.user.userId }
        } // 기존에 존재하던 마이메뉴 삭제
        bookMarkSaveData.deleted.push(this.bookMarkMenuInfo)
        saveMyMenu(bookMarkSaveData)
          .then(res => {
            this.getMyMenu()
            Message.success('즐겨찾기 메뉴가 삭제되었습니다.') // 성공시 메시지를 표시한다
          })
          .catch(() => {
            this.bookmark = !this.bookMark // API 에러시 북마크 상태 원래대로 되돌림
            Message.err('잠시 후 다시 시도해주세요.') // API 에러시 메시지를 표시한다
          })
      }
    },
    // 즐겨찾기 리스트 선택했을 때 사이드 메뉴 노출 여부
    bookMarkSideMenu() {
      store.dispatch('ToggleMyMenuVisible')
    },
    // 화면 로드시 초기 북마크 셋팅 함수
    setBookMarkStar(targetVal) {
      // 현재 화면이 마이 메뉴에 속한 메뉴인지 확인한다
      var bookMarkMenu = this.$store.state.user.myMenu.find(menuItem => {
        return menuItem.href === targetVal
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
        this.setBookMarkStar(this.$store.state.log.path) // myMenuList 조회가 성공하면, 현재 화면에 대한 bookMark 셋팅을 해준다.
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
@import '../../assets/main.less';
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

.el-aside {
  text-align: left;
  line-height: 200px;
}

.el-header,
.el-footer {
  width: 100%;
  min-width: 1024px;
}

// .el-container {
//   min-height: 840px;
// }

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
    background-color: #f9931e;
  }
}
</style>
