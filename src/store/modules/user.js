import {
  loginByPassword,
  getUserInfoBySession,
  logout,
  setSSO,
  getUserRolesBySession
} from '@/api/common/login'
import { getToken, removeToken, setToken } from '@/utils/token'
import { clearAuthTokens, saveAuthTokenResponse } from '@/utils/authToken'
import envs from '@/envs'
import {
  saveUserSession,
  loadUserSession,
  clearUserSession
} from '@/utils/userSession'
import { sendCertificateNumber, saveUsers } from '@/api/common/user'
import { getBookmarks } from '@/api/bookmark'
import i18n from '@/i18n'

/**
 * AccountVO/세션 객체에서 첫 번째 유효 문자열 필드를 반환한다.
 * 백엔드 camelCase·PascalCase·기존 SAP 필드명을 함께 지원한다.
 */
function pickAccountField(src, keys) {
  if (!src || typeof src !== 'object') {
    return ''
  }
  for (let i = 0; i < keys.length; i += 1) {
    const value = src[keys[i]]
    if (value !== undefined && value !== null && String(value).trim() !== '') {
      return String(value).trim()
    }
  }
  return ''
}

/**
 * RECRMT AccountVO → 기존 화면용 userInfo 형태로 매핑.
 * - 성명: userNm → ENAME (헤더: ENAME(userId))
 * - 부서명: deptNm → ORGTX
 * - 직위명: ofpsNm → ZCODT_T (모바일 ZCODU_T 호환)
 * @param {Object} account 로그인 응답 Data 또는 세션 사용자 객체
 * @param {string} fallbackUserId 폼 입력·토큰 아이디
 */
function mapRecrmtAccountToUserInfo(account, fallbackUserId) {
  const src = account && typeof account === 'object' ? account : {}
  const uid =
    pickAccountField(src, [
      'userId',
      'UserId',
      'PERNR_T',
      'uid',
      'UID'
    ]) ||
    fallbackUserId ||
    ''
  const name =
    pickAccountField(src, [
      'userNm',
      'UserNm',
      'userName',
      'UserName',
      'ENAME',
      'ename',
      'name',
      'kor_nm'
    ]) || uid
  const deptNm = pickAccountField(src, [
    'deptNm',
    'DeptNm',
    'deptName',
    'DeptName',
    'ORGTX',
    'orgtx'
  ])
  const ofpsNm = pickAccountField(src, [
    'ofpsNm',
    'OfpsNm',
    'ofpsName',
    'OfpsName',
    'ZCODT_T',
    'zcodt_t',
    'ZCODU_T',
    'zcodu_t'
  ])
  const bukrs =
    pickAccountField(src, ['bukrs', 'BUKRS']) || '1000'
  const roleList = Array.isArray(src.roleList)
    ? src.roleList
    : Array.isArray(src.RoleList)
      ? src.RoleList
      : []

  return Object.assign({}, src, {
    PERNR_T: uid,
    ENAME: name,
    ORGTX: deptNm,
    ZCODT_T: ofpsNm,
    ZCODU_T: ofpsNm,
    BUKRS: bukrs,
    PERSK: src.persk || src.PERSK || '01',
    roleList
  })
}

export default {
  state: {
    userId: '',
    userName: '',
    token: '',
    roles: [],
    registName: '',
    registPhoneNumber: '',
    myMenu: [],
    userInfo: {}
  },
  mutations: {
    SET_USER_ID: (state, userId) => {
      state.userId = userId
    },
    SET_USER_NAME: (state, userName) => {
      state.userName = userName
    },
    SET_TOKEN: (state, token) => {
      state.token = token
    },
    SET_ROLES: (state, roles) => {
      state.roles = roles
    },
    SET_REGIST_NAME: (state, registName) => {
      state.registName = registName
    },
    SET_REGIST_PHONE_NUMBER: (state, registPhoneNumber) => {
      state.registPhoneNumber = registPhoneNumber
    },
    SET_MY_MENU: (state, myMenuList) => {
      state.myMenu = myMenuList
    },
    SET_USER_INFO_OBJ: (state, obj) => {
      state.userInfo = obj
    },
    SET_DEV_BUKRS_IN_USER_INFO_OBJ: (state, bukrs) => {
      state.userInfo.BUKRS = bukrs
    }
  },
  actions: {
    /**
     * 비밀번호 로그인: loginByPassword → RECRMT JsonObject(IsSucceed) 판단 후 store 반영.
     */
    LoginByPassword({ commit, dispatch }, userInfo) {
      return new Promise((resolve, reject) => {
        loginByPassword(userInfo.userId, userInfo.userPassword)
          .then(response => {
            const body = response && response.data ? response.data : null

            const applyUserToStore = (sessionUser) => {
              const uid = sessionUser.PERNR_T
              commit('SET_USER_ID', uid)
              commit('SET_USER_NAME', sessionUser.ENAME)
              setToken(uid)
              commit('SET_TOKEN', uid)
              commit('SET_USER_INFO_OBJ', sessionUser)
              // 새로고침·세션 API 실패 시 1시간 이내 userInfo 복원용
              saveUserSession(sessionUser)
              dispatch('GetMyMenu')
              const BUKRS = sessionUser.BUKRS || '1000'
              document.title = `${envs.hr.BUKRS_OBJ[BUKRS].NAME} ${i18n.t('Service')}`
            }

            // RECRMT 계정 API (IsSucceed / ErrorMessage)
            if (body && Object.prototype.hasOwnProperty.call(body, 'IsSucceed')) {
              if (body.IsSucceed !== true) {
                reject(new Error(body.ErrorMessage || '로그인에 실패했습니다.'))
                return
              }
              const data = body.Data || {}
              // v2 AuthTokenVO: { accessToken, refreshToken, account }
              if (envs.framework.useJwtAuth) {
                if (!data.accessToken) {
                  reject(
                    new Error(
                      'JWT accessToken이 없습니다. kkpc-RECRMT_B_v2(9041)가 실행 중인지 확인하세요.'
                    )
                  )
                  return
                }
                saveAuthTokenResponse(data)
              }
              const account =
                data.account && typeof data.account === 'object'
                  ? data.account
                  : data
              const sessionUser = mapRecrmtAccountToUserInfo(
                account,
                userInfo.userId
              )
              applyUserToStore(sessionUser)
              if (Array.isArray(sessionUser.roleList) && sessionUser.roleList.length) {
                commit(
                  'SET_ROLES',
                  sessionUser.roleList.map((id) => ({ roleId: id }))
                )
              }
              resolve(body)
              return
            }

            // 구 프레임워크 dataSet 응답 호환
            const dataSet = body && body.dataSet ? body.dataSet : null
            if (dataSet) {
              applyUserToStore(dataSet)
              resolve(response)
              return
            }

            dispatch('SetUserInfo')
              .then(() => resolve(response))
              .catch((error) => reject(error))
          })
          .catch(error => {
            reject(error)
          })
      })
    },
    LoginBySSO({ commit, dispatch }, ssoKey) {
      // API를 통해 입력 받은 ID/Password 정보를 입력한다.
      return new Promise((resolve, reject) => {
        setSSO(ssoKey)
          .then(response => {
            // login 결과 받아온 User Information을 store에 저장한다.
            // console.log('response :', response)
            // cookie에 토큰값 저장, 토큰값이 따로 없을 경우, userId로 처리
            // console.log('sso response:', response)
            let userInfo = response.data.dataSet
            commit('SET_USER_ID', userInfo['PERNR_T'])
            commit('SET_USER_NAME', userInfo['ENAME'])
            commit('SET_TOKEN', userInfo.PERNR_T)
            commit('SET_USER_INFO_OBJ', userInfo)
            saveUserSession(
              mapRecrmtAccountToUserInfo(userInfo, userInfo.PERNR_T || '')
            )
            dispatch('GetMyMenu')
            resolve()
            // 금호석유화학그룹 채용관리서비스 내 각 회사별로 title 처리
            let BUKRS = userInfo.BUKRS
            document.title = `${envs.hr.BUKRS_OBJ[BUKRS].NAME} ${i18n.t('Service')}`
          })
          .catch(error => {
            dispatch('ClearSession')
            reject(error)
          })
      })
    },
    SetUserInfo({ commit, dispatch }) {
      // API 또는 localStorage 캐시로 User 정보를 store에 반영 (TTL 1시간)
      return new Promise((resolve, reject) => {
        const tokenUserId = getToken() || ''

        const applySessionUser = (rawUserInfo) => {
          const userInfo = mapRecrmtAccountToUserInfo(
            rawUserInfo,
            tokenUserId || (rawUserInfo && rawUserInfo.PERNR_T) || ''
          )

          commit('SET_USER_ID', userInfo['PERNR_T'])
          commit('SET_USER_NAME', userInfo['ENAME'])
          setToken(userInfo.PERNR_T)
          commit('SET_TOKEN', userInfo.PERNR_T)
          commit('SET_USER_INFO_OBJ', userInfo)
          saveUserSession(userInfo)

          dispatch('GetMyMenu')

          const BUKRS = userInfo.BUKRS
          document.title = `${envs.hr.BUKRS_OBJ[BUKRS].NAME} ${i18n.t('Service')}`
          resolve()
        }

        getUserInfoBySession()
          .then((response) => {
            const rawUserInfo = Array.isArray(response) ? response[0] : response
            applySessionUser(rawUserInfo)
          })
          .catch((error) => {
            // 서버 세션 API 미구현·만료 시 1시간 이내 localStorage 캐시로 복구
            const cachedUserInfo = loadUserSession(tokenUserId)
            if (cachedUserInfo) {
              applySessionUser(cachedUserInfo)
              return
            }
            dispatch('ClearSession')
            reject(error)
          })
      })
    },
    /**
     * [향후 백엔드 연동용 - 현재 미사용]
     * 로그인 이후 권한(Role) 조회 -> 권한별 메뉴 조회를 순차적으로 수행한다.
     *
     * 실제 적용 시점 가이드:
     * 1) LoginByPassword/LoginBySSO/SetUserInfo 성공 후 본 액션 dispatch
     * 2) 기존 dispatch('GetMenus') 호출은 제거/대체
     */
    BootstrapAuthorization({ commit, dispatch }, options = {}) {
      const isMobile = !!options.isMobile
      return new Promise((resolve, reject) => {
        getUserRolesBySession()
          .then((roleResponse) => {
            const dataSet = roleResponse && roleResponse.dataSet ? roleResponse.dataSet : {}
            const roles = Array.isArray(dataSet.roles) ? dataSet.roles : []
            commit('SET_ROLES', roles)
            return dispatch('GetMenusByRoles', { roles, isMobile })
          })
          .then(() => {
            resolve()
          })
          .catch((error) => {
            reject(error)
          })
      })
    },
    Logout({ dispatch }) {
      return new Promise((resolve, reject) => {
        logout()
        dispatch('ClearSession')
        resolve()
      })
    },
    ClearSession({ commit }) {
      commit('SET_USER_ID', '')
      commit('SET_USER_NAME', '')
      commit('SET_TOKEN', '')
      commit('SET_ROLES', [])
      commit('SET_MY_MENU', [])
      removeToken()
      clearAuthTokens()
      clearUserSession()
    },
    SendCertificateNumber({ commit }, certificateInfo) {
      return new Promise((resolve, reject) => {
        // 인증번호 발송 API를 호출한다.
        // 호출 성공시 입력된 사용자 정보 를 state 영역에 담아놓는다.
        // 회원가입시 기본 고정값으로 셋팅하기 위함
        sendCertificateNumber(
          certificateInfo.name,
          certificateInfo.fromPhoneNumber,
          certificateInfo.toPhoneNumber
        )
          .then(response => {
            commit('SET_REGIST_NAME', certificateInfo.name)
            commit('SET_REGIST_PHONE_NUMBER', certificateInfo.toPhoneNumber)
            resolve(response)
          })
          .catch(error => {
            // 호출 실패시 state 값 초기화
            commit('SET_REGIST_NAME', '')
            commit('SET_REGIST_PHONE_NUMBER', '')
            reject(error)
          })
      })
    },
    RegistUser({ commit }, saveData) {
      return new Promise((resolve, reject) => {
        // 회원가입이 완료되면 store 내 인증 관련 정보를 초기화한다.
        saveUsers(saveData)
          .then(response => {
            commit('SET_REGIST_NAME', '')
            commit('SET_REGIST_PHONE_NUMBER', '')
            resolve(response)
          })
          .catch(error => {
            reject(error)
          })
      })
    },
    GetMyMenu({ commit }) {
      return new Promise((resolve) => {
        getBookmarks()
          .then((response) => {
            commit('SET_MY_MENU', Array.isArray(response) ? response : [])
            resolve(response)
          })
          .catch(() => {
            commit('SET_MY_MENU', [])
            resolve([])
          })
      })
    },
    DevChangeUserBukrs({ commit }, bukrs) {
      commit('SET_DEV_BUKRS_IN_USER_INFO_OBJ', bukrs)
    }
  }
}
