/**
 * KKPCCommonVue.js
 * Vue 3 호환 KKPC 유틸리티 라이브러리
 * jQuery 의존성 제거, ES6 모듈 방식으로 변환
 */

// jQuery 사용 가능 여부 확인
const $ = typeof window !== 'undefined' && window.$ ? window.$ : null
const CryptoJS = typeof window !== 'undefined' && window.CryptoJS ? window.CryptoJS : null

// 기본 설정값
const defaultSetup = {
  errorViewType: 'tooltip',
  modalType: 'dialog',
  tooltipTimer: 3000,
  useClientEncrypt: false
}

// 메시지 객체
const messages = {
  common_error_title: '오류',
  common_info_title: '정보',
  common_server_error: '서버 오류가 발생했습니다.',
  common_language: 'ko',
  file_denied: '허용되지 않는 파일 형식입니다.',
  file_toobig: '파일 크기가 너무 큽니다.'
}

// ============================================
// 헬퍼 함수들 (내부용)
// ============================================

/**
 * 부모 window 객체 가져오기
 */
function getParent(win) {
  try {
    if (win.parent && win.parent !== win) {
      return win.parent
    }
  } catch (e) {
    return win
  }
  return win
}

/**
 * 모달 종료 트리거
 */
function triggerCloseModal($container) {
  if ($) {
    $($).trigger('closeModal', [$container])
  }
}

/**
 * 서버 응답 전처리 (암호화 처리 등)
 */
function preprocessSubmitResponse(response) {
  if (!response) return response

  // 암호화된 데이터 복호화 처리
  if (window.CryptoJS && response.Data && typeof response.Data === 'string') {
    try {
      const key = getCookie('AES_KEY')
      const iv = getCookie('AES_IV')
      if (key && iv) {
        const keyUtf8 = CryptoJS.enc.Utf8.parse(key)
        const ivUtf8 = CryptoJS.enc.Utf8.parse(iv)
        const decrypted = CryptoJS.AES.decrypt(response.Data, keyUtf8, {
          iv: ivUtf8,
          padding: CryptoJS.pad.Pkcs7
        })
        response.Data = JSON.parse(decrypted.toString(CryptoJS.enc.Utf8))
      }
    } catch (e) {
      console.error('Response decryption failed:', e)
    }
  }

  return response
}

/**
 * 복호화된 응답 데이터 가져오기
 */
function getDecryptedResponseData(data) {
  if (!data) return data

  if (window.CryptoJS && typeof data === 'string') {
    try {
      const key = getCookie('AES_KEY')
      const iv = getCookie('AES_IV')
      if (key && iv) {
        const keyUtf8 = CryptoJS.enc.Utf8.parse(key)
        const ivUtf8 = CryptoJS.enc.Utf8.parse(iv)
        const decrypted = CryptoJS.AES.decrypt(data, keyUtf8, {
          iv: ivUtf8,
          padding: CryptoJS.pad.Pkcs7
        })
        return JSON.parse(decrypted.toString(CryptoJS.enc.Utf8))
      }
    } catch (e) {
      console.error('Data decryption failed:', e)
    }
  }

  return data
}

/**
 * 높이를 정수로 변환 (백분율 지원)
 */
function convertHeightToIntFromPercent(percent) {
  if (!Number(percent) && String(percent).endsWith('%')) {
    const bodyHeight = typeof document !== 'undefined' ? document.body.offsetHeight : 0
    return bodyHeight * 0.01 * parseInt(String(percent).substring(0, String(percent).length - 1))
  } else {
    return percent
  }
}

/**
 * Cookie 값 가져오기
 */
function getCookie(name) {
  if (typeof document === 'undefined') return null
  const nameEQ = name + '='
  const ca = document.cookie.split(';')
  for (let i = 0; i < ca.length; i++) {
    let c = ca[i].trim()
    if (c.indexOf(nameEQ) === 0) return c.substring(nameEQ.length)
  }
  return null
}

// ============================================
// jQuery 확장 함수들 (jQuery 없을 경우 독립 함수로)
// ============================================

/**
 * URL에서 모든 파라미터를 객체로 반환
 */
export function getUrlVars() {
  const vars = {}
  const parts = window.location.href.replace(/[?&]+([^=&]+)=([^&]*)/gi, (m, key, value) => {
    vars[key] = decodeURIComponent(value)
    return ''
  })
  return vars
}

/**
 * URL에서 특정 파라미터값 반환
 */
export function getUrlVar(name) {
  const vars = getUrlVars()
  return vars[name] !== undefined ? vars[name] : ''
}

/**
 * Form 초기화 (jQuery 없을 경우 폼 엘리먼트 직접 조작)
 */
export function clearForm(selector, includeHidden = false) {
  if (!$) return
  $(selector).each(function () {
    const type = $(this).attr('type')
    if (type === 'checkbox' || type === 'radio') {
      $(this).prop('checked', false)
    } else if (type === 'hidden') {
      if (includeHidden) $(this).val('')
    } else {
      $(this).val('')
    }
  })
}

/**
 * Form을 Object로 변환
 */
export function formToObject(selector) {
  if (!$) return {}
  const obj = {}
  $(selector).find('input, select, textarea').each(function () {
    const name = $(this).attr('name')
    if (name) {
      const type = $(this).attr('type')
      if (type === 'checkbox' || type === 'radio') {
        if ($(this).prop('checked')) {
          obj[name] = $(this).val()
        }
      } else {
        obj[name] = $(this).val()
      }
    }
  })
  return obj
}

/**
 * Object 값을 바인딩
 */
export function changeObjectValue(selector, obj, callback) {
  if (!$) return
  $(selector).each(function () {
    const name = $(this).attr('name')
    if (name && obj.hasOwnProperty(name)) {
      const type = $(this).attr('type')
      if (type === 'checkbox' || type === 'radio') {
        if ($(this).val() === obj[name] || obj[name] === true) {
          $(this).prop('checked', true)
        }
      } else {
        $(this).val(obj[name])
      }
    }
  })
  if (callback) callback()
}

/**
 * Query String 문자열을 Object로 변환
 */
export function queryStringToObject(queryString) {
  const params = {}
  if (!queryString) return params

  queryString.split('&').forEach(pair => {
    const [key, value] = pair.split('=')
    if (key) {
      params[decodeURIComponent(key)] = decodeURIComponent(value || '')
    }
  })
  return params
}

/**
 * Object를 Query String으로 변환
 */
export function objectToQueryString(obj) {
  return Object.keys(obj)
    .map(key => `${encodeURIComponent(key)}=${encodeURIComponent(obj[key])}`)
    .join('&')
}

// ============================================
// Date 프로토타입 메서드들
// ============================================

/**
 * Date에 시간 추가
 */
export function addHours(date, hours) {
  const result = new Date(date)
  result.setHours(result.getHours() + hours)
  return result
}

/**
 * Date에 일 추가
 */
export function addDay(date, days) {
  const result = new Date(date)
  result.setDate(result.getDate() + days)
  return result
}

/**
 * Date에 주 추가
 */
export function addWeek(date, weeks) {
  return addDay(date, weeks * 7)
}

/**
 * Date에 월 추가
 */
export function addMonth(date, months) {
  const result = new Date(date)
  result.setMonth(result.getMonth() + months)
  return result
}

/**
 * Date에 년 추가
 */
export function addYear(date, years) {
  const result = new Date(date)
  result.setFullYear(result.getFullYear() + years)
  return result
}

/**
 * Date에서 일 차감
 */
export function minusDay(date, days) {
  return addDay(date, -days)
}

/**
 * Date에서 주 차감
 */
export function minusWeek(date, weeks) {
  return minusDay(date, weeks * 7)
}

/**
 * Date에서 월 차감
 */
export function minusMonth(date, months) {
  return addMonth(date, -months)
}

/**
 * Date에서 년 차감
 */
export function minusYear(date, years) {
  return addYear(date, -years)
}

/**
 * Date를 포맷된 문자열로 변환
 */
export function formatDate(date, format = 'yyyy-MM-dd HH:mm:ss') {
  if (!(date instanceof Date)) return ''

  const map = {
    yyyy: date.getFullYear(),
    MM: String(date.getMonth() + 1).padStart(2, '0'),
    dd: String(date.getDate()).padStart(2, '0'),
    HH: String(date.getHours()).padStart(2, '0'),
    mm: String(date.getMinutes()).padStart(2, '0'),
    ss: String(date.getSeconds()).padStart(2, '0')
  }

  return format.replace(/yyyy|MM|dd|HH|mm|ss/g, matched => map[matched])
}

// ============================================
// String 유틸리티 함수들
// ============================================

/**
 * 문자열을 Date로 변환
 */
export function stringToDate(str) {
  if (typeof str !== 'string') return null

  let date = null

  if (str.length === 10 && str.includes('-')) {
    const [y, m, d] = str.split('-')
    date = new Date(parseInt(y), parseInt(m) - 1, parseInt(d))
  } else if (str.length === 10 && str.includes('/')) {
    const [m, d, y] = str.split('/')
    date = new Date(parseInt(y), parseInt(m) - 1, parseInt(d))
  } else if (str.length >= 19 && str.includes('-')) {
    const dateTimeParts = str.split(' ')
    const [y, m, d] = dateTimeParts[0].split('-')
    const [h, mi, s] = dateTimeParts[1] ? dateTimeParts[1].split(':') : ['0', '0', '0']
    date = new Date(parseInt(y), parseInt(m) - 1, parseInt(d), parseInt(h), parseInt(mi), parseInt(s))
  } else if (str.length === 8) {
    const y = str.substring(0, 4)
    const m = str.substring(4, 6)
    const d = str.substring(6, 8)
    date = new Date(parseInt(y), parseInt(m) - 1, parseInt(d))
  }

  if (date && !isNaN(date.getTime())) {
    return date
  }

  return null
}

/**
 * 문자열 좌측 패딩
 */
export function padLeft(str, length, char = '0') {
  return String(str).padStart(length, char)
}

/**
 * 문자열 우측 패딩
 */
export function padRight(str, length, char = '0') {
  return String(str).padEnd(length, char)
}

/**
 * 문자열 길이 제한
 */
export function trimToLength(str, length) {
  return str.substring(0, length)
}

// ============================================
// 암호화/복호화 함수
// ============================================

/**
 * AES 암호화
 */
export function encryptAES(data, key, iv) {
  if (!CryptoJS) return data

  const keyUtf8 = CryptoJS.enc.Utf8.parse(key)
  const ivUtf8 = CryptoJS.enc.Utf8.parse(iv)
  const encrypted = CryptoJS.AES.encrypt(data, keyUtf8, {
    iv: ivUtf8,
    padding: CryptoJS.pad.Pkcs7
  })

  return encrypted.ciphertext.toString()
}

/**
 * AES 복호화
 */
export function decryptAES(ciphertext, key, iv) {
  if (!CryptoJS) return ciphertext

  const keyUtf8 = CryptoJS.enc.Utf8.parse(key)
  const ivUtf8 = CryptoJS.enc.Utf8.parse(iv)
  const decrypted = CryptoJS.AES.decrypt(ciphertext, keyUtf8, {
    iv: ivUtf8,
    padding: CryptoJS.pad.Pkcs7
  })

  return decrypted.toString(CryptoJS.enc.Utf8)
}

// ============================================
// 검증 함수들
// ============================================

/**
 * 날짜 유효성 검증
 */
export function isValidDate(dateStr) {
  const date = stringToDate(dateStr)
  return date !== null && date instanceof Date && !isNaN(date.getTime())
}

/**
 * 주민등록번호 유효성 검증
 */
export function isValidJuminNumber(value) {
  const str = value.replace(/-/g, '')
  if (!/^\d{13}$/.test(str)) return false

  const checkValues = '2179514731095'
  let sum = 0
  let remainder

  for (let i = 0; i < 12; i++) {
    sum += parseInt(str.charAt(i), 10) * parseInt(checkValues.charAt(i), 10)
  }

  remainder = (11 - (sum % 11)) % 10
  return remainder === parseInt(str.charAt(12), 10)
}

/**
 * 사업자번호 유효성 검증
 */
export function isValidBusinessNumber(value) {
  const str = value.replace(/-/g, '')
  if (!/^\d{10}$/.test(str)) return false

  const checkNo = '137137135'
  let sum = 0

  for (let i = 0; i < 7; i++) {
    sum += parseInt(str.charAt(i), 10) * parseInt(checkNo.charAt(i), 10)
  }

  let step2 = sum % 10
  let step3 = (parseInt(str.charAt(7), 10) * parseInt(checkNo.charAt(7), 10)) % 10
  let step4 = parseInt(str.charAt(8), 10) * parseInt(checkNo.charAt(8), 10)
  let step5 = Math.round(step4 / 10 - 0.5)
  let step6 = step4 - (step5 * 10)
  let step7 = (10 - ((step2 + step3 + step5 + step6) % 10)) % 10

  return step7 === parseInt(str.charAt(9), 10)
}

/**
 * 법인번호 유효성 검증
 */
export function isValidCorporateNumber(value) {
  const str = value.replace(/-/g, '')
  if (!/^\d{13}$/.test(str)) return false

  const checkNo = '121212121212'
  let sumRegno = 0

  for (let i = 0; i < 12; i++) {
    sumRegno += parseInt(checkNo.charAt(i), 10) * parseInt(str.charAt(i), 10)
  }

  let checkValue = (10 - (sumRegno % 10)) % 10
  return checkValue === parseInt(str.charAt(12), 10)
}

/**
 * 이메일 유효성 검증
 */
export function isValidEmail(email) {
  return /^[0-9a-zA-Z]([-_.]?[0-9a-zA-Z])*@[0-9a-zA-Z]([-_.]?[0-9a-zA-Z])*\.[a-zA-Z]{2,3}$/i.test(email)
}

/**
 * 전화번호 유효성 검증
 */
export function isValidPhoneNumber(phone) {
  if (phone.includes('-')) {
    return /^(0\d{1,3}-|)\d{3,4}-\d{4}$/.test(phone)
  } else {
    return /^(0\d{1,3}|)\d{3,4}\d{4}$/.test(phone.replace(/-/ig, ''))
  }
}

/**
 * URL 유효성 검증
 */
export function isValidUrl(url) {
  try {
    new URL(url)
    return true
  } catch (e) {
    return false
  }
}

/**
 * 숫자만 포함되어 있는지 검증
 */
export function isNumeric(value) {
  return /^-?(\d+|\d{1,3}(?:,\d{3})+)?(?:\.\d+)?$/.test(String(value).trim())
}

/**
 * 정수만 포함되어 있는지 검증
 */
export function isInteger(value) {
  return /^-?\d+$/.test(String(value).trim())
}

// ============================================
// 데이터 변환 함수들
// ============================================

/**
 * 숫자에 천 단위 콤마 추가
 */
export function numberWithComma(data) {
  if (typeof data === 'string' || typeof data === 'number') {
    return String(data).replace(/\B(?=(\d{3})+(?!\d))/g, ',')
  }
  return ''
}

/**
 * 첫 글자를 대문자로
 */
export function capitalize(str) {
  if (typeof str !== 'string') return ''
  return str.charAt(0).toUpperCase() + str.slice(1)
}

/**
 * C# DateTime 포맷 변환
 */
export function convertFromCSharpDate(csharpDate) {
  if (typeof csharpDate !== 'string' || csharpDate.length !== 21) {
    return null
  }
  return new Date(parseInt(csharpDate.substring(6, csharpDate.length - 2)))
}

/**
 * 파일 크기 포맷팅
 */
export function formatFileSize(bytes) {
  if (typeof bytes !== 'number') {
    try {
      bytes = parseInt(bytes)
    } catch (e) {
      return ''
    }
  }
  if (bytes >= 1000000000) {
    return (bytes / 1000000000).toFixed(2) + ' GB'
  }
  if (bytes >= 1000000) {
    return (bytes / 1000000).toFixed(2) + ' MB'
  }
  return (bytes / 1000).toFixed(2) + ' KB'
}

/**
 * 줄바꿈을 br 태그로 변환
 */
export function changeBr(str) {
  if (typeof str === 'string') {
    if (!str) return ''
    return str.replace(/\n/g, '<br/>')
  } else if (typeof str === 'boolean') {
    return str.toString()
  }
  return str
}

/**
 * HTML 인코딩된 문자열을 디코딩
 */
export function htmlDecode(str) {
  if (typeof str !== 'string' || !str) return str
  return str.replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&').replace(/&quot;/g, "'")
}

/**
 * Null 또는 undefined를 기본값으로 변환
 */
export function nvl(value, defaultValue = '') {
  if (value === null || value === undefined || value === '' || value === 'undefined') {
    return defaultValue
  }
  return value
}

/**
 * 나이 계산
 */
export function calculateAge(birthDateStr) {
  const birthDate = stringToDate(birthDateStr)
  if (!birthDate) return -1

  const today = new Date()
  let age = today.getFullYear() - birthDate.getFullYear()
  const monthDiff = today.getMonth() - birthDate.getMonth()

  if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())) {
    age--
  }

  return age
}

/**
 * 두 날짜 비교
 */
export function compareDates(date1Str, date2Str, allowEqual = true) {
  const d1 = stringToDate(date1Str)
  const d2 = stringToDate(date2Str)

  if (!d1 || !d2) return false

  if (allowEqual) {
    return d2 >= d1
  } else {
    return d2 > d1
  }
}

/**
 * Math.sign 폴리필 (IE 지원)
 */
export function mathSign(value) {
  if (typeof value !== 'number') {
    return Number(value) // NaN
  }
  if (value > 0) return 1
  if (value < 0) return -1
  return 0
}

/**
 * 랜덤 문자열 생성
 */
export function getRandomString() {
  if (typeof window !== 'undefined' && window.crypto && window.crypto.getRandomValues && navigator.userAgent.indexOf('Safari') === -1) {
    const a = window.crypto.getRandomValues(new Uint32Array(3))
    let token = ''
    for (let i = 0; i < a.length; i++) {
      token += a[i].toString(36)
    }
    return token
  } else {
    return (Math.random() * new Date().getTime()).toString(36).replace(/\./g, '')
  }
}

// ============================================
// 브라우저 정보 함수
// ============================================

/**
 * IE 버전 조회
 */
export function getIEVersion() {
  if (typeof window === 'undefined') return -1

  const ua = window.navigator.userAgent
  const msieIdx = ua.indexOf('MSIE ')

  if (msieIdx > 0) {
    return parseInt(ua.substring(msieIdx + 5, ua.indexOf('.', msieIdx)), 10)
  }

  if (ua.indexOf('Trident/') > 0) {
    const rvIdx = ua.indexOf('rv:')
    return parseInt(ua.substring(rvIdx + 3, ua.indexOf('.', rvIdx)), 10)
  }

  return -1
}

/**
 * IE 버전 조회 (대체 방식)
 */
export function getIEVersion2() {
  if (typeof document === 'undefined') return -1

  const doc = document.documentMode
  if (doc) {
    return doc
  }

  if (typeof window !== 'undefined') {
    const ua = window.navigator.userAgent
    if (ua.indexOf('Edge') > -1) return 'Edge'
  }

  return -1
}

/**
 * 브라우저 타입 감지
 */
export function detectBrowser() {
  if (typeof window === 'undefined') return 'unknown'

  const ua = window.navigator.userAgent

  if (ua.indexOf('Edge') > -1) return 'edge'
  if (ua.indexOf('Trident') > -1 || ua.indexOf('MSIE') > -1) return 'ie'
  if (ua.indexOf('Chrome') > -1) return 'chrome'
  if (ua.indexOf('Firefox') > -1) return 'firefox'
  if (ua.indexOf('Safari') > -1) return 'safari'
  if (ua.indexOf('Opera') > -1) return 'opera'

  return 'unknown'
}

// ============================================
// DOM/엘리먼트 조작 함수들
// ============================================

/**
 * Element의 offset 위치 조회
 */
export function getOffset(element) {
  if (!element) return { left: 0, top: 0 }

  let left = 0
  let top = 0
  let el = element

  while (el && !isNaN(el.offsetLeft) && !isNaN(el.offsetTop)) {
    left += el.offsetLeft
    top += el.offsetTop
    el = el.offsetParent
  }

  return { left, top }
}

/**
 * 배열에서 객체 찾기 (인덱스 반환)
 */
export function findArrayIndex(arr, property, value) {
  if (!Array.isArray(arr)) return -1
  return arr.findIndex(item => item[property] === value)
}

/**
 * 객체에서 속성값 찾기
 */
export function findObjectValue(obj, value) {
  for (const key in obj) {
    if (obj.hasOwnProperty(key) && obj[key] === value) {
      return key
    }
  }
  return null
}

/**
 * 배열 중복 제거
 */
export function removeDuplicates(arr) {
  return [...new Set(arr)]
}

/**
 * 컬렉션 형식으로 변환 (배열을 서버 전송 형식으로)
 */
export function convertCollectionFromArray(collectionName, array, source = {}) {
  const result = { ...source }

  array.forEach((item, index) => {
    Object.keys(item).forEach(key => {
      result[`${collectionName}[${index}].${key}`] = item[key]
    })
  })

  return result
}

/**
 * 멤버 객체 형식으로 변환
 */
export function convertMemberObjectFromObject(memberName, obj, source = {}) {
  const result = { ...source }

  Object.keys(obj).forEach(key => {
    result[`${memberName}.${key}`] = obj[key]
  })

  return result
}

// ============================================
// AJAX/HTTP 함수들
// ============================================

/**
 * Deferred Promise 반환 (호환성)
 */
export function createDeferred() {
  let resolve, reject
  const promise = new Promise((res, rej) => {
    resolve = res
    reject = rej
  })
  return { promise, resolve, reject }
}

/**
 * URL 파라미터 변환/추가
 */
export function convertParameter(url, param, value) {
  if (!url) return ''

  const [baseUrl, queryString] = url.split('?')
  const params = {}

  if (queryString) {
    queryString.split('&').forEach(pair => {
      const [key, val] = pair.split('=')
      params[key] = val
    })
  }

  params[param] = value
  const newQuery = objectToQueryString(params)

  return baseUrl + (newQuery ? `?${newQuery}` : '')
}

/**
 * 함수 동적 호출
 */
export function callFunction(functionName, ...args) {
  if (typeof window === 'undefined') return null

  const func = window[functionName]
  if (typeof func === 'function') {
    return func.apply(this, args)
  }
  return null
}

/**
 * Wait 함수 (재귀적 대기)
 */
export function wait(timeout, totalTimeout, checkFunc) {
  return new Promise((resolve, reject) => {
    if (totalTimeout <= 0) {
      reject()
    } else {
      setTimeout(() => {
        if (checkFunc && checkFunc()) {
          resolve()
        } else {
          wait(timeout, totalTimeout - timeout, checkFunc)
            .then(resolve)
            .catch(reject)
        }
      }, timeout)
    }
  })
}

// ============================================
// 유틸리티 함수들
// ============================================

/**
 * 오늘 날짜 반환
 */
export function getTodayDate(language = 'ko') {
  if (language === 'ko') {
    return formatDate(new Date(), 'yyyy-MM-dd')
  } else {
    return formatDate(new Date(), 'MM/dd/yyyy')
  }
}

/**
 * 메시지 포맷팅
 */
export function formatMessage(text, params = []) {
  let result = text
  params.forEach((param, index) => {
    result = result.replace(new RegExp(`\\{${index}\\}`, 'g'), param)
  })
  return result
}

/**
 * 설정값 관리 (setup alias)
 */
export function setup(options = null) {
  return setupConfig(options)
}

/**
 * 설정값 관리
 */
export function setupConfig(options = null) {
  if (options === null) {
    return defaultSetup
  } else {
    Object.assign(defaultSetup, options)
  }
}

/**
 * 메시지 관리
 */
export function setMessages(customMessages = {}) {
  Object.assign(messages, customMessages)
}

/**
 * 메시지 조회
 */
export function getMessage(key) {
  return messages[key] || ''
}

// ============================================
// 복합 데이터 처리 함수들 (jQuery 필요)
// ============================================

/**
 * Query String을 Object로 변환 (jQuery 확장)
 */
export function convertQueryString(obj) {
  let queryString = ''
  Object.keys(obj).forEach(name => {
    queryString += name + '=' + String(obj[name]).trim() + '&'
  })
  return queryString.substring(0, queryString.length - 1)
}

/**
 * AJAX 호출 함수
 */
export function callAjax(url, type, data, isJsonType = false, callbackSuccess = null, callbackFailure = null) {
  return new Promise((resolve, reject) => {
    const timeData = {
      Time: formatDate(new Date(), 'yyyy-MM-dd HH:mm:ss')
    }

    let sendData = { ...timeData, ...data }
    let contentType = 'application/x-www-form-urlencoded; charset=UTF-8'

    if (isJsonType) {
      sendData = JSON.stringify(sendData)
      contentType = 'application/json'
    }

    if (!$) {
      console.error('jQuery not available for AJAX call')
      reject()
      return
    }

    $.ajax({
      url: url,
      type: type,
      data: sendData,
      dataType: 'json',
      contentType: contentType,
      beforeSend: function (xhr, options) {
        if (options.type.toUpperCase() === 'GET') {
          if (CryptoJS && defaultSetup.useClientEncrypt && getCookie('AES_KEY')) {
            const arr = options.url.split('?')
            if (arr.length > 1) {
              const key = CryptoJS.enc.Utf8.parse(getCookie('AES_KEY'))
              const iv = CryptoJS.enc.Utf8.parse(getCookie('AES_IV'))
              const encrypted = CryptoJS.AES.encrypt(arr[1], key, {
                iv: iv,
                padding: CryptoJS.pad.Pkcs7
              })
              options.url = arr[0] + '?EncryptedRequest=' + encrypted.ciphertext.toString()
            }
          }
          options.data = null
        } else {
          if (options.data && CryptoJS && defaultSetup.useClientEncrypt && getCookie('AES_KEY')) {
            const key = CryptoJS.enc.Utf8.parse(getCookie('AES_KEY'))
            const iv = CryptoJS.enc.Utf8.parse(getCookie('AES_IV'))
            const encrypted = CryptoJS.AES.encrypt(options.data, key, {
              iv: iv,
              padding: CryptoJS.pad.Pkcs7
            })
            options.data = 'EncryptedRequest=' + encrypted.ciphertext.toString()
          }
        }
      },
      success: function (response, status, xhr) {
        preprocessSubmitResponse(response)
        if (callbackSuccess) {
          callbackSuccess(response, status, xhr)
        }
        if (response.IsSucceed) {
          resolve(response)
        } else {
          reject(response)
        }
      },
      error: function (xhr, status, errorThrown) {
        if (callbackFailure) {
          callbackFailure(xhr, status, errorThrown)
        } else {
          console.error('Server error:', errorThrown)
        }
        reject()
      }
    })
  })
}

/**
 * 동기 AJAX 호출 함수
 */
export function callSjax(url, type, data, isJsonType = false, callbackSuccess = null, callbackFailure = null) {
  if (!$) {
    console.error('jQuery not available for AJAX call')
    return null
  }

  let sendData = data
  let contentType = 'application/x-www-form-urlencoded; charset=UTF-8'

  if (isJsonType) {
    sendData = JSON.stringify(sendData)
    contentType = 'application/json'
  }

  let result = null

  $.ajax({
    url: url,
    type: type,
    data: sendData,
    async: false,
    dataType: 'json',
    contentType: contentType,
    beforeSend: function (xhr, options) {
      if (options.type.toUpperCase() === 'GET') {
        if (CryptoJS && defaultSetup.useClientEncrypt && getCookie('AES_KEY')) {
          const arr = options.url.split('?')
          if (arr.length > 1) {
            const key = CryptoJS.enc.Utf8.parse(getCookie('AES_KEY'))
            const iv = CryptoJS.enc.Utf8.parse(getCookie('AES_IV'))
            const encrypted = CryptoJS.AES.encrypt(arr[1], key, {
              iv: iv,
              padding: CryptoJS.pad.Pkcs7
            })
            options.url = arr[0] + '?EncryptedRequest=' + encrypted.ciphertext.toString()
          }
        }
        options.data = null
      }
    },
    success: function (response, status, xhr) {
      preprocessSubmitResponse(response)
      if (callbackSuccess) {
        callbackSuccess(response, status, xhr)
      }
      result = response
    },
    error: function (xhr, status, errorThrown) {
      if (callbackFailure) {
        callbackFailure(xhr, status, errorThrown)
      }
    }
  })

  return result
}

/**
 * Form 제출
 */
export function submitForm($form, isJsonType = false, callbackSuccess = null, callbackBeforeSubmit = null, callbackUploadProgress = null, callbackFailure = null) {
  if (!$) {
    console.error('jQuery not available for form submission')
    return null
  }

  return new Promise((resolve, reject) => {
    $form.ajaxSubmit({
      dataType: 'json',
      type: 'POST',
      beforeSubmit: function (arr, $form, options) {
        arr.forEach(item => {
          if (item.type !== 'file') {
            item.value = String(item.value).trim()
          }
        })
        if (callbackBeforeSubmit) {
          callbackBeforeSubmit(arr, $form, options)
        }
      },
      uploadProgress: function (event, position, total, percentComplete) {
        if (callbackUploadProgress) {
          callbackUploadProgress(event, position, total, percentComplete)
        }
      },
      success: function (response, statusText, xhr) {
        preprocessSubmitResponse(response)
        if (callbackSuccess) {
          callbackSuccess(response, statusText, xhr)
        }
        if (response.IsSucceed) {
          resolve(response)
        } else {
          reject(response)
        }
      },
      error: function (xhr, status, errorThrown) {
        if (callbackFailure) {
          callbackFailure(xhr, status, errorThrown)
        } else {
          console.error('Form submission error:', errorThrown)
        }
        reject()
      }
    })
  })
}

/**
 * 제출 후 처리 (외부 AJAX 결과 처리용)
 */
export function afterSubmitProcess(responseText, $form) {
  preprocessSubmitResponse(responseText)
}

/**
 * 이미지 뷰어 초기화
 */
export function imageViewer(params = {}) {
  if (!$) return

  const defaults = {
    target: undefined,
    src: undefined,
    thumbnail: undefined,
    width: '100%',
    height: 'auto',
    cursor: 'pointer',
    isDisable: false,
    isHide: false
  }

  const options = { ...defaults, ...params }

  if (!options.target || !options.src) {
    modal('target과 src는 필수 항목입니다.')
    return
  }

  if (!options.thumbnail) {
    options.thumbnail = options.src
  }

  const html = `<img class="${$(options.target).attr('id')}" data-original="${options.src}" src="${options.thumbnail}">`
  $(options.target).append(html)

  $(options.target + ' img').css('width', options.width)
  $(options.target + ' img').css('height', options.height)
  $(options.target + ' img').css('cursor', options.cursor)

  if (options.isDisable) {
    $(options.target + ' img').addClass('base-disable')
    $(options.target + ' img').on('click', () => false)
    $(options.target + ' img').css('cursor', 'default')
  }

  if (options.isHide) {
    $(options.target).hide()
  }

  // Viewer 라이브러리 사용 (있을 경우)
  if (typeof Viewer !== 'undefined') {
    $(options.target).data('source', JSON.stringify(options))
    new Viewer($(options.target)[0], {
      url: 'data-original',
      navbar: false
    })
  }
}

/**
 * 이미지 뷰어 클릭
 */
export function imageViewerClick(params = {}) {
  if (!$) return

  const defaults = {}
  const options = { ...defaults, ...params }

  if (!options.target) {
    modal('target은 필수 항목입니다.')
    return
  }

  if (!options.seq) {
    $(options.target + ' img:eq(0)').click()
  } else {
    $(options.target + ' img:eq(' + options.seq + ')').click()
  }
}

/**
 * 이미지 뷰어에 이미지 추가
 */
export function imageViewerInsert(params = {}) {
  if (!$) return

  const target = params.target
  const defaults = JSON.parse($(target).data('source') || '{}')
  defaults.src = null
  defaults.thumbnail = null

  const options = { ...defaults, ...params }

  if (!options.target || !options.src) {
    modal('target과 src는 필수 항목입니다.')
    return
  }

  if (!options.thumbnail) {
    options.thumbnail = options.src
  }

  const html = `<img class="${$(options.target).attr('id')}" data-original="${options.src}" src="${options.thumbnail}">`
  $(options.target).append(html)

  const lastIndex = $(options.target + ' img').length - 1
  $(options.target + ' img:eq(' + lastIndex + ')').css('width', options.width)
  $(options.target + ' img:eq(' + lastIndex + ')').css('height', options.height)
  $(options.target + ' img:eq(' + lastIndex + ')').css('cursor', options.cursor || 'pointer')

  if (typeof Viewer !== 'undefined') {
        $(options.target)[0].viewer?.update?.()
  }
}

/**
 * 이미지 뷰어 이미지 업데이트
 */
export function imageViewerUpdate(params = {}) {
  if (!$) return

  const target = params.target
  const defaults = JSON.parse($(target).data('source') || '{}')
  defaults.src = null
  defaults.thumbnail = null

  const options = { ...defaults, ...params }

  if (!options.target || !options.src || options.seq === undefined) {
    modal('target, src, seq는 필수 항목입니다.')
    return
  }

  if (!options.thumbnail) {
    options.thumbnail = options.src
  }

  $(options.target + ' img:eq(' + options.seq + ')').attr('src', options.thumbnail)
  $(options.target + ' img:eq(' + options.seq + ')').attr('data-original', options.src)
  $(options.target + ' img:eq(' + options.seq + ')').css('width', options.width)
  $(options.target + ' img:eq(' + options.seq + ')').css('height', options.height)
  $(options.target + ' img:eq(' + options.seq + ')').css('cursor', options.cursor || 'pointer')

  if (typeof Viewer !== 'undefined') {
        $(options.target)[0].viewer?.update?.()
  }
}

/**
 * 이미지 뷰어에서 이미지 삭제
 */
export function imageViewerDelete(params = {}) {
  if (!$) return

  const target = params.target
  const defaults = JSON.parse($(target).data('source') || '{}')

  const options = { ...defaults, ...params }

  if (!options.target) {
    modal('target은 필수 항목입니다.')
    return
  }

  if (options.seq === undefined) {
    options.seq = $(options.target + ' img').length - 1
  }

  if (options.seq < 0) {
    modal('더이상 삭제할 수 없습니다.')
    return
  }

  $(options.target + ' img:eq(' + options.seq + ')').remove()

  if (typeof Viewer !== 'undefined') {
        $(options.target)[0].viewer?.update?.()
  }
}

/**
 * 이미지 표시 (이미지 뷰어)
 */
export function showImage(imageFilePath, imageWidth, imageHeight) {
  if (!$ || typeof Viewer === 'undefined') return

  const dt = new Date().getTime().toString()
  const $div = $(`<div id="divImage_${dt}" style="display:none"></div>`)
  $div.append(`<img data-original="${imageFilePath}" src="/" />`)
  $('body').prepend($div)

  new Viewer($(`#divImage_${dt}`)[0], {
    url: 'data-original',
    navbar: false
  }).show()
}

/**
 * 이미지 리스트 표시 (이미지 뷰어)
 */
export function showImageList($container) {
  if (typeof Viewer === 'undefined') return null

  if ($container[0] && $container[0]['viewer']) {
    return $container[0]['viewer']
  } else {
    return new Viewer($container[0], {
      url: 'data-original',
      navbar: false
    })
  }
}

/**
 * Select 엘리먼트 바인딩
 */
export function bindSelect(selector, data, keyField, valueField, containsZeroIndex = false) {
  if (!$) return

  const $target = $(selector)
  if (containsZeroIndex) {
    $target.find('option:not(:eq(0))').remove()
  } else {
    $target.find('option').remove()
  }

  if (Array.isArray(data)) {
    data.forEach(item => {
      $target.append(`<option value="${item[keyField]}">${item[valueField]}</option>`)
    })
  }
}

/**
 * 모달 다이얼로그
 */
export function modal(text, title = null, callbackClose = null) {
  if (!title) {
    title = getMessage('common_info_title')
  }

  if (defaultSetup.modalType === 'alert') {
    alert(text)
    if (callbackClose) {
      callbackClose()
    }
  } else if ($) {
    const parent = getParent(window)
    const $content = parent.$('<div><a href="#"></a></div>')
    $content.append(text)

    $content.dialog({
      autoOpen: true,
      title: title,
      resizable: false,
      modal: true,
      closeOnEscape: false,
      close: function (event, ui) {
        $content.dialog('close')
        $content.closest('.modal-container').remove()
        if (callbackClose) {
          callbackClose(event, ui)
        }
      },
      buttons: {
        '확인': function () {
          $content.dialog('close')
          $content.closest('.modal-container').remove()
        }
      }
    })

    let maxZIndex = 99999
    $('.modal-container').each(function () {
      const zIndex = parseInt($(this).css('z-index'))
      maxZIndex = Math.max(maxZIndex, zIndex)
    })

    $content.parent().addClass('modal-container').addClass('alert').css('z-index', maxZIndex + 2)
    $content.parent().next().css('z-index', maxZIndex + 1)
  }
}

/**
 * 확인 다이얼로그
 */
export function confirmUI(text, title = null, callbackOkClose = null, callbackCancelClose = null) {
  if (!title) {
    title = getMessage('common_info_title')
  }

  if (defaultSetup.modalType === 'alert') {
    if (confirm(text)) {
      if (callbackOkClose) {
        callbackOkClose()
      }
    } else {
      if (callbackCancelClose) {
        callbackCancelClose()
      }
    }
  } else if ($) {
    const parent = getParent(window)
    const $content = parent.$('<div><a href="#"></a></div>')
    $content.append(text)

    $content.dialog({
      autoOpen: true,
      title: title,
      resizable: false,
      modal: true,
      closeOnEscape: false,
      buttons: {
        '확인': function () {
          $content.dialog('close')
          $content.closest('.modal-container').remove()
          if (callbackOkClose) {
            callbackOkClose()
          }
        },
        '취소': function () {
          $content.dialog('close')
          $content.closest('.modal-container').remove()
          if (callbackCancelClose) {
            callbackCancelClose()
          }
        }
      }
    })

    let maxZIndex = 99999
    $('.modal-container').each(function () {
      const zIndex = parseInt($(this).css('z-index'))
      maxZIndex = Math.max(maxZIndex, zIndex)
    })

    $content.parent().addClass('modal-container').addClass('confirm').css('z-index', maxZIndex + 2)
    $content.parent().next().css('z-index', maxZIndex + 1)
  }
}

/**
 * Tooltip 표시
 */
export function showTooltip($element, message, direction = 'bottom') {
  if (!$) return

  const offset = getOffset($element[0])
  let $tooltip = $element.data('validator-tooltip')

  if (!$tooltip) {
    const tooltipClass = direction === 'top' ? 'validator_t_wrap' : 'validator_t_wrap validator_tooltips_b'
    const html = `<div class="validator_t_wrap">
            <div class="validator_tooltips">
                <div class="validator_tt_btbl">
                    <table class="validator_tt_tbl" style="border-collapse:collapse;border:none">
                        <tr>
                            <td class="validator_tt_mc"><div class="validator_tt_cnt">${message}</div></td>
                            <td class="validator_tt_mc"><div class="validator_tt_btn"><span class="validator_btn_ttclose"><span>x</span></span></div></td>
                        </tr>
                    </table>
                </div>
            </div>
        </div>`

    $tooltip = $(html)

    if (direction === 'top') {
      $tooltip.css('left', offset.left + 13)
      $tooltip.css('top', offset.top - 40 + 20)
    } else {
      $tooltip.css('left', offset.left + 10)
      $tooltip.css('top', offset.top + $element.height())
    }

    $(document.body).append($tooltip)
    $tooltip.data('message', message)
    $element.data('validator-tooltip', $tooltip)

    $('.validator_btn_ttclose', $tooltip).on('click', function () {
      $tooltip.remove()
    })

    setTimeout(() => {
      $tooltip.remove()
    }, defaultSetup.tooltipTimer)
  }

  return $tooltip
}

/**
 * 모달 팝업 다이얼로그
 */
export function modalDialog(options = {}) {
  if (!$) return

  const defaults = {
    iframe: false,
    url: '',
    width: 576,
    height: 670,
    closeCallback: null,
    openCallback: null,
    title: '',
    data: {},
    buttonType: 0,
    modal: true,
    resizable: false,
    minWidth: 576,
    minHeight: 670,
    minimizeTitleWidth: 200,
    collapsable: false,
    dblclick: false,
    maximizable: false,
    minimizable: false
  }

  const opts = { ...defaults, ...options }
  const dt = new Date().getTime()
  opts.data.containerId = `container_${dt.toString()}`
  opts.url = opts.url + `?containerId=${opts.data.containerId}&width=${opts.width}&height=${opts.height}`

  const parent = getParent(window)
  const $content = $(`<div id="content_${dt.toString()}" class="modalContent scrollbar" style="overflow-x:none; overflow-y:auto;width:100%; padding:0 0 0 0;" >`)

  $.ajax({
    url: opts.url,
    dataType: 'html',
    success: function (data) {
      const $dialog = $content.dialog({
        autoOpen: true,
        title: opts.title,
        resizable: opts.resizable,
        minHeight: opts.minHeight,
        modal: opts.modal,
        width: opts.width,
        height: convertHeightToIntFromPercent(opts.height),
        closeOnEscape: false
      })

      const $container = $content.parent('div')
      $container.attr('id', `container_${dt.toString()}`)

      if (options.visible !== undefined && !options.visible) {
        $container.hide()
      }

      $container.addClass('modal-container').addClass('popup')
      $container.data('options', opts)
      $content.append(data)

      $content.prev().find('button').click(function (e) {
        e.preventDefault()
        if (opts.closeCallback) {
          opts.closeCallback($container)
        }
        triggerCloseModal($container)
        $dialog.dialog('close')
        $dialog.closest('.modal-container').remove()
      })

      if (opts.openCallback) {
        opts.openCallback($container)
      }
    }
  })

  return $content
}

/**
 * 모달 팝업 닫기
 */
export function modalDialogCloseClick(containerId) {
  if (!$) return

  if (getUrlVar('containerId') && getUrlVar('containerId') !== '') {
    const $container = $(parent.document).find(`#${containerId}`)
    $container.children().first().find('button').trigger('click')
    triggerCloseModal($container)
  } else {
    if (!containerId) {
      modal('containerId를 입력하십시오.', getMessage('common_error_title'))
    } else {
      const $container = $(parent.document).find(`#${containerId}`)
      triggerCloseModal($container)
      $container.children().first().find('button').trigger('click')
      $container.remove()
    }
  }
}

/**
 * 유효성 검증 (jQuery Validate 플러그인 필요)
 */
export function validate($form, callbackSuccess = null, callbackBeforeSubmit = null, callbackFailure = null, callbackUploadProgress = null) {
  if (!$) return null

  const validator = $form.validate({
    ignore: null,
    focusCleanup: true,
    highlight: function (error, element) {
      if (defaultSetup.errorViewType === 'tooltip') {
        const $el = $(element)
        if ($el.data('elementname')) {
          const $displayEl = $el.closest('form').find(`[name="${$el.data('elementname')}"]`)
          showTooltip($displayEl, error.message, $el.data('validator-direction'))
        } else {
          showTooltip($el, error.message, $el.data('validator-direction'))
        }
      }
    },
    unhighlight: function (element) {
      const $el = $(element)
      let $target = $el

      if ($el.data('elementname')) {
        $target = $el.closest('form').find(`[name="${$el.data('elementname')}"]`)
      }

      $target.removeClass('validator_error')
      if ($target.data('validator-tooltip')) {
        $target.data('validator-tooltip').hide()
      }
    },
    submitHandler: function (form) {
      return submitForm($(form), false, callbackSuccess, callbackBeforeSubmit, callbackUploadProgress, callbackFailure)
    },
    invalidHandler: function (form, validator) {
      const errorCount = validator.numberOfInvalids()
      if (errorCount && errorCount > 0) {
        if (defaultSetup.errorViewType === 'tooltip') {
          for (let i = 0; i < errorCount; i++) {
            const msg = validator.errorList[i].message
            const $el = $(validator.errorList[i].element)
            showTooltip($el, msg, $el.data('validator-direction'))
          }
        } else if (defaultSetup.errorViewType === 'alert') {
          modal(validator.errorList[0].message, getMessage('common_error_title'))
        }
      }
      return false
    }
  })

  return validator
}

/**
 * 단일 파일 업로드
 */
export function uploadSingleFile($selector, url, formData, acceptFileType = null, fileSize = null, callback = null) {
  if (!$) return

  if ($selector.length > 0) {
    for (let i = 0; i < $selector.length; i++) {
      $selector.eq(i).fileupload({
        url: url,
        dropZone: null,
        formData: formData,
        uploadTemplateId: null,
        downloadTemplateId: null,
        add: function (e, data) {
          const uploadErrors = []

          if (acceptFileType && data.originalFiles[0]['type']) {
            if (!acceptFileType.test(data.originalFiles[0]['type'])) {
              uploadErrors.push(getMessage('file_denied'))
            }
          }

          if (fileSize && data.originalFiles[0]['size'] > fileSize) {
            uploadErrors.push(getMessage('file_toobig'))
          }

          if (uploadErrors.length > 0) {
            modal(uploadErrors.join('\n'))
          } else {
            data.submit()
          }
        },
        dataType: 'json',
        autoUpload: true,
        done: function (e, data) {
          const response = data.result
          if (response.IsSucceed) {
            const decrypted = getDecryptedResponseData(response.Data)
            if (callback) {
              callback(decrypted[0], $(e.target))
            }
          } else {
            modal(response.Message)
          }
        }
      })
    }
  }
}

/**
 * TextArea 자동 높이 조정
 */
export function textareaResize(element) {
  if (!element) return

  const obj = element
  const minHeight = (obj.style.minHeight || 'auto').replace('px', '')

  if (obj.scrollHeight > minHeight) {
    obj.style.height = '1px'
    obj.style.height = (obj.scrollHeight + 3) + 'px'
  } else {
    obj.style.height = obj.style.minHeight
  }
}

/**
 * Float 숫자 입력 이벤트 핸들러
 */
export function setupFloatInputHandler() {
  if (!$ || typeof document === 'undefined') return

  $('.float').css('ime-mode', 'disabled')
  $('body').on('keydown', '.float', function (event) {
    if (event.shiftKey || event.ctrlKey || event.altKey) {
      event.preventDefault()
    }
    if (event.keyCode && (event.keyCode < 48 || event.keyCode > 57) && (event.keyCode < 96 || event.keyCode > 105) &&
            event.keyCode != 190 && event.keyCode != 110 &&
            event.keyCode != 189 && event.keyCode != 109 &&
            event.keyCode != 8 &&
            event.keyCode != 37 &&
            event.keyCode != 39 &&
            event.keyCode != 46 &&
            event.keyCode != 9) {
      event.preventDefault()
    }
  })
}

/**
 * Unsigned Integer 입력 이벤트 핸들러
 */
export function setupUintInputHandler() {
  if (!$ || typeof document === 'undefined') return

  $('.uint').css('ime-mode', 'disabled')
  $('body').on('keydown', '.uint', function (event) {
    if (event.shiftKey || event.ctrlKey || event.altKey) {
      event.preventDefault()
    }
    if (event.keyCode && (event.keyCode < 48 || event.keyCode > 57) && (event.keyCode < 96 || event.keyCode > 105) &&
            event.keyCode != 8 &&
            event.keyCode != 37 &&
            event.keyCode != 39 &&
            event.keyCode != 46 &&
            event.keyCode != 9) {
      event.preventDefault()
    }
  })
}

/**
 * Integer 입력 이벤트 핸들러
 */
export function setupIntInputHandler() {
  if (!$ || typeof document === 'undefined') return

  $('.int').css('ime-mode', 'disabled')
  $('body').on('keydown', '.int', function (event) {
    if (event.shiftKey || event.ctrlKey || event.altKey) {
      event.preventDefault()
    }
    if (event.keyCode && (event.keyCode < 48 || event.keyCode > 57) && (event.keyCode < 96 || event.keyCode > 105) &&
            event.keyCode != 189 && event.keyCode != 109 &&
            event.keyCode != 8 &&
            event.keyCode != 37 &&
            event.keyCode != 39 &&
            event.keyCode != 46 &&
            event.keyCode != 9) {
      event.preventDefault()
    }
  })
}

/**
 * English + Number 입력 이벤트 핸들러
 */
export function setupEngnumInputHandler() {
  if (!$ || typeof document === 'undefined') return

  $('.engnum').css('ime-mode', 'disabled')
  $('body').on('keydown', '.engnum', function (event) {
    if (event.shiftKey || event.ctrlKey || event.altKey) {
      event.preventDefault()
    }
    if (event.keyCode && (event.keyCode < 48 || event.keyCode > 57) && (event.keyCode < 96 || event.keyCode > 105) &&
            (event.keyCode < 65 || event.keyCode > 90) && (event.keyCode < 97 || event.keyCode > 122) &&
            event.keyCode != 8 &&
            event.keyCode != 37 &&
            event.keyCode != 39 &&
            event.keyCode != 46 &&
            event.keyCode != 9) {
      event.preventDefault()
    }
  })
}

/**
 * 라디오 버튼 토글 핸들러 (uncheck 클래스)
 */
export function setupRadioUncheckHandler() {
  if (!$ || typeof document === 'undefined') return

  $('body').on('click', ':radio', function () {
    const $this = $(this)
    if (!$this.is('.uncheck')) {
      return
    }
    $(':radio[name="' + $(this).attr('name') + '"]').each(function () {
      if (!$(this).is($this)) {
        $(this).data('checked', false)
      } else {
        if ($(this).data('checked') == null) {
          $(this).data('checked', false)
        }
      }
    })
    if ($(this)[0].checked) {
      if ($(this).data('checked')) {
        $(this)[0].checked = false
        $(this).data('checked', false)
      } else {
        $(this).data('checked', true)
      }
    } else {
      $(this).data('checked', false)
    }
  })
}

/**
 * 모든 입력 이벤트 핸들러 초기화
 */
export function initializeInputHandlers() {
  setupFloatInputHandler()
  setupUintInputHandler()
  setupIntInputHandler()
  setupEngnumInputHandler()
  setupRadioUncheckHandler()
}

/**
 * 리스트 데이터 바인딩
 */
export function bindListData(listData, containerSelector, templateSelector, prefix = '') {
  if (!$) return false

  const $container = $(containerSelector)
  const $template = $(templateSelector)

  if ($template.length === 0 || $container.length === 0) return false

  $container.empty()

  listData.forEach(item => {
    const $clone = $template.clone()
    bindObjectData(item, $clone, prefix)
    $container.append($clone)
  })

  return true
}

/**
 * 객체 데이터 바인딩
 */
export function bindObjectData(data, parent = null, prefix = '') {
  if (!$) return

  const $parent = parent ? $(parent) : $('body')

  Object.keys(data).forEach(name => {
    const value = data[name]
    const fieldName = prefix ? `${prefix}${name}` : name

    let $obj = $parent.find(`[name="${fieldName}"]`)

    if ($obj.length === 0) {
      $obj = $parent.find(`#${fieldName}`)
    }

    if ($obj.length > 0) {
      $obj.each(function () {
        const $this = $(this)
        const type = $this.attr('type')

        if (type === 'radio') {
          if ($this.val() === value) {
            $this.prop('checked', true)
          }
        } else if (type === 'checkbox') {
          const values = Array.isArray(value) ? value : [value]
          if (values.includes($this.val())) {
            $this.prop('checked', true)
          }
        } else if (type === 'password') {
          $this.val('')
        } else if ($this.is('input, select, textarea')) {
          $this.val(htmlDecode(value)).trigger('change')
        } else if ($this.is('img')) {
          $this.attr('src', '/uploadFiles' + value)
        } else if ($this.is('span, label')) {
          $this.html(changeBr(value))
        } else if ($this.is('pre')) {
          $this.html(value)
        }
      })
    }
  })
}

// ============================================
// 기본 내보내기 (호환성)
// ============================================

const KKPCCommonVue = {
  // URL
  getUrlVars,
  getUrlVar,
  convertParameter,
  convertQueryString,

  // Form/Binding
  clearForm,
  formToObject,
  changeObjectValue,
  bindSelect,
  bindSelectDummy,
  bindListData,
  bindObjectData,

  // Date
  addHours,
  addDay,
  addWeek,
  addMonth,
  addYear,
  minusDay,
  minusWeek,
  minusMonth,
  minusYear,
  formatDate,
  stringToDate,
  compareDates,
  getTodayDate,

  // String
  padLeft,
  padRight,
  trimToLength,
  capitalize,
  queryStringToObject,
  objectToQueryString,

  // Number/Data
  numberWithComma,
  isNumeric,
  isInteger,
  calculateAge,

  // HTML
  changeBr,
  htmlDecode,

  // Validation
  isValidDate,
  isValidJuminNumber,
  isValidBusinessNumber,
  isValidCorporateNumber,
  isValidEmail,
  isValidPhoneNumber,
  isValidUrl,

  // Crypto
  encryptAES,
  decryptAES,

  // Data Transform
  convertFromCSharpDate,
  formatFileSize,
  nvl,
  findArrayIndex,
  findObjectValue,
  removeDuplicates,
  convertCollectionFromArray,
  convertMemberObjectFromObject,

  // Browser
  getIEVersion,
  getIEVersion2,
  detectBrowser,

  // DOM
  getOffset,

  // AJAX/HTTP
  callAjax,
  callSjax,
  submitForm,
  afterSubmitProcess,

  // UI/Dialog
  modal,
  confirmUI,
  showTooltip,
  modalDialog,
  modalDialogCloseClick,
  validate,

  // Image Viewer
  imageViewer,
  imageViewerClick,
  imageViewerInsert,
  imageViewerUpdate,
  imageViewerDelete,
  showImage,
  showImageList,

  // File Upload
  uploadSingleFile,

  // TextArea
  textareaResize,

  // Input Handlers
  setupFloatInputHandler,
  setupUintInputHandler,
  setupIntInputHandler,
  setupEngnumInputHandler,
  setupRadioUncheckHandler,
  initializeInputHandlers,

  // Utils
  mathSign,
  getRandomString,
  wait,
  callFunction,
  dummyDeferred,
  setup,

  // Message/Config
  formatMessage,
  setupConfig,
  setMessages,
  getMessage,

  // Constants
  defaultSetup,
  messages
}

export default KKPCCommonVue
