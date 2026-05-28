import Cookies from 'js-cookie'
import { USER_SESSION_TTL_MS } from '@/utils/userSession'

const ACCESS_KEY = 'RecrmtAccessToken'
const REFRESH_KEY = 'RecrmtRefreshToken'
const COOKIE_EXPIRES_DAYS = USER_SESSION_TTL_MS / (24 * 60 * 60 * 1000)

export function getAccessToken() {
  return Cookies.get(ACCESS_KEY) || ''
}

export function getRefreshToken() {
  return Cookies.get(REFRESH_KEY) || ''
}

export function setAuthTokens(accessToken, refreshToken) {
  if (accessToken) {
    Cookies.set(ACCESS_KEY, accessToken, { expires: COOKIE_EXPIRES_DAYS })
  }
  if (refreshToken) {
    Cookies.set(REFRESH_KEY, refreshToken, { expires: COOKIE_EXPIRES_DAYS * 7 })
  }
}

export function clearAuthTokens() {
  Cookies.remove(ACCESS_KEY)
  Cookies.remove(REFRESH_KEY)
}

/**
 * AuthTokenVO (v2 로그인/refresh 응답 Data) 저장.
 */
export function saveAuthTokenResponse(authData) {
  if (!authData || typeof authData !== 'object') {
    return
  }
  setAuthTokens(authData.accessToken, authData.refreshToken)
}
