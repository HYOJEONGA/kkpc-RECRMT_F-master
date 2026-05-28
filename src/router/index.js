import Vue from 'vue'
import store from '@/store'
import Router from 'vue-router'
import envs from '@/envs'
import NotFound from '@/views/example/404.vue'
import { isMobile } from '@/utils/check'
import Login from '@/Layout/components/Login'
import Logout from '@/Layout/components/Logout'
import Regist from '@/Layout/components/Regist'
import RouterSection from '@/Layout/components/RouterSection'
import EventHandler from '@/utils/eventHandler'

// login 검증을 위함
import { getToken } from '@/utils/token'

// 내부 router들 정의
import dashboardList from './modules/dashboardList'
import mobileList from './modules/mobileList'
import assetList from './modules/assetList'
import gridList from './modules/gridList'
// import essList from './modules/essList'
// import mssList from './modules/mssList'
// import hassList from './modules/hassList'
import webList from './modules/webList'

// 자동으로 생성되는 router
import dynamicList from './modules/views'

// 화면 변경 시, 화면 정보 및 log 정보 처리
import logger from '@/utils/log'

Vue.use(Router)

/**
 * name 작성 시 유념 사항
 * 1. name은 고유 값이어야 합니다.
 * 2. router 내 name과 .vue 내부의 name은 동일해야 합니다.
 */

// 모바일로 들어올 경우 홈 위치를 변경
let mobileMode = isMobile() && envs.framework.template.useMobile
let home = envs.framework.template.home
if (mobileMode) home = 'MobileIndex'

let router = new Router({
  routes: [
    {
      path: '/',
      name: 'home',
      component: RouterSection,
      // 최초 진입은 envs.framework.template.home(대시보드 등)으로 이동
      redirect: { name: home },
      children: [
        {
          path: 'login',
          name: 'login',
          component: Login,
          meta: {
            asideView: false,
            tagView: false,
            headerView: true,
            footerView: true
          }
        },
        {
          path: 'logout',
          name: 'logout',
          component: Logout,
          meta: { asideView: false, tagView: false }
        },
        {
          path: 'phoneCertificate',
          name: 'phoneCertificate',
          component: () => import(/* webpackChunkName: "kkpc-hr-common" */ '@/Layout/components/PhoneCertificate.vue'),
          meta: { asideView: false, tagView: false }
        },
        {
          path: 'regist',
          name: 'regist',
          component: Regist,
          meta: { asideView: false, tagView: false }
        },
        {
          path: 'about',
          name: 'about',
          // route level code-splitting
          // this generates a separate chunk (about.[hash].js) for this route
          // which is lazy-loaded when the route is visited.
          component: () => import(/* webpackChunkName: "kkpc-hr-common" */ '@/views/About.vue')
        },
        {
          path: 'fake',
          name: 'FakeDataGenerator',
          component: () => import(/* webpackChunkName: "kkpc-hr-etc" */ '@/views/FakeDataGenerator.vue')
        },
        {
          path: 'dashboard',
          name: 'dashboard',
          component: () => import(/* webpackChunkName: "kkpc-hr-etc" */ '@/views/Dashboard.vue')
        },
        {
          path: 'blank',
          redirect: { name: home }
        },
        {
          path: 'session-out',
          name: 'SessionOut',
          component: () => import(/* webpackChunkName: "kkpc-hr-common" */ '@/views/SessionOut.vue'),
          meta: { headerView: false, footerView: false }
        },
        // 특정 메뉴에 접근하지 못할 경우
        {
          path: 'not-allow',
          name: 'NotAllow',
          component: () => import(/* webpackChunkName: "kkpc-hr-common" */ '@/views/NotAllow.vue')
        },
        {
          path: 'unauthorized',
          name: 'Unauthorized',
          component: () => import(/* webpackChunkName: "kkpc-hr-common" */ '@/views/Unauthorized.vue'),
          meta: { headerView: false, footerView: false }
        }
      ]
    },
    // dashboardList,
    mobileList,
    // dynamicList,
    // assetList,
    // gridList,
    // essList,
    // mssList,
    // hassList,
    webList,
    {
      path: 'not-found',
      name: 'NotFound',
      component: NotFound
    },
    { path: '*', component: NotFound }
  ]
})

// url을 변경할 때 마다 실행되는 interceptor
// 인증 관련 interceptor는 src/auth.js에서 정의한다.
router.beforeEach((to, from, next) => {
  // 화면 이동 시, 정보를 저장
  // 메뉴 정보 유무를 확인한다. 메뉴 정보가 없을 경우, 이벤트 이후로 실행 시점을 딜레이한다.
  logger.info('Router Change...........', to)

  // popup 메뉴일 경우 router를 변경하지 않는다.
  let currentPath = to.path.replace(/^\/http/g, 'http')
  let regx = /http.*/
  try {
    if (regx.exec(to.path)[0]) {
      currentPath = regx.exec(to.path)[0]
    }
  } catch (e) {}
  let selectedMenu = _.find(store.state.menu.menus, { href: currentPath })

  // let regx = /http.*/
  // let selectedMenu = ''
  // let currentPath = ''
  // try {
  //   currentPath = regx.exec(to.path)[0]
  //   selectedMenu = _.find(store.state.menu.menus, { href: currentPath })
  // } catch (e) {}

  // Ctype 메뉴는 route가 이동되면 무조건 닫기로 구성
  store.dispatch('SetGnbBoxVisiable', false)

  logger.info('popup - to', currentPath)
  logger.info('popup - selected Menu', selectedMenu, store.state.menu.menus)
  if (selectedMenu && selectedMenu.IS_POPUP === 'X') {
    // IS_POPUP의 값이 셋팅된 경우 메뉴를 이동하지 않고 팝업으로 호출한다.
    jglib.openApprovalPopup(selectedMenu.href, selectedMenu.PTEXT)
    return
  }

  if (store.state.menu.menus.length === 0) {
    EventHandler.once(() => {
      logger.start('Router changeView, Menu Loaded :', to)
      logger.changeView(to)
    }, 'loaded-menu')
  } else {
    logger.changeView(to)
  }

  let loginWhiteList = [...envs.framework.whiteList]
  // 세션 적용 되면 이곳 로직 변경
  /* 로그인 로직 주석 처리
  if (
    !loginWhiteList.some(path => {
      return path === to.path
    })
  ) {
    // 인증 처리 세분화시 변경
    if (!getToken()) {
      let param = jglib.getUrlParams()
      if (param && param.ssokey) {
        next('/login?ssokey=' + param.ssokey)
      } else {
        next('/login')
      }
      return
    }
  }
  */

  // 각 메뉴 이동하는 곳에 따라 좌/우측 메뉴와 태그 뷰 출력을 재정의한다.
  // meta.asideView 가 명시되면 우선. 미지정 시 ESS/MSS/웹 업무 경로에서는 좌측(LNB) 메뉴 사용
  const asideByServicePath = /^\/(ess|mss|web)(\/.+)?$/i.test(to.path)
  let useAside = !!to.meta.asideView
  if (to.meta.asideView !== true && to.meta.asideView !== false) {
    useAside = asideByServicePath
  } else if (to.meta.asideView === false) {
    useAside = false
  }
  store.dispatch('SetAsideMenuUse', useAside)
  store.dispatch('SetTagViewUse', to.meta.tagView !== false)
  store.dispatch('SetHeaderUse', to.meta.headerView !== false)
  // 금호석유화학 HR에서는 footer가 기본으로 보이지 않음
  store.dispatch('SetFooterUse', !!to.meta.footerView)

  // Aside LNB가 해당 화면에 진입 시 닫히는 여부 정의
  if (to.meta.asideClose) {
    store.dispatch('SetShowAsideMenu', false)
    Vue.nextTick(() => {
      jglib.callResizeEvent()
    })
  }

  // tag-view가 해당 화면에 진입 시, 출력되는 타입 지정
  if (!to.meta.tagViewType) to.meta.tagViewType = 'ALL'
  store.dispatch('ChangeTagViewType', to.meta.tagViewType)

  next()
})

export default router
