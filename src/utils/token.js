import Cookies from 'js-cookie'
import { USER_SESSION_TTL_MS } from '@/utils/userSession'

const TokenKey = 'Token'

/** js-cookie expires(일) — USER_SESSION_TTL_MS 와 동일하게 1시간 */
const TOKEN_EXPIRES_DAYS = USER_SESSION_TTL_MS / (24 * 60 * 60 * 1000)

export function getToken () {
  return Cookies.get(TokenKey)
}

/** 로그인 userId 쿠키 — 1시간 유지 */
export function setToken (token) {
  return Cookies.set(TokenKey, token, { expires: TOKEN_EXPIRES_DAYS })
}

export function removeToken () {
  return Cookies.remove(TokenKey)
}
