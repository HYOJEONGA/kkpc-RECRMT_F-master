/**
 * 점검 로직이 필요할 경우 이곳에 정리
 */
import envs from '@/envs'

let useAPIFlag = {
  KKPC: true
}

export function isMobile() {
  var mobileArr = [
    'iPhone',
    'iPod',
    'BlackBerry',
    'Android',
    'Windows CE',
    'LG',
    'MOT',
    'SAMSUNG',
    'SonyEricsson'
  ]

  for (var txt in mobileArr) {
    if (navigator.userAgent.match(mobileArr[txt]) != null) {
      return true
    }
  }

  return false
}

export function getAgentType() {
  var agentTypes = ['Electron', 'Cordova', 'Android', 'iOS', 'Windows', 'OSX']

  let checkedTypes = []

  for (var idx in agentTypes) {
    if (navigator.userAgent.match(agentTypes[idx]) != null) {
      checkedTypes.push(agentTypes[idx])
    }
  }

  if (checkedTypes.includes('Electron')) return 'Electron'
  if (checkedTypes.includes('Cordova')) return 'HybridWeb'
  if (checkedTypes.includes('Android') || checkedTypes.includes('iOS')) {
    return 'MobileWeb'
  }

  return 'PCWeb'
}

export function isDevelopment() {
  return process.env.NODE_ENV !== 'production'
}

export function isIE() {
  let userAgent = typeof navigator !== 'undefined' ? navigator.userAgent : ''
  return /Trident/.test(userAgent)
}

export function isUseAPI() {
  // local 개발 환경 flag
  var isLocal = process.env.NODE_ENV !== 'production'

  if (envs.framework.onlyMockup) return false

  return !isLocal || envs.framework.useRestfulMockup
}

export function isUseTargetServiceAPI(target, option) {
  // local 개발 환경 flag
  var isLocal = process.env.NODE_ENV !== 'production'

  // option에 (true 혹은 object) 값이 있을 경우 개발이 완료됨을 의미하고, 이 값이 false이나 없을 경우 무조건 Mockup만 실행
  if (!option) {
    return false
  }
  if (isLocal && option.notUseLocal) {
    return false
  }

  return !isLocal || envs.framework.useRestfulMockup || !!useAPIFlag[target]
}

// 아이디 검사를 위한 정규식
// 4-12자의 영문 대소문자 숫자 로만 입력 가능
export function isUserId(userId) {
  var regId = /^[a-zA-Z0-9]{4,12}$/

  if (regId.test(userId)) {
    return true
  }

  return false
}

// 비밀번호 검사를 위한 정규식
// 8~20자의 영문 대소문자와 숫자 로만 입력 가능
export function isPw(pw) {
  var regPw = /^[a-zA-Z0-9]{8,20}$/

  if (regPw.test(pw)) {
    return true
  }

  return false
}

// email 검사를 위한 정규식
export function isEmail(email) {
  var regEmail = /^[0-9a-zA-Z]([-_.]?[0-9a-zA-Z])*@[0-9a-zA-Z]([-_.]?[0-9a-zA-Z])*.[a-zA-Z]{2,3}$/i

  if (regEmail.test(email)) {
    return true
  }

  return false
}

// 휴대폰번호 검사를 위한 정규식
export function isPhoneNumber(phoneNumber, useSeparator) {
  var regPhoneNumber = /^(01[016789]{1}|02|0[3-9]{1}[0-9]{1})([0-9]{3,4})([0-9]{4})$/
  if (useSeparator) {
    regPhoneNumber = /^(01[016789]{1}|02|0[3-9]{1}[0-9]{1})(-|\.)([0-9]{3,4})(-|\.)([0-9]{4})$/
  }

  if (regPhoneNumber.test(phoneNumber)) {
    return true
  }

  return false
}

// url 검사를 위한 정규식
export function isUrl(urlAdd) {
  var regUrl = /^(https?):\/\/([0-9a-zA-Z|-]+\.)+[a-zA-Z]{2,6}(|:[0-9]+)?(\/\S*)?/

  if (regUrl.test(urlAdd)) {
    return true
  }

  return false
}
