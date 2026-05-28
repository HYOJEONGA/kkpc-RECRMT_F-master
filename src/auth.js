/**
 * page 별 권한 관리를 위한 로직 구성
 */
import router from './router'
import store from './store'

// 최초 redirect 없이 바로 들어갈 수 있는 위치
const whiteList = [
  '/',
  '/dashboard',
  '/blank',
  '/mobile',
  '/login',
  '/not-found',
  '/phoneCertificate',
  '/regist',
  '/web',
  '/web/templete'
]

// 템플릿 페이지는 로그인/메뉴와 무관하게 진입 허용
function isTemplateRoute(to) {
  if (!to) return false
  if (typeof to.path === 'string' && to.path.indexOf('/web/templete/') === 0) return true
  if (typeof to.path === 'string' && /^\/ess\/(templates|Template\d+)/.test(to.path)) return true
  if (typeof to.name === 'string' && to.name.indexOf('Template') === 0) return true
  if (typeof to.name === 'string' && to.name.indexOf('EssTemplate') === 0) return true
  return false
}

router.beforeEach((to, from, next) => {
  let menus = store.state.menu.menus

  // [향후 백엔드 연동 시 참고]
  // 로그인 -> 권한 조회 -> 권한별 메뉴 조회가 적용되면,
  // menus가 비어있을 때 단순 not-found로 보내지 말고
  // 1) 세션 유효성 확인
  // 2) store.dispatch('BootstrapAuthorization')
  // 3) 권한 메뉴 로딩 완료 후 라우팅 판단
  // 순서로 변경한다.

  // 템플릿은 권한/메뉴 체크를 우회한다.
  if (isTemplateRoute(to)) {
    next()
    return
  }

  if (menus.length !== 0) {
    // 메뉴가 서버에서 불러올 경우
    let targetMenu = _.find(menus, { href: to.path })
    if (!targetMenu) {
      next('/not-found')
    } else {
      next()
    }
  } else {
    // 메뉴가 서버에서 불러오지 않은 경우. 최초 실행 될 때 수행되는 부분
    if (whiteList.indexOf(to.path) !== -1) {
      next()
    } else {
      next('/not-found')
    }
  }
})
