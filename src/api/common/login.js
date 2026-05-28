import loginMockupData from './mock/login.json'
import request from '@/utils/request'
import { getToken } from '@/utils/token'
import { getRefreshToken, saveAuthTokenResponse } from '@/utils/authToken'
import { isUseTargetServiceAPI } from '@/utils/check'
import envs from '@/envs'

function useJwtAuth() {
  return envs.framework.useJwtAuth === true
}

/**
 * RECRMT v2: POST /account/login → Data: AuthTokenVO { accessToken, refreshToken, account }
 * RECRMT v1: Data: AccountVO (HttpSession 쿠키)
 */
export function loginByPassword(userId, password) {
  if (isUseTargetServiceAPI('KKPC', true)) {
    return request({
      url: '/account/login',
      method: 'post',
      data: {
        userId: userId,
        password: password,
        bukrs: '1000',
        returnUrl: ''
      },
      meta: {
        useErrorMessage: false,
        useResponseAll: true,
        useTokenUpdate: false,
        useAuth: false
      }
    })
  }

  return new Promise(function (resolve, reject) {
    let res = loginMockupData[userId]
    if (res) {
      resolve(res)
    } else {
      reject({ code: '401' })
    }
  })
}

/**
 * v2: GET /account/session (Bearer)
 * v1: HttpSession 기반 동일 경로
 */
export function getUserInfoBySession() {
  if (isUseTargetServiceAPI('KKPC', true)) {
    return request({
      url: '/account/session',
      method: 'get',
      meta: {
        useErrorMessage: false,
        useResponseAll: true,
        useTokenUpdate: false
      }
    }).then((response) => {
      const body = response && response.data ? response.data : null

      if (body && Object.prototype.hasOwnProperty.call(body, 'IsSucceed')) {
        if (body.IsSucceed !== true) {
          return Promise.reject(
            new Error(body.ErrorMessage || '인증이 만료되었습니다.')
          )
        }
        if (body.Data) {
          return body.Data
        }
        return Promise.reject(new Error('사용자 정보가 없습니다.'))
      }

      if (body && body.dataSet) {
        return body.dataSet
      }

      return Promise.reject(new Error('사용자 정보를 가져올 수 없습니다.'))
    })
  }

  return new Promise(function (resolve, reject) {
    let userId = getToken()
    let res = loginMockupData[userId]
    if (res) {
      resolve(res)
    } else {
      reject({ code: '401' })
    }
  })
}

/**
 * v2: refresh token 으로 access 재발급.
 */
export function refreshAuthToken() {
  const refreshToken = getRefreshToken()
  if (!refreshToken) {
    return Promise.reject(new Error('refreshToken이 없습니다.'))
  }
  return request({
    url: '/account/refresh',
    method: 'post',
    data: { refreshToken },
    meta: {
      useAuth: false,
      useErrorMessage: false,
      useResponseAll: true,
      useProgress: false
    }
  }).then((response) => {
    const body = response && response.data ? response.data : null
    if (body && body.IsSucceed === true && body.Data) {
      saveAuthTokenResponse(body.Data)
      return body.Data.accessToken
    }
    return Promise.reject(new Error((body && body.ErrorMessage) || '토큰 갱신 실패'))
  })
}

export function setSSO(ssoKey) {
  if (isUseTargetServiceAPI('KKPC', true)) {
    return request({
      url: `/api/login/session`,
      method: 'post',
      data: { ssoKey },
      meta: {
        useResponseAll: true,
        useTokenUpdate: !useJwtAuth()
      }
    })
  }
  return Promise.resolve('')
}

export function logout() {
  if (isUseTargetServiceAPI('KKPC', true)) {
    return request({
      url: '/account/logout',
      method: 'post',
      meta: {
        useAuth: useJwtAuth(),
        useErrorMessage: false
      }
    })
  }
  return Promise.resolve()
}

export function changePassword(data) {
  if (isUseTargetServiceAPI('KKPC', true)) {
    return request({
      url: '/api/login/password-change',
      method: 'post',
      data
    })
  }
  return Promise.resolve()
}

export function getUserRolesBySession() {
  if (isUseTargetServiceAPI('KKPC', true)) {
    if (useJwtAuth()) {
      return request({
        url: '/account/roles',
        method: 'get',
        meta: {
          useResponseAll: true,
          useErrorMessage: false
        }
      }).then((response) => {
        const body = response && response.data ? response.data : null
        if (body && body.IsSucceed === true) {
          const roles = Array.isArray(body.Data) ? body.Data : []
          return { dataSet: { roles } }
        }
        return { dataSet: { roles: [] } }
      })
    }
    return request({
      url: '/api/login/roles',
      method: 'get'
    })
  }
  return Promise.resolve({ dataSet: { roles: [] } })
}
