import menuMockupData from './mock/menu.json'
import request from '@/utils/request'
import { isUseAPI, isUseTargetServiceAPI } from '@/utils/check'
import axios from 'axios'
import store from '@/store'

/**
 * 로그인 사용자 메뉴 — RECRMT DB(SSYS120T/121T) 전용.
 * mock menu.json · 웹템플릿 · 대시보드/예제 정적 메뉴는 사용하지 않음.
 */
export function getMenus(isMobile = false) {
  if (isUseTargetServiceAPI('KKPC', true)) {
    return loadBackendMenus(isMobile).catch((err) => {
      console.warn('[menu] backend menu load failed', err)
      return []
    })
  }
  return Promise.resolve([])
}

/**
 * 백엔드 메뉴 호출 (RECRMT-SVC MenuController) 후 프론트 메뉴 스키마로 정규화한다.
 *
 * 호출 API (반드시 POST, GET 시 405):
 *  - 개발: POST /kkpc/menu/selectTopMenuList  (vue devServer → 9040/menu/...)
 *  - WAS:  POST /menu/selectTopMenuList
 *  - POST /menu/selectLeftMenuList    : 권한 가능한 3 depth 화면 + 부모 메뉴 + SYS_SCRN_URI
 *
 * 두 응답을 sysMenuId 기준으로 dedupe 하여 하나의 평면 배열로 합친다.
 * 응답이 비어있거나 IsSucceed=false 인 경우 빈 배열을 반환하여 정적 메뉴만 노출되도록 한다.
 *
 * @param {boolean} isMobile 모바일 여부 (현재 백엔드는 동일 엔드포인트, 향후 분기 시 사용)
 * @returns {Promise<Array>} 프론트 menu 스키마(평면 배열)
 */
function buildMenuRequestPayload(extra = {}) {
  const userState = store.state.user || {}
  const ui = userState.userInfo && typeof userState.userInfo === 'object' ? userState.userInfo : {}
  const userId =
    ui.PERNR_T ||
    ui.userId ||
    ui.UserId ||
    userState.userId ||
    ''
  const bukrs = ui.BUKRS || ui.bukrs || '1000'
  const roleList = Array.isArray(ui.roleList)
    ? ui.roleList
    : Array.isArray(userState.roles)
      ? userState.roles.map((r) => (r && (r.roleId || r.ROLE_ID || r)) || '').filter(Boolean)
      : []
  const userGrpCd = roleList.map((id) => String(id).trim()).filter(Boolean)
  return Object.assign(
    {
      userId,
      bukrs,
      userGrpCd
    },
    extra
  )
}

function loadBackendMenus(isMobile = false) {
  const topPayload = buildMenuRequestPayload()
  // left: 상위 필터 없이 전체 3depth+URI 조회 (sessionStorage 필터 시 GNB가 비는 경우 방지)
  const leftPayload = buildMenuRequestPayload()

  const callTop = request({
    url: '/menu/selectTopMenuList',
    method: 'post',
    data: topPayload,
    meta: {
      useResponseAll: true,
      useErrorMessage: false,
      useErrorConfirm: false,
      useTokenUpdate: false,
      useProgress: false
    }
  })
  const callLeft = request({
    url: '/menu/selectLeftMenuList',
    method: 'post',
    data: leftPayload,
    meta: {
      useResponseAll: true,
      useErrorMessage: false,
      useErrorConfirm: false,
      useTokenUpdate: false,
      useProgress: false
    }
  })

  return Promise.all([callTop, callLeft]).then(([topRes, leftRes]) => {
    const topRows = extractJsonObjectData(topRes)
    const leftRows = extractJsonObjectData(leftRes)

    const merged = {}

    // selectTopMenuList: 메뉴 골격 + SSYS110T.SYS_SCRN_URI(직접 연결된 경우)
    topRows.forEach((row) => {
      const item = mapBackendTopRow(row)
      if (item && item.menu_id && !merged[item.menu_id]) {
        merged[item.menu_id] = item
      }
    })

    // selectLeftMenuList: 3 depth 화면 + 부모 + SYS_SCRN_URI(SSYS122T 또는 CLNG_SYS_SCRN_ID 경로)
    leftRows.forEach((row) => {
      const item = mapBackendLeftRow(row)
      if (!item || !item.menu_id) return
      if (merged[item.menu_id]) {
        const cur = merged[item.menu_id]
        // 신규 row에 화면 URI가 있으면 href·sysScrnUri 보강
        if (!cur.href || String(cur.href).startsWith('#bk-')) {
          if (item.href && !String(item.href).startsWith('#bk-')) {
            cur.href = item.href
          }
        }
        if (!cur.sysScrnUri && item.sysScrnUri) {
          cur.sysScrnUri = item.sysScrnUri
        }
      } else {
        merged[item.menu_id] = item
      }
    })

    return sortMenusForTree(Object.values(merged))
  })
}

/**
 * 트리 구성용 정렬 (menulevel → sort → menu_id).
 */
function sortMenusForTree(menus) {
  if (!Array.isArray(menus)) return []
  return menus.slice().sort((a, b) => {
    const la = a.menulevel | 0
    const lb = b.menulevel | 0
    if (la !== lb) return la - lb
    const sa = a.sort | 0
    const sb = b.sort | 0
    if (sa !== sb) return sa - sb
    return String(a.menu_id || '').localeCompare(String(b.menu_id || ''))
  })
}

/**
 * JsonObject 응답 정규화 헬퍼.
 * - useResponseAll=true 이므로 axios response 통째로 들어옴 → response.data.{IsSucceed, Data}
 * - 백엔드 원본 List 또는 단건 객체를 모두 수용하여 항상 배열로 반환.
 */
function extractJsonObjectData(axiosResponse) {
  const body = axiosResponse && axiosResponse.data ? axiosResponse.data : null
  if (!body) return []
  if (body.IsSucceed === false) return []
  const data = body.Data !== undefined ? body.Data : body.data
  if (!data) return []
  return Array.isArray(data) ? data : [data]
}

/**
 * SSYS120T(+SSYS110T SYS_SCRN_URI) → 프론트 menu 스키마 변환 (selectTopMenuList).
 * - leaf(보통 level≥3)는 SSYS110T.SYS_SCRN_URI 를 href·sysScrnUri 로 둔다.
 * - 백엔드 응답 키는 camelCase / UPPER_SNAKE 혼재 가능.
 */
function mapBackendTopRow(row) {
  if (!row) return null
  const menuId = pickFirstValue(row, ['sysMenuId', 'SYS_MENU_ID'])
  if (!menuId) return null
  const title = pickFirstValue(row, ['sysMenuNm', 'SYS_MENU_NM']) || menuId
  const lvlRaw = pickFirstValue(row, ['sysMenuLvl', 'SYS_MENU_LVL'])
  const sortRaw = pickFirstValue(row, ['menuSortSeqc', 'MENU_SORT_SEQC'])
  const lvl = parseIntSafe(lvlRaw, 1)
  const parentRaw = pickFirstValue(row, ['hgrkSysMenuId', 'HGRK_SYS_MENU_ID'])
  const parentId = parentRaw || (lvl <= 1 ? '#' : '')
  const scrnUri = pickFirstValue(row, [
    'sysScrnUri',
    'SYS_SCRN_URI',
    'clngSysPgmUri',
    'CLNG_SYS_PGM_URI'])
  return {
    href: lvl >= 3 ? scrnUri || ('#bk-' + menuId) : '#bk-' + menuId,
    sysScrnUri: scrnUri,
    menu_id: menuId,
    prnt_menu_id: parentId,
    menulevel: lvl,
    sort: parseIntSafe(sortRaw, 0),
    title: title,
    title_eng: title
  }
}

/**
 * SSYS120T+SSYS122T+SSYS110T 조인 결과 → 프론트 menu 스키마 변환 (selectLeftMenuList).
 * - 3 depth 항목은 SYS_SCRN_URI 를 href 로, level 1·2 는 placeholder href 사용.
 * - LEVEL 컬럼이 0(=screen) ~ 2 로 떨어지므로, screen 매칭이 있으면 menulevel 3 로 본다.
 */
function mapBackendLeftRow(row) {
  if (!row) return null
  const menuId = pickFirstValue(row, ['sysMenuId', 'SYS_MENU_ID'])
  if (!menuId) return null
  const title = pickFirstValue(row, ['sysMenuNm', 'SYS_MENU_NM']) || menuId
  const sortRaw = pickFirstValue(row, ['menuSortSeqc', 'MENU_SORT_SEQC'])
  const scrnUri = pickFirstValue(row, ['sysScrnUri', 'SYS_SCRN_URI', 'clngSysPgmUri', 'CLNG_SYS_PGM_URI'])
  // selectLeftMenuList 의 LEVEL 은 anchor=0 (=화면), 1·2 는 부모 단계
  const cteLevel = parseIntSafe(pickFirstValue(row, ['LEVEL', 'level']), 0)
  const menulevel = scrnUri ? 3 : (cteLevel === 0 ? 3 : Math.max(1, 3 - cteLevel))
  const parentRaw = pickFirstValue(row, ['hgrkSysMenuId', 'HGRK_SYS_MENU_ID'])
  const parentId = parentRaw || (menulevel <= 1 ? '#' : '')
  return {
    href: scrnUri || ('#bk-' + menuId),
    sysScrnUri: scrnUri,
    menu_id: menuId,
    prnt_menu_id: parentId,
    menulevel: menulevel,
    sort: parseIntSafe(sortRaw, 0),
    title: title,
    title_eng: title
  }
}

/**
 * 객체에서 후보 키 목록 중 첫 번째로 비어있지 않은 값을 문자열로 반환한다.
 * (백엔드 키 표기 차이 흡수용 — 'sysMenuId' vs 'SYS_MENU_ID')
 */
function pickFirstValue(obj, keys) {
  if (!obj) return ''
  for (let i = 0; i < keys.length; i += 1) {
    const v = obj[keys[i]]
    if (v !== undefined && v !== null && String(v).trim() !== '') {
      return String(v).trim()
    }
  }
  return ''
}

/**
 * 정수 안전 파싱 (NaN 시 기본값 반환).
 */
function parseIntSafe(value, defaultValue) {
  const n = parseInt(value, 10)
  return Number.isNaN(n) ? defaultValue : n
}

/**
 * [향후 백엔드 연동용 - 현재 미사용]
 * 사용자 권한 기반으로 프로그램(메뉴) 목록을 조회한다.
 *
 * @param {Object} payload
 * @param {string[]} payload.roles 사용자 권한 목록
 * @param {boolean} payload.isMobile 모바일 메뉴 여부
 *
 * 예상 응답: getMenus()와 동일한 메뉴 스키마 배열
 * - href
 * - menu_id
 * - prnt_menu_id
 * - menulevel
 * - title / title_eng
 */
export function getMenusByRoles(payload = {}) {
  const roles = Array.isArray(payload.roles) ? payload.roles : []
  const isMobile = !!payload.isMobile

  if (isUseTargetServiceAPI('KKPC', true)) {
    // TODO(BE): 실제 권한별 메뉴 API 경로/파라미터 규격으로 교체
    return request({
      url: '/api/common/menu/by-role',
      method: 'post',
      data: {
        roles,
        isMobile
      }
    })
  }

  // local/mock 환경은 기존 전체 메뉴 조회 로직 재사용
  return getMenus(isMobile)
}

export function getMenusPerPage(reqData) {
  if (!reqData) reqData = {}
  if (!reqData.itemsPerPage) reqData.itemsPerPage = 10
  if (!reqData.currentPage) reqData.currentPage = 1

  let params = {
    _start: (reqData.currentPage - 1) * reqData.itemsPerPage,
    _limit: reqData.itemsPerPage
  }

  // local 개발 환경이 아닐 경우, 무조건 서버를 조회해야 함
  if (isUseAPI()) {
    return request({
      url: '/menu',
      method: 'get',
      params
    })
  }

  // restful api를 사용하지 않을 경우
  return new Promise(function (resolve, reject) {
    var success = []
    success = _.cloneDeep(menuMockupData).slice(
      params._start,
      params._start + params._limit
    )
    for (let row of success) row.count = _.random(100)
    resolve(success)
  })
}

export function getMenusCount() {
  if (isUseAPI()) {
    return request({
      url: '/woodwork/templateCount',
      method: 'get'
    })
  }

  // mockupData 에서 조회해 온 리스트 총개수를 넘긴다.
  return new Promise(function (resolve, reject) {
    var menuCnt = menuMockupData.length
    resolve(menuCnt)
  })
}

export function setMenus(saveData) {
  console.log('saveData', saveData)

  if (isUseAPI()) {
    var saveActions = []
    // 수정할 데이터들을 API 룰에 맞게 셋팅하는 함수
    var updatedAction = function (rowData) {
      return request({
        url: '/menu',
        method: 'put',
        data: rowData
      })
    }

    // 추가할 데이터들을 API 룰에 맞게 셋팅하는 함수
    var createdAction = function (rowData) {
      return request({
        url: '/menu',
        method: 'post',
        data: rowData
      })
    }

    // 삭제 데이터들을 API 룰에 맞게 셋팅하는 함수, 삭제시 id만 필요하다
    var deletedAction = function (rowData) {
      return request({
        url: '/menu',
        method: 'delete',
        data: rowData
      })
    }

    // created 에 추가할 데이터들이 담겨있으면 API 룰에 맞게 셋팅하는 함수 호출
    // 한번에 여러개의 데이터를 배열로 묶어 보낼 수 있다.
    if (saveData.created && saveData.created.length > 0) {
      saveActions.push(createdAction(saveData.created))
    }
    // updated 에 수정할 데이터들이 담겨있으면 API 룰에 맞게 셋팅하는 함수 호출
    // 한번에 여러개의 데이터를 배열로 묶어 보낼 수 있다.
    if (saveData.updated && saveData.updated.length > 0) {
      saveActions.push(updatedAction(saveData.updated))
    }
    // deleted 에 삭제할 데이터들이 담겨있으면 API 룰에 맞게 셋팅하는 함수 호출
    // 한번에 여러개의 데이터를 배열로 묶어 보낼 수 있다.
    if (saveData.deleted && saveData.deleted.length > 0) {
      saveActions.push(deletedAction(saveData.deleted))
    }

    // 추가 수정 삭제를 각각 실행할경우 한번 실행시마다 화면으로 리턴값을 넘겨주게 되므로
    // 끝나는 시점이 애매하기 때문에 all 을 이용해 한번에 넘긴다.
    // 전체가 성공했을때 then, 하나라도 실패했을때 catch 를 타게 된다.
    return axios
      .all(saveActions)
      .then(reponse => {
        return '200'
      })
      .catch(error => {
        return error
      })
  }

  return new Promise(function (resolve, reject) {
    resolve('200')
  })
}
