<template>
  <el-container>
    <!-- 헤더 영역 -->
    <el-header style="height: 55px;" class="fixed z-10">
      <!-- 로고, 기본메뉴 영역 -->
      <div class="top">
        <!-- 로고 -->
        <h1 class="logo">
          <router-link to="/" :class="$t('header-ci')">금호석유화학</router-link>
        </h1>
        <!-- UI Framework -->
        <p>{{ systemName }}</p>
        <!-- 기본메뉴 -->
        <ul class="util">
          <!-- 알림 -->
          <li>
            <el-badge :value="4" class="badge_bell">
              <router-link to="/">
                <span class="icon_bell"></span>
              </router-link>
            </el-badge>
          </li>
          <!-- 메일 알림 -->
          <li>
            <el-badge :value="7" class="badge_message">
              <router-link to="/">
                <span class="icon_message"></span>
              </router-link>
            </el-badge>
          </li>
          <!-- 타입 설정 -->
          <li>
            <theme-select/>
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
          <li class="dashboard_full_icon dtype_icon_color">
            <div class>
              <button class="el-icon-rank" @click="callFullscreen"></button>
            </div>
          </li>
          <!-- 즐겨찾기 on/off 버튼 -->
          <li class="gnb_bookmark">
            <button
              type="button"
              class="el-icon-star-on bookmark_star"
              v-if="bookMark"
              @click="toggleBookMark"
            ></button>
            <button
              type="button"
              class="el-icon-star-off bookmark_star"
              v-if="!bookMark"
              @click="toggleBookMark"
            ></button>
          </li>
          <!-- 클릭했을 때 즐겨찾기 메뉴 나옴 -->
          <li class="gnb_bookmark bookmark_menu_btn">
            <button type="button" class="el-icon-tickets" @click="bookMarkSideMenu"></button>
          </li>
          <!-- 로그인, 로그아웃 -->
          <li class="logout_btn">
            <router-link to="/logout">
              <span class="icon_logout"></span>
            </router-link>
          </li>
        </ul>
      </div>
      <!-- 네비 메뉴 영역 -->
      <div class="gnb">
        <ul>
          <!-- 1depth 메뉴 생성 부 -->
          <li
            v-for="menu in highMenus"
            :key="'menu_1depth_' + menu.menu_id"
            @click="changeParentMenu(menu)"
          >
            <router-link :to="menu.href">{{ $t(menu.menu_id) }}</router-link>
          </li>
        </ul>
      </div>
    </el-header>
    <!-- 컨텐츠 영역 -->
    <el-container class="fixed_margin z-20">
      <!-- 사이드 메뉴 영역 -->
      <sidebar :menus="childrenMenus"/>
      <!-- 즐겨찾기 사이드 영역 -->
      <book-mark v-if="this.$store.state.menu.flag.myMenuVisible"/>
      <el-container>
        <div class="fixed fixed_side_height" :class="sectionWidthClass">
          <div class="h-full bg-white main_section_scroll" ref="uiContent">
            <vue-scroll :ops="options">
              <el-main>
                <router-view/>
              </el-main>
            </vue-scroll>
          </div>
        </div>
      </el-container>
    </el-container>
    <!-- 푸터 영역 -->
    <el-footer style="height: 60px;" class="fixed z-10 bottom-0">
      <!-- 로고 -->
      <p class="logo_btm absolute" :class="$t('footer-ci')">금호석유화학</p>
      <!-- 주소, 카피 -->
      <div class="footer_copy text-left">
        <p>
          {{ $t('address') }}
          <span>{{ $t('tel') }}</span>
        </p>
        <p>Copyrigt &#169; 2018 ABACUS Co., Ltd All Rights Reserved.</p>
      </div>
      <!-- 버튼, 사이트종류 -->
      <div class="info_policy">
        <button type="button">{{ $t('legal') }}</button>
        <button type="button" class="ml-1 mr-6">{{ $t('email') }}</button>
        <form name="siteForm">
          <select>
            <option v-for="(site, idx) in siteList" :key="`site_${idx}`">{{ site.name }}</option>
          </select>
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
import envs from '@/envs'
import store from '@/store'
import Message from '@/utils/message'
import { saveMyMenu } from '@/api/common/user'
import { getScrollOption } from '@/utils/scroll'

export default {
  name: 'LayoutPC',
  components: {
    BookMark,
    Sidebar,
    ThemeSelect
  },
  data() {
    return {
      locales: envs.framework.supportLocales,
      options: {},
      siteList: [{ name: '사이트1' }, { name: '사이트2' }, { name: '사이트3' }],
      bookMarkMenuInfo: [], // 북마크 저장시 사용할 현재 메뉴 정보
      sideBookMarkMenu: false, // 초기 side 북마크 값
      bookMark: false // 북마크 별 초기 값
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
      // 선택된 메뉴가 변경될 경우 bookmark 정보 재셋팅
      // 마이 메뉴 리스트에서 현재 화면 path 가 존재하는지 확인한다.
      var bookMarkMenu = this.$store.state.user.myMenu.find(menuItem => {
        return menuItem.href === newVal
      })
      if (bookMarkMenu) {
        // 존재할 경우 북마크 별 칠해준다.
        this.bookMark = true
      } else {
        // 존재하지 않으면 북마크 별 비워준다.
        this.bookMark = false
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
      return this.$store.state.menu.menus.filter(
        menu => (menu.menulevel | 0) === 1
      )
    },
    childrenMenus() {
      var currentMenu = this.$store.state.menu.selectedMenu.menu_id
      if (!currentMenu) currentMenu = envs.framework.template.home

      var childrenMenus = []
      var targetMenu = _.find(this.$store.state.menu.treeMenus, {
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
      return asideUse && asideVisiable
        ? 'section_width_onSideber'
        : 'section_width_offSideber'
    }
  },
  created() {
    this.scrollOps()
  },
  mounted() {
    this.changeRoute()
  },
  methods: {
    changeParentMenu(menu) {
      this.$store.dispatch('SetSelectedMenu', menu)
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
    toggleSideMenu() {
      this.$store.dispatch('ToggleAsideMenuVisiable')
      this.$nextTick(() => {
        jglib.callResizeEvent()
      })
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
    setBookMarkStar() {
      // store 내 myMenu 리스트에 현재 화면이 있는지 체크한다.
      var bookMarkMenu = this.$store.state.user.myMenu.find(menuItem => {
        return menuItem.href === this.$store.state.log.path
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
  }
}
</script>

<style lang="less">
@import '../../assets/main.less';
@import '../../assets/theme/dtype/main.less';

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

.el-main {
  padding: 1rem;
}
</style>
