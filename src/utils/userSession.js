import envs from '@/envs'

/** 로그인 세션 유지 시간 — 1시간(ms) */
export const USER_SESSION_TTL_MS = 60 * 60 * 1000

const SESSION_STORAGE_KEY = envs.systemId + '_recrmtUserSession'

/**
 * 로그인 성공·세션 복구 시 사용자 정보를 localStorage에 TTL과 함께 저장한다.
 * 새로고침 후 서버 세션 조회 API가 실패해도 헤더 표시용 userInfo를 복원할 수 있다.
 * @param {Object} userInfo mapRecrmtAccountToUserInfo 적용 후 store userInfo
 */
export function saveUserSession(userInfo) {
  if (!userInfo || typeof userInfo !== 'object') {
    return
  }
  const payload = {
    expiresAt: Date.now() + USER_SESSION_TTL_MS,
    userInfo: userInfo
  }
  try {
    localStorage.setItem(SESSION_STORAGE_KEY, JSON.stringify(payload))
  } catch (e) {
    console.warn('[userSession] save failed', e)
  }
}

/**
 * TTL·userId 일치 여부를 확인한 뒤 저장된 userInfo를 반환한다.
 * @param {string} [expectedUserId] Token 쿠키 userId — 불일치 시 null
 * @returns {Object|null}
 */
export function loadUserSession(expectedUserId) {
  try {
    const raw = localStorage.getItem(SESSION_STORAGE_KEY)
    if (!raw) {
      return null
    }
    const payload = JSON.parse(raw)
    if (!payload || !payload.userInfo || !payload.expiresAt) {
      clearUserSession()
      return null
    }
    if (Date.now() > payload.expiresAt) {
      clearUserSession()
      return null
    }
    if (
      expectedUserId &&
      payload.userInfo.PERNR_T &&
      payload.userInfo.PERNR_T !== expectedUserId
    ) {
      return null
    }
    return payload.userInfo
  } catch (e) {
    clearUserSession()
    return null
  }
}

/** 로그아웃·세션 만료 시 저장된 사용자 세션을 제거한다. */
export function clearUserSession() {
  try {
    localStorage.removeItem(SESSION_STORAGE_KEY)
  } catch (e) {
    console.warn('[userSession] clear failed', e)
  }
}
