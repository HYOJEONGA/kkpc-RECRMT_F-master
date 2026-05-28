import axios from 'axios'
import { Message } from 'element-ui'
import router from '@/router'
import store from '../store'
import i18n from '@/i18n'
import envs from '@/envs'
import day from 'dayjs'
import { getToken, setToken } from '@/utils/token'
import { getAccessToken } from '@/utils/authToken'
import { refreshAuthToken } from '@/api/common/login'
import EventBus from '@/utils/eventBus'
import m from 'moment'

function useJwtAuth() {
  return envs.framework.useJwtAuth === true
}

let baseUrl = envs.buildUrl

// axios를 셋팅
if (process.env.NODE_ENV === 'development') {
  // 개발 환경일 경우 API위치를 셋팅한 곳으로 정의한다.
  baseUrl = `/${envs.framework.localReverseProxy.prefix}`
  baseUrl = baseUrl + envs.devUrl
}

// 기본 meta 값
function _getDefaultMeta() {
  return {
    useTokenUpdate: false, // 받아온 response에서 token 값을 가져와 재 셋팅을 할 경우 true로 셋팅한다.
    useAuth: true, // 인증 모듈을 사용한다. false가 되었을 경우 401 상태에서도 Login 화면으로 가지 않는다. (i18n과 같은 특별한 경우에서만 사용)
    apiVersion: envs.apiVersion, // API 버전을 호출 API 별로 정의 한다. 기본 값은 envs에 정의한 값으로 셋팅된다.
    useErrorMessage: true, // response 시, 에러가 날 경우 에러 메시지를 출력하는 여부를 셋팅한다. 기본은 true
    useSuccessMessage: false, // response 시, 성공의 경우 result 내 메시지 값을 확인하여 출력하는 여부를 셋팅한다. 기본은 false
    useResponseAll: false, // request 실행 이후, API로 돌아오는 Obj를 Axios response 전문으로 변경되어 전달한다. 기본은 false
    useProgress: true, // API 사용 간 Global Lock Progressive Bar 를 사용하는 것을 의미.
    useErrorConfirm: true, // API 사용 간 에러가 발생할 경우, Error 전문 Confirm box가 출력되는 여부
    // 선택: 트랜잭션별 성공/실패 콜백 (response 인터셉터에서 호출, .then/.catch 와 병행 가능)
    onSuccess: undefined, // (payload, axiosResponse) => void  — payload는 useResponseAll 이면 전체 response
    onError: undefined // (error) => void — 실패 시 인터셉터에서 reject 전 호출
  }
}

function patchOffset(data, offset) {
  if (!data) return
  let targetCols = envs.hr.OFFSET_TARGET
  if (Array.isArray(data)) {
    // 배열일 경우
    if (!data[0]) return
    let keys = Object.keys(data[0])
    let targets = []
    keys.forEach(key => {
      if (targetCols.indexOf(key) !== -1) targets.push(key)
    })
    data.forEach(row => {
      targets.forEach(col => {
        if (_.isNumber(row[col])) {
          row[col] += offset
        }
      })
    })
  } else {
    // 일반 Object일 경우
    let keys = Object.keys(data)
    keys.forEach(key => {
      if (typeof data[key] === 'object') {
        // 해당 key의 데이터가 Object일 경우 재귀 (배열 포함)
        patchOffset(data[key], offset)
      } else {
        if (targetCols.indexOf(key) !== -1) {
          // targetCols에 대응하는 key일 경우 offset 처리
          if (_.isNumber(data[key])) {
            data[key] += offset
          }
        }
      }
    })
  }
}

const service = axios.create({
  baseURL: baseUrl,
  timeout: 600000,
  // v1: HttpSession(JSESSIONID). v2: JWT Bearer — 쿠키 불필요
  withCredentials: !useJwtAuth()
})

// axios의 reqeust 인터셉터 진행 부
service.interceptors.request.use(
  config => {
    // 호출하는 해더 등 config 처리 부분에 정의를 하기 위해서는 이곳에서 처리
    // 차후 토큰 등 인증 정보를 넣어야 하면 이곳에 정의
    // if (store.getters.token) {
    //   config.headers['X-Token'] = getToken()
    // }
    // method get 인 경우 IE11에서 캐싱 문제로 인하여 추가
    if (config.method.toLowerCase() === 'get') {
      if (config.params === undefined) {
        config.params = {}
      }
      config.params['t'] = new Date().getTime()
    }

    let systemId = envs.systemId
    let apiVersion = envs.apiVersion
    let logKey = day().format('YYYYMMDDHHmmssSSS' + systemId + _.random(1000, 9999))
    let channel = 'WEB_' + store.state.log.agentType
    let vname = 'UI'
    let lang = i18n.locale
    let mid = store.state.log.name

    // meta 값 기본 정의
    if (!config.meta) config.meta = {}
    config.meta = Object.assign(_getDefaultMeta(), config.meta)
    config.meta.logKey = logKey

    // 인증 헤더: v2 JWT / v1 레거시 X-Auth-Token(사번)
    if (useJwtAuth()) {
      const access = getAccessToken()
      if (access) {
        config.headers['Authorization'] = `Bearer ${access}`
      }
    } else {
      config.headers['X-Auth-Token'] = getToken()
    }
    config.headers['X-APIVERSION'] = apiVersion
    config.headers['X-LOGKEY'] = logKey
    config.headers['X-CHANNEL'] = channel
    config.headers['X-VNAME'] = vname
    config.headers['X-LANG'] = lang
    config.headers['X-MID'] = mid

    // Loading 처리
    if (config.meta.useProgress) {
      EventBus.$emit('start-loading', logKey)
    }
    return config
  },
  error => {
    // 에러가 날경우 진행 부분
    console.log('[Client Error]', error) // for debug
    const reqMeta = error.config && error.config.meta
    if (reqMeta && typeof reqMeta.onError === 'function') {
      try {
        reqMeta.onError(error)
      } catch (e) {
        console.error('[request meta.onError]', e)
      }
    }

    let meta = _getDefaultMeta()
    var msg = error.message
    if (error.request && error.request.config) {
      // timeout 처럼 request가 없을 경우
      Object.assign(meta, error.request.config.meta)
    }
    if (meta.useErrorConfirm) {
      // 에러 경우 공통 에러 Confirm 창을 출력시킨다.
      store.dispatch('SetErrorMsg', {
        msg,
        status: error.request && error.request.status
      })
      store.dispatch('ShowErrorConfirm')
    }
    // 로딩 스피너 제거
    EventBus.$emit('init-loading')
    return Promise.reject(error)
  }
)

// axios의 response 인터셉터
service.interceptors.response.use(
  response => {
    let res = {}
    let meta = response.config.meta
    console.log('[UI Framework api res]', response)
    // axios를 통해 response 내역 중 data에 서버에서 response된 값이 들어온다.
    // 각각 중복 랩핑 된 내역을 처리한다.
    if (response.data && response.data.dataSet) {
      // Abacus UI Framework 기본 data set
      res = response.data.dataSet
    } else if (response.data && response.data.datas) {
      res = response.data.datas
    } else if (response.data && response.data.data) {
      res = response.data.data
    } else if (response.data && response.data.dataList) {
      res = response.data.dataList
    } else {
      res = response.data
    }
    // offset 값을 비교하여 다르면 시간 정보에 값을 재 적용해야한다.
    let wasOffset = envs.hr.WAS_TIMEZONE_OFFSET
    let localOffset = m('19830108 000000', 'YYYYMMDD HHmmss').unix() * 1000
    if (wasOffset !== localOffset) {
      // Offset 값이 맞지 않아 처리하는 로직을 수행한다.
      let offsetTime = localOffset - wasOffset // 차이 값은 분으로 구성되는데, ms로 도출한다.
      // console.log('[INFO] Offset diff', offsetTime, wasOffset, localOffset)
      patchOffset(res, offsetTime)
    }

    EventBus.$emit('end-loading', meta.logKey)
    // result를 강제로 list에 넣는 부분
    // if (response.data && response.data.result) {
    //   if (typeof res === 'object') res.result = response.data.result
    // }
    // useTokenUpdate 값이 true면 response headers 의 값을 받아와 token 값 업데이트
    if (meta.useTokenUpdate) {
      setToken(response.headers['x-auth-token'])
    }
    // useSuccessMessage 값이 true일 경우 토스트 메시지를 출력
    let warnFlag = false
    if (response.data.result) {
      if (response.data.result.code === 'W') {
        Message({
          message: response.data.result.message,
          type: 'warning',
          duration: 4 * 1000
        })
        warnFlag = true
      }
    }
    if (meta.useSuccessMessage && !warnFlag) {
      Message({
        message: response.data.result.message,
        type: 'success',
        duration: 2 * 1000
      })
    }

    if (typeof meta.onSuccess === 'function') {
      try {
        const pass = meta.useResponseAll ? response : res
        meta.onSuccess(pass, response)
      } catch (e) {
        console.error('[request meta.onSuccess]', e)
      }
    }

    // Axios 전문을 원할 경우 아래의 meta 값을 셋팅해서 사용한다.
    if (meta.useResponseAll) return response
    return res
  },
  error => {
    console.log('err', error, error.message, error.response) // for debug
    let meta = _getDefaultMeta()
    if (error.config && error.config.meta) {
      meta = error.config.meta
    } else if (error.response && error.response.config && error.response.config.meta) {
      meta = error.response.config.meta
    }

    // v2: 401 시 refresh 1회 후 재시도
    if (
      useJwtAuth() &&
      error.response &&
      error.response.status === 401 &&
      error.config &&
      !error.config._jwtRetried &&
      meta.useAuth !== false
    ) {
      error.config._jwtRetried = true
      return refreshAuthToken()
        .then((newAccess) => {
          error.config.headers['Authorization'] = `Bearer ${newAccess}`
          return service.request(error.config)
        })
        .catch((refreshErr) => {
          return Promise.reject(refreshErr)
        })
    }

    let status = '499'
    var msg = error.message
    if (error.response) {
      if (meta.useAuth !== false) {
        if (error.response.status === 401) {
          msg = '세션이 만료되었거나, 로그인이 실패되었습니다.'
          const onLoginRoute =
            router.currentRoute &&
            (router.currentRoute.path === '/login' ||
              router.currentRoute.name === 'login')
          if (!onLoginRoute) {
            store.dispatch('ClearSession')
            router.push('/login')
          }
        }
        // 세션이 종료되면, 세션 아웃 위치로 이동
        if (error.response.status === 461) {
          // 461 에러
          msg = '세션이 만료되었거나, 로그인이 실패되었습니다.'
          // session-out 페이지로 이동
          router.push('/session-out')
        }
      }

      // 금호 석유 화학 그룹 HR 프로젝트 내, Error는 Result 항목 Object로 들어옴
      let data = error.response.data
      if (data && data.result) {
        // result로 들어온 Object의 message를 기본 Text로 구성
        msg = data.result.message
      }
      status = error.response.status
    }
    // KKPC에서 SSO 인증 간 599 에러일 경우 메시지 출력은 하지 않는다.
    // 599는 SAP에 다녀오지 않고, 그룹웨어에서 SSO 문제 혹은 숫자가 아닌 값이 들어올 경우다.
    if (error.response && error.response.status === 599) {
      meta.useErrorMessage = false
      console.error('599 그룹웨어에서 사번 정보를 주지 않거나, 숫자 형식에 맞지 않습니다.')
    }

    // 에러 출력이 가용할 경우
    if (meta.useErrorMessage) {
      if (meta.useErrorConfirm) {
        // 에러 경우 공통 에러 Confirm 창을 출력시킨다.
        store.dispatch('SetErrorMsg', { msg, status })
        store.dispatch('ShowErrorConfirm')
      } else {
        Message({
          message: msg,
          type: 'error',
          duration: 5 * 1000
        })
      }
    }

    if (typeof meta.onError === 'function') {
      try {
        meta.onError(error)
      } catch (e) {
        console.error('[request meta.onError]', e)
      }
    }

    // 로딩 스피너 제거
    EventBus.$emit('init-loading')

    return Promise.reject(error)
  }
)

/**
 * axios config에 meta.onSuccess / meta.onError를 붙여 반환 (조회·저장 등 트랜잭션 분기용)
 * 예: request.get('/api/x', withTransactionCallbacks({ params: {} }, { onSuccess: (data) => {}, onError: (err) => {} }))
 */
export function withTransactionCallbacks(config = {}, { onSuccess, onError } = {}) {
  const merged = Object.assign({}, config)
  merged.meta = Object.assign(_getDefaultMeta(), config.meta || {})
  if (typeof onSuccess === 'function') merged.meta.onSuccess = onSuccess
  if (typeof onError === 'function') merged.meta.onError = onError
  return merged
}

export default service
