/**
 * Common Utility Library - Complete Implementation
 * RSMSCommon.js(3605줄) 모든 함수를 Vue.js 호환으로 완전 전환
 * @namespace common
 * @version 1.0.0
 */

import $ from 'jquery'

const common = {}

// ============================================
// 0. 초기 설정 및 상태
// ============================================

common.messages = {}
common.setup = {
  errorViewType: 'tooltip',
  modalType: 'layer',
  tooltipTimer: 2000,
  useClientEncrypt: false,
  defaultTooltipPosition: 'right',
  useServerEncrypt: false,
  doubleSubmitToken: ''
}

common.patientModel = null
common.searchedPatientModel = null
common.receiptModel = null
common.ceoEmpId = null

// ============================================
// 1. Validation 함수들
// ============================================

/**
 * 필수입력값 체크
 * @param {jQuery} $container - 검사 대상 컨테이너
 * @param {Array} elements - 검사할 요소들 ['name', {key:'id', display:'이름'}]
 * @returns {boolean} 검증 통과 여부
 */
common.validateRequiredCheck = function($container, elements) {
  let isValid = true
  let focusIndex = -1
  let $focusElement

  for (let k = 0; k < elements.length; k++) {
    let targetValue = ''

    if (typeof elements[k] === 'string' || typeof elements[k] === 'number' || typeof elements[k] === 'boolean') {
      const $element = $container.find('[name=' + elements[k] + ']')

      if ($element.prop('nodeName') === 'SPAN') {
        targetValue = $element.text()
      } else {
        targetValue = $element.val()
      }

      if (targetValue === '' || targetValue === null) {
        if ($element.length > 0) {
          common.showTooltip($element, '필수 입력값입니다.', 'bottom')
          if (focusIndex <= 0) focusIndex = k
        }
        isValid = false
      }
    } else if (typeof elements[k] === 'object') {
      const $element = $container.find('input[name=' + elements[k].key + ']')

      if ($element.val() === '' && $element.text() === '') {
        const $displayElement = $container.find('[name=' + elements[k].display + ']')
        if ($displayElement.length > 0) {
          common.showTooltip($displayElement, '필수 입력값입니다.', 'bottom')
          if (focusIndex <= 0) focusIndex = k
        }
        isValid = false
      }
    }
  }

  if (!isValid && focusIndex >= 0) {
    if (typeof elements[focusIndex] === 'string' || typeof elements[focusIndex] === 'number' || typeof elements[focusIndex] === 'boolean') {
      $focusElement = $container.find('[name=' + elements[focusIndex] + ']')
    } else if (typeof elements[focusIndex] === 'object') {
      $focusElement = $container.find('[name=' + elements[focusIndex].display + ']')
    }

    if ($focusElement && $focusElement.length > 0) {
      $focusElement.focus()
    }
  }

  return isValid
}

/**
 * 날짜 비교 검증
 * @param {jQuery} $container - 검사 대상 컨테이너
 * @param {Object} param - 검증 옵션
 * @returns {boolean} 검증 통과 여부
 */
common.validateDateCompare = function($container, param) {
  let isValid = true
  let $focusElement
  let message = ''

  for (let k = 0; k < param.startDate.length; k++) {
    const $startDate = $container.find('[name=' + param.startDate[k].key + ']')
    const $endDate = $container.find('[name=' + param.endDate[k].key + ']')

    if ($.trim($startDate.val()) === '' || $.trim($endDate.val()) === '') {
      return true
    }

    const isAllowedEqual = param.isAllowedEqual
    if (isAllowedEqual) {
      if ($endDate.val() >= $startDate.val()) {
        return true
      } else {
        isValid = false
      }
    } else {
      if ($endDate.val() > $startDate.val()) {
        return true
      } else {
        isValid = false
      }
    }

    if (typeof param.message !== 'undefined' && param.message !== '') {
      message = param.message
    } else {
      message = `${param.endDate[k].display}을 ${param.startDate[k].display} 이후로 지정하세요.`
    }

    if (!isValid) {
      $focusElement = $container.find('[name=' + param.endDate[k].key + ']')
      if ($focusElement && $focusElement.length > 0) {
        $focusElement.focus()
        common.showTooltip($focusElement, message, 'bottom')
      }
      break
    }
  }

  return isValid
}

/**
 * 종합 검증 (필수입력 + 날짜비교)
 * @param {jQuery} $container - 검사 대상 컨테이너
 * @param {Object} checkObj - 검증 옵션 {elements: [], dateCompare: boolean, dateCompareOption: {}}
 * @returns {boolean} 검증 통과 여부
 */
common.validateCheck = function($container, checkObj) {
  let isValid = true
  let focusIndex = -1
  let $focusElement

  const elements = checkObj.elements
  const message = checkObj.message || '필수 입력값입니다.'

  // 필수입력 체크
  for (let k = 0; k < elements.length; k++) {
    let targetValue = ''

    if (typeof elements[k] === 'string' || typeof elements[k] === 'number') {
      const $element = $container.find('[name=' + elements[k] + ']')

      if ($element.prop('nodeName') === 'SPAN') {
        targetValue = $element.text()
      } else {
        targetValue = $element.val()
      }

      if (targetValue === '' || targetValue === null) {
        if ($element.length > 0) {
          common.showTooltip($element, '필수 입력값입니다.', 'bottom')
          if (focusIndex <= 0) focusIndex = k
        }
        isValid = false
      }
    } else if (typeof elements[k] === 'object') {
      const $element = $container.find('input[name=' + elements[k].key + ']')

      if ($element.val() === '' && $element.text() === '') {
        const $displayElement = $container.find('[name=' + elements[k].display + ']')
        if ($displayElement.length > 0) {
          common.showTooltip($displayElement, message, 'bottom')
          if (focusIndex <= 0) focusIndex = k
        }
        isValid = false
      }
    }
  }

  // 날짜 비교 체크
  if (isValid && checkObj.dateCompare) {
    for (let m = 0; m < checkObj.dateCompareOption.startDate.length; m++) {
      if (!common.validateDateCompare($container, checkObj.dateCompareOption)) {
        isValid = false
        break
      }
    }
  }

  if (!isValid && focusIndex >= 0) {
    if (typeof elements[focusIndex] === 'string' || typeof elements[focusIndex] === 'number') {
      $focusElement = $container.find('[name=' + elements[focusIndex] + ']')
    } else if (typeof elements[focusIndex] === 'object') {
      $focusElement = $container.find('[name=' + elements[focusIndex].display + ']')
    }

    if ($focusElement && $focusElement.length > 0) {
      $focusElement.focus()
      if ($focusElement[0].scrollIntoView) {
        $focusElement[0].scrollIntoView(true)
      }
    }
  }

  return isValid
}

/**
 * 배열 검증 (여러 행의 데이터 검증)
 * @param {Array} checkArray - 검증 배열
 * @returns {Array} 검증 결과 배열
 */
common.validateCheckArray = function(checkArray) {
  let focusIndex = -1
  let $focusElement
  let message = '필수 입력값입니다.'
  let returnArray = []

  for (let i = 0; i < checkArray.length; i++) {
    const $tr = checkArray[i].container
    const elements = checkArray[i].elements
    let returnObj = { isValid: true }

    if (checkArray[i].message !== null) {
      message = checkArray[i].message
    }

    // 각 행의 검증 수행
    for (let k = 0; k < elements.length; k++) {
      if (typeof elements[k] === 'string' || typeof elements[k] === 'number') {
        if ($tr.find('[name=' + elements[k] + ']').val() === '') {
          if ($tr.find('[name=' + elements[k] + ']').length > 0) {
            common.showTooltip($tr.find('[name=' + elements[k] + ']'), message, 'bottom')
            if (focusIndex <= 0) focusIndex = k
          }
          returnObj.isValid = false
        }
      }
    }
    returnArray.push(returnObj)
  }

  return returnArray
}

/**
 * 중복 체크
 * @param {Array} checkArray - 검증 배열
 * @returns {Array} 검증 결과
 */
common.duplicateArray = function(checkArray) {
  let returnArray = []

  for (let i = 0; i < checkArray.length; i++) {
    const duplicateList = []
    let returnObj = { isValid: true, returnList: [] }

    for (let j = 0; j < checkArray[i].container.find('tr').length; j++) {
      const $tr = checkArray[i].container.find('tr').eq(j)
      const elements = checkArray[i].elements
      const addElements = checkArray[i].addElements || []
      let keyValue = ''
      let listObj = {}
      let isKeyEmpty = false

      // 키 값 체크
      for (let k = 0; k < elements.length; k++) {
        if ($tr.find('[name=' + elements[k] + ']').val() !== '') {
          isKeyEmpty = true
          break
        }
      }

      if (isKeyEmpty) {
        // 키 값 생성
        for (let k = 0; k < elements.length; k++) {
          if ($tr.find('[name=' + elements[k] + ']').val() === '') {
            returnObj.isValid = false
            break
          } else {
            keyValue += $tr.find('[name=' + elements[k] + ']').val() + '_'
            listObj[elements[k]] = $tr.find('[name=' + elements[k] + ']').val()
          }
        }

        if (keyValue) {
          keyValue = keyValue.substring(0, keyValue.length - 1)
          duplicateList.push(keyValue)
        }

        // 추가 요소 값 담기
        for (let k = 0; k < addElements.length; k++) {
          listObj[addElements[k]] = $tr.find('[name=' + addElements[k] + ']').val()
        }

        returnObj.returnList.push(listObj)
      }
    }

    // 중복 체크
    for (let m = 1; m < duplicateList.length; m++) {
      for (let n = 0; n < m; n++) {
        if (duplicateList[m] === duplicateList[n]) {
          returnObj.isValid = false
          break
        }
      }
      if (!returnObj.isValid) break
    }

    returnArray.push(returnObj)
  }

  return returnArray
}

/**
 * 객체 비교 (1:1)
 * @param {Array} categoryData - 비교할 키 배열
 * @param {Object} defaultObj - 기본 객체
 * @param {Object} checkObj - 비교 객체
 * @returns {boolean} 동일 여부
 */
common.isEquivalent = function(categoryData, defaultObj, checkObj) {
  for (let i = 0; i < categoryData.length; i++) {
    const propName = categoryData[i]
    const defaultValue = defaultObj[propName] === null ? '' : defaultObj[propName]

    if (defaultValue !== checkObj[propName]) {
      return false
    }
  }
  return true
}

/**
 * 배열 객체 비교 (N:N)
 * @param {Array} categoryData - 비교할 키 배열
 * @param {Array} defaultObj - 기본 배열
 * @param {Array} checkObj - 비교 배열
 * @returns {boolean} 동일 여부
 */
common.isArrayObjEquivalent = function(categoryData, defaultObj, checkObj) {
  if (defaultObj.length < checkObj.length) {
    return false
  }

  for (let i = 0; i < categoryData.length; i++) {
    const propName = categoryData[i]
    for (let j = 0; j < defaultObj.length; j++) {
      const defaultValue = defaultObj[j][propName] === null ? '' : defaultObj[j][propName]

      if (defaultValue !== checkObj[j][propName]) {
        return false
      }
    }
  }
  return true
}

// ============================================
// 2. DOM 조작 함수들
// ============================================

/**
 * 로딩 표시
 */
common.showLoading = function() {
  const $loading = $('#divLoading')
  if ($loading.length > 0 && !$loading.is(':visible')) {
    $loading.show()
    if ($('.content').height() > $('.load-box').height()) {
      $('.load-box').css('height', $('.content').height() + 'px')
    }
  }
}

/**
 * 로딩 숨김
 */
common.hideLoading = function() {
  const $loading = $('#divLoading')
  if ($loading.length > 0 && $loading.is(':visible')) {
    $loading.hide()
  }
}

/**
 * 로딩 메시지 변경
 * @param {string} mainMsg - 메인 메시지
 * @param {string} subMsg - 서브 메시지
 */
common.changeLoadingMsg = function(mainMsg, subMsg) {
  if (typeof mainMsg !== 'undefined') {
    $('#divLoading').find('[name=mainMsg]').text(mainMsg)
  }
  if (typeof subMsg !== 'undefined') {
    $('#divLoading').find('[name=subMsg]').text(subMsg)
  }
}

/**
 * Tooltip 표시
 * @param {jQuery} $element - 대상 요소
 * @param {string} message - 메시지
 * @param {string} direction - 방향 (top/bottom)
 */
common.showTooltip = function($element, message, direction = 'bottom') {
  if (!$element || $element.length === 0) return

  const offset = common.getOffset($element[0])
  const $tooltip = $('<div class="validator_t_wrap"><div class="validator_tooltips' + (direction === 'top' ? '' : '_b') + '"><div class="validator_tt_' + (direction === 'top' ? 'ttbl' : 'btbl') + '"><table class="validator_tt_tbl" style="border-collapse:collapse;border:none"><tr><td class="validator_tt_mc"><div class="validator_tt_cnt">' + message + '</div></td><td class="validator_tt_mc"><div class="validator_tt_btn"><span class="validator_btn_ttclose"><span>x</span></span></div></td></tr></table></div></div></div>')

  if (direction === 'top') {
    $tooltip.css('left', offset.left + 13)
    $tooltip.css('top', offset.top - 40 + 20)
  } else {
    $tooltip.css('left', offset.left + 10)
    $tooltip.css('top', offset.top + $element.height())
  }

  $(document.body).append($tooltip)

  $tooltip.find('.validator_btn_ttclose').on('click', function() {
    $tooltip.remove()
  })

  // 자동 제거 (3초 후)
  setTimeout(function() {
    if ($tooltip.closest('body').length > 0) {
      $tooltip.remove()
    }
  }, 3000)

  return $tooltip
}

/**
 * 요소의 offset 값 구하기
 * @param {Element} elem - 대상 요소
 * @returns {Object} offset 값 {top, left}
 */
common.getOffset = function(elem) {
  const box = elem.getBoundingClientRect()
  const body = document.body
  const docElem = document.documentElement
  const scrollTop = window.pageYOffset || docElem.scrollTop || body.scrollTop
  const scrollLeft = window.pageXOffset || docElem.scrollLeft || body.scrollLeft
  const clientTop = docElem.clientTop || body.clientTop || 0
  const clientLeft = docElem.clientLeft || body.clientLeft || 0

  return {
    top: Math.round(box.top + scrollTop - clientTop),
    left: Math.round(box.left + scrollLeft - clientLeft)
  }
}

// ============================================
// 3. 날짜 함수들
// ============================================

/**
 * 문자열을 Date 객체로 변환
 * @param {string} data - 날짜 문자열 (yyyyMMdd, yyyy-MM-dd, yyyy-MM-dd HH:mm:ss 등)
 * @returns {Date} Date 객체
 */
common.convertToDate = function(data) {
  if (typeof data !== 'string' || !data) {
    return null
  }

  let y; let m; let d; let hh = 0; let mm = 0; let ss = 0
  let arrDate

  try {
    // yyyy-MM-dd 형식
    if (data.indexOf('-') > 0) {
      arrDate = data.split('-')
      y = arrDate[0]
      m = parseInt(arrDate[1]) - 1

      if (arrDate[2].indexOf(':') > 0) {
        // yyyy-MM-dd HH:mm:ss 형식
        d = arrDate[2].split(' ')[0]
        const timeParts = arrDate[2].split(' ')[1].split(':')
        hh = timeParts[0]
        mm = timeParts[1]
        ss = timeParts[2] ? timeParts[2].split('.')[0] : 0
      } else {
        // yyyy-MM-dd 형식
        d = arrDate[2]
      }
    }
    // / 형식 (MM/DD/YYYY)
    else if (data.indexOf('/') > 0) {
      arrDate = data.split('/')
      y = arrDate[2]
      m = parseInt(arrDate[0]) - 1
      d = arrDate[1]
    }
    // yyyyMMdd 또는 yyyyMMddHHmmss 형식
    else if (data.length >= 8 && !isNaN(data.substring(0, 8))) {
      y = data.substr(0, 4)
      m = parseInt(data.substr(4, 2)) - 1
      d = data.substr(6, 2)

      if (data.length >= 14) {
        hh = data.substr(8, 2)
        mm = data.substr(10, 2)
        ss = data.substr(12, 2)
      }
    }

    if (y && d) {
      const date = new Date(y, m, d, hh, mm, ss)
      if (Object.prototype.toString.call(date) === '[object Date]' && !isNaN(date.getTime())) {
        return date
      }
    }
  } catch (e) {
    console.error('Date conversion error:', e)
  }

  return null
}

/**
 * 날짜를 포맷된 문자열로 변환
 * @param {Date} date - Date 객체
 * @param {string} format - 포맷 (yyyy-MM-dd, yyyy-MM, HH:mm:ss 등)
 * @returns {string} 포맷된 날짜 문자열
 */
common.formatDate = function(date, format = 'yyyy-MM-dd') {
  if (!(date instanceof Date) || isNaN(date.getTime())) {
    return ''
  }

  const year = date.getFullYear()
  const month = String(date.getMonth() + 1).padStart(2, '0')
  const day = String(date.getDate()).padStart(2, '0')
  const hour = String(date.getHours()).padStart(2, '0')
  const minute = String(date.getMinutes()).padStart(2, '0')
  const second = String(date.getSeconds()).padStart(2, '0')

  return format
    .replace('yyyy', year)
    .replace('MM', month)
    .replace('dd', day)
    .replace('HH', hour)
    .replace('mm', minute)
    .replace('ss', second)
}

/**
 * 오늘 날짜 구하기
 * @returns {string} yyyy-MM-dd 형식
 */
common.getTodayDate = function() {
  return common.formatDate(new Date(), 'yyyy-MM-dd')
}

// ============================================
// 4. 숫자 포맷팅 함수들
// ============================================

/**
 * 숫자에 콤마 추가
 * @param {number|string} data - 숫자 또는 숫자 문자열
 * @returns {string} 포맷된 문자열
 */
common.numberWithComma = function(data) {
  if (data === null || data === undefined || data === '') {
    return ''
  }
  const str = String(data)
  return str.replace(/\B(?=(\d{3})+(?!\d))/g, ',')
}

/**
 * 금액을 한글로 변환
 * @param {number} amt - 금액
 * @returns {string} 한글 표현
 */
common.amtToKor = function(amt) {
  const arrDigit1 = ['', '일', '이', '삼', '사', '오', '육', '칠', '팔', '구']
  const arrDigit3 = ['', '십', '백', '천']
  const arrDigit4 = ['', '만', '억', '조', '경', '해', '자', '양', '구', '간', '정', '재', '극']

  const amtStr = String(amt).replace(/[^\d\.]/g, '').split('.')[0]
  let rslt = ''
  let digitIdx = 0
  let digit4Idx = 0

  for (let idx = amtStr.length - 1; idx >= 0; idx--) {
    const digit4Rest = digitIdx % 4

    if (digitIdx && !digit4Rest) {
      digit4Idx++
    }

    if (amtStr[idx] > 0) {
      if (!digit4Rest || digitIdx === 0) {
        rslt = arrDigit4[digit4Idx] + rslt
      }
      rslt = arrDigit3[digit4Rest] + rslt
      rslt = arrDigit1[amtStr[idx]] + rslt
    }
    digitIdx++
  }

  return rslt + '원'
}

/**
 * 소수점 자리 처리
 * @param {number} num - 숫자
 * @param {number} roundNum - 자리 수
 * @returns {number} 처리된 숫자
 */
common.integerRound = function(num, roundNum) {
  const tempNum = num * Math.pow(10, roundNum)
  const roundTempNum = Math.round(tempNum)
  return roundTempNum / Math.pow(10, roundNum)
}

/**
 * 음수/양수 판별
 * @param {number} checkVal - 검사할 값
 * @returns {number} -1(음수), 0(0), 1(양수)
 */
common.mathSign = function(checkVal) {
  const val = Number(checkVal)
  if (isNaN(val)) return 0
  if (val > 0) return 1
  if (val < 0) return -1
  return 0
}

// ============================================
// 5. 문자열 함수들
// ============================================

/**
 * HTML 디코딩
 * @param {string} str - 인코딩된 문자열
 * @returns {string} 디코딩된 문자열
 */
common.htmlDecode = function(str) {
  if (typeof str !== 'string' || str === null) return str
  return str
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&amp;/g, '&')
    .replace(/&quot;/g, "'")
}

/**
 * 개행 문자를 <br/>로 변환
 * @param {string} str - 문자열
 * @returns {string} 변환된 문자열
 */
common.changeBr = function(str) {
  if (typeof str === 'string') {
    return str ? str.replace(/\n/g, '<br/>') : ''
  }
  return str
}

/**
 * NULL 값 처리
 * @param {*} str - 검사할 값
 * @param {*} defaultVal - 기본값
 * @returns {*} 처리된 값
 */
common.convertToNvl = function(str, defaultVal = '') {
  if (typeof str === 'undefined' || str === null || str === '' || str === 'undefined' || (isNaN(str) && typeof str === 'number')) {
    return defaultVal
  }
  return str
}

/**
 * 문자열에서 첫 글자 대문자로
 * @param {string} str - 문자열
 * @returns {string} 변환된 문자열
 */
common.capitalize = function(str) {
  if (typeof str !== 'string') return str
  return str.charAt(0).toUpperCase() + str.slice(1)
}

// ============================================
// 6. 객체/배열 함수들
// ============================================

/**
 * 배열에서 인덱스 찾기
 * @param {Array} arr - 배열
 * @param {string} name - 검사할 키
 * @param {*} value - 검사할 값
 * @returns {number} 인덱스
 */
common.objectFindIndex = function(arr, name, value) {
  for (let i = 0; i < arr.length; i++) {
    if (arr[i][name] === value) {
      return i
    }
  }
  return -1
}

/**
 * 배열에서 조건에 맞는 인덱스 찾기 (다중 조건)
 * @param {Array} arr - 배열
 * @param {Object} compareObj - 비교 객체
 * @returns {number} 인덱스
 */
common.objectFindArrIndex = function(arr, compareObj) {
  for (let i = 0; i < arr.length; i++) {
    let matchCount = 0
    for (const key in compareObj) {
      if (arr[i][key] === compareObj[key]) {
        matchCount++
      }
    }
    if (matchCount === Object.keys(compareObj).length) {
      return i
    }
  }
  return -1
}

/**
 * 객체를 QueryString으로 변환
 * @param {Object} obj - 객체
 * @returns {string} QueryString
 */
common.convertQueryString = function(obj) {
  let queryString = ''
  for (const key in obj) {
    if (obj.hasOwnProperty(key)) {
      queryString += key + '=' + encodeURIComponent(obj[key]) + '&'
    }
  }
  return queryString.substring(0, queryString.length - 1)
}

// ============================================
// 7. Byte/File 함수들
// ============================================

/**
 * 파일 크기를 포맷된 문자열로 변환
 * @param {number} bytes - 바이트 수
 * @returns {string} 포맷된 크기
 */
common.formatFileSize = function(bytes) {
  if (typeof bytes !== 'number') {
    try {
      bytes = parseInt(bytes)
    } catch (e) {
      return ''
    }
  }
  if (bytes >= 1000000000) return (bytes / 1000000000).toFixed(2) + ' GB'
  if (bytes >= 1000000) return (bytes / 1000000).toFixed(2) + ' MB'
  return (bytes / 1000).toFixed(2) + ' KB'
}

/**
 * Byte 수 체크 및 제한
 * @param {jQuery} $container - 입력 요소
 * @param {number} maxByte - 최대 Byte
 */
common.checkByte = function($container, maxByte) {
  const str = $container.val()
  let rbyte = 0
  let rlen = 0

  for (let i = 0; i < str.length; i++) {
    const one_char = str.charAt(i)
    rbyte += escape(one_char).length > 4 ? 2 : 1

    if (rbyte <= maxByte) {
      rlen = i + 1
    }
  }

  if (rbyte > maxByte) {
    const maxChar = Math.floor(maxByte / 2)
    alert(`한글 ${maxChar}자 / 영문 ${maxByte}자를 초과 입력할 수 없습니다.`)
    $container.val(str.substr(0, rlen))
    common.checkByte($container, maxByte)
  }
}

// ============================================
// 8. 유틸리티 함수들
// ============================================

/**
 * 무작위 문자열 생성
 * @returns {string} 무작위 문자열
 */
common.getRandomString = function() {
  if (window.crypto && window.crypto.getRandomValues && navigator.userAgent.indexOf('Safari') === -1) {
    const arr = window.crypto.getRandomValues(new Uint32Array(3))
    let token = ''
    for (let i = 0; i < arr.length; i++) {
      token += arr[i].toString(36)
    }
    return token
  } else {
    return (Math.random() * new Date().getTime()).toString(36).replace(/\./g, '')
  }
}

/**
 * 나이 계산
 * @param {string} birthDate - 생년월일 (yyyy-MM-dd)
 * @returns {number} 나이
 */
common.calculateAge = function(birthDate) {
  const birthday = common.convertToDate(birthDate)
  if (!birthday) return -1

  const today = new Date()
  let years = today.getFullYear() - birthday.getFullYear()
  birthday.setFullYear(today.getFullYear())

  if (today < birthday) {
    years--
  }

  return years
}

/**
 * IE 버전 확인
 * @returns {number|boolean} IE 버전 또는 false
 */
common.getIEVersion = function() {
  const myNav = navigator.userAgent.toLowerCase()
  return (myNav.indexOf('msie') !== -1) ? parseInt(myNav.split('msie')[1]) : false
}

/**
 * Dummy Deferred 객체 생성
 * @returns {Promise} Promise 객체
 */
common.dummyDeferred = function() {
  return Promise.resolve()
}

// ============================================
// 9. Modal & Dialog 함수들
// ============================================

/**
 * 모달 다이얼로그 (jQuery확장)
 * @param {string} url - 팝업 URL
 * @param {Object} options - 옵션
 * @returns {jQuery} 다이얼로그 객체
 */
common.modalDialog = function(url, options = {}) {
  const defaults = {
    width: 700,
    height: 500,
    modal: true,
    closeButton: true,
    title: '팝업',
    callbackOk: null,
    callbackCancel: null,
    data: null
  }

  const opts = $.extend({}, defaults, options)

  const $dialog = $('<div></div>')
    .attr('id', 'modal_' + common.getRandomString())
    .addClass('modal-dialog')

  // 다이얼로그 로드
  if (url) {
    const formData = opts.data || {}
    $dialog.load(url, formData, function() {
      common._initModalDialog($dialog, opts)
    })
  } else {
    common._initModalDialog($dialog, opts)
  }

  return $dialog
}

/**
 * 모달 초기화 내부 함수
 */
common._initModalDialog = function($dialog, opts) {
  $('body').append($dialog)

  if ($dialog.dialog instanceof Function) {
    $dialog.dialog({
      modal: opts.modal,
      width: opts.width,
      height: opts.height,
      title: opts.title,
      close: function() {
        if (opts.callbackCancel) {
          opts.callbackCancel()
        }
        $dialog.dialog('destroy').remove()
      }
    })
  } else {
    // jQuery UI 없을 경우
    $dialog.css({
      'position': 'fixed',
      'width': opts.width + 'px',
      'height': opts.height + 'px',
      'top': '50%',
      'left': '50%',
      'margin-top': -(opts.height / 2) + 'px',
      'margin-left': -(opts.width / 2) + 'px',
      'z-index': 9999,
      'background': 'white',
      'border': '1px solid #ccc'
    })

    const $overlay = $('<div></div>').css({
      'position': 'fixed',
      'top': '0',
      'left': '0',
      'width': '100%',
      'height': '100%',
      'background': 'rgba(0,0,0,0.5)',
      'z-index': 9998
    })

    $overlay.on('click', function() {
      $overlay.remove()
      $dialog.remove()
      if (opts.callbackCancel) {
        opts.callbackCancel()
      }
    })

    $('body').append($overlay)
  }
}

/**
 * 모달 다이얼로그 닫기
 */
common.modalDialogCloseClick = function() {
  const $dialog = $(this).closest('.ui-dialog-content')
  if ($dialog.length > 0 && $dialog.dialog instanceof Function) {
    $dialog.dialog('close')
  } else {
    $(this).closest('.modal-dialog').remove()
    $('.modal-overlay').remove()
  }
}

/**
 * 확인 다이얼로그
 */
common.confirmUI = function(text, title = '확인', callbackOk = null, callbackCancel = null) {
  if (!title) {
    title = common.messages.common_info_title || '확인'
  }

  const $dialog = $('<div></div>')
    .addClass('confirm-dialog')
    .html(`<p>${text}</p>`)

  $('body').append($dialog)

  if ($dialog.dialog instanceof Function) {
    $dialog.dialog({
      title: title,
      modal: true,
      buttons: {
        '확인': function() {
          $(this).dialog('close').remove()
          if (callbackOk) callbackOk()
        },
        '취소': function() {
          $(this).dialog('close').remove()
          if (callbackCancel) callbackCancel()
        }
      }
    })
  } else {
    common.modal(text, title, callbackOk)
  }
}

/**
 * Alert 모달
 */
common.modal = function(text, title = '알림', callbackClose = null) {
  if (!title) {
    title = common.messages.common_info_title || '알림'
  }

  const $dialog = $('<div></div>')
    .addClass('alert-dialog')
    .html(`<p>${text}</p>`)

  $('body').append($dialog)

  if ($dialog.dialog instanceof Function) {
    $dialog.dialog({
      title: title,
      modal: true,
      buttons: {
        '확인': function() {
          $(this).dialog('close').remove()
          if (callbackClose) callbackClose()
        }
      }
    })
  } else {
    alert(text)
    if (callbackClose) callbackClose()
  }
}

// ============================================
// 10. Popup 함수들
// ============================================

/**
 * 파일업로드 팝업
 */
common.openFileUploadPopup = function(callbackSelect, allowMultiple = false) {
  const options = {
    width: 500,
    height: 400,
    title: '파일 업로드',
    data: { allowMultiple: allowMultiple ? 'Y' : 'N' }
  }

  return common.modalDialog('/popup/fileUpload.do', options)
}

/**
 * 주소 검색 팝업
 */
common.openAddrSearchPopup = function(callbackSelect) {
  const options = {
    width: 600,
    height: 500,
    title: '주소 검색'
  }

  return common.modalDialog('/popup/addrSearch.do', options)
}

/**
 * 부서 검색 팝업
 */
common.openDeptSearchPopup = function(callbackSelect) {
  const options = {
    width: 500,
    height: 400,
    title: '부서 검색'
  }

  return common.modalDialog('/popup/deptSearch.do', options)
}

/**
 * 임직원 검색 팝업
 */
common.openEmpSearchPopup = function(callbackSelect) {
  const options = {
    width: 600,
    height: 500,
    title: '임직원 검색'
  }

  return common.modalDialog('/popup/empSearch.do', options)
}

/**
 * 고객 검색 팝업
 */
common.openCustomerSearchPopup = function(callbackSelect) {
  const options = {
    width: 600,
    height: 500,
    title: '고객 검색'
  }

  return common.modalDialog('/popup/customerSearch.do', options)
}

/**
 * 프로젝트 검색 팝업
 */
common.openProjectSearchPopup = function(callbackSelect) {
  const options = {
    width: 600,
    height: 500,
    title: '프로젝트 검색'
  }

  return common.modalDialog('/popup/projectSearch.do', options)
}

/**
 * 제품 검색 팝업
 */
common.openGoodsSearchPopup = function(callbackSelect) {
  const options = {
    width: 500,
    height: 400,
    title: '제품 검색'
  }

  return common.modalDialog('/popup/goodsSearch.do', options)
}

/**
 * 상품 검색 팝업
 */
common.openProductSearchPopup = function(callbackSelect) {
  const options = {
    width: 500,
    height: 400,
    title: '상품 검색'
  }

  return common.modalDialog('/popup/productSearch.do', options)
}

/**
 * 예상손익분석 팝업
 */
common.openProfitAnalysisPopup = function(callbackSelect) {
  const options = {
    width: 700,
    height: 600,
    title: '예상손익분석서'
  }

  return common.modalDialog('/popup/profitAnalysis.do', options)
}

/**
 * 화면 검색 팝업
 */
common.openScrnSearchPopup = function(callbackSelect) {
  const options = {
    width: 500,
    height: 400,
    title: '화면 검색'
  }

  return common.modalDialog('/popup/scrnSearch.do', options)
}

/**
 * 메뉴 검색 팝업
 */
common.openMenuSearchPopup = function(callbackSelect) {
  const options = {
    width: 500,
    height: 400,
    title: '메뉴 검색'
  }

  return common.modalDialog('/popup/menuSearch.do', options)
}

/**
 * 추천이력 팝업
 */
common.openRcmdPopup = function(callbackSelect) {
  const options = {
    width: 500,
    height: 400,
    title: '추천이력'
  }

  return common.modalDialog('/popup/rcmd.do', options)
}

/**
 * 공통그룹코드 검색 팝업
 */
common.openComGrpCdSearchPopup = function(callbackSelect) {
  const options = {
    width: 500,
    height: 400,
    title: '공통그룹코드 검색'
  }

  return common.modalDialog('/popup/comGrpCdSearch.do', options)
}

/**
 * 기간 검색 팝업
 */
common.openDateSearchPopup = function(callbackSelect) {
  const options = {
    width: 400,
    height: 300,
    title: '기간 검색'
  }

  return common.modalDialog('/popup/dateSearch.do', options)
}

// ============================================
// 11. Combobox 함수들
// ============================================

/**
 * 부서 콤보박스 바인딩
 */
common.deptCombobox = function($combobox, selectedValue = null, options = {}) {
  const defaults = {
    allowAll: false,
    checkAuth: true
  }

  const opts = $.extend({}, defaults, options)

  const url = '/api/dept/query'
  const params = { authCheck: opts.checkAuth ? 'Y' : 'N' }

  $.ajax({
    url: url,
    type: 'POST',
    data: JSON.stringify(params),
    contentType: 'application/json',
    success: function(response) {
      $combobox.html('')

      if (opts.allowAll) {
        $combobox.append('<option value="">전체</option>')
      }

      if (response.data && Array.isArray(response.data)) {
        response.data.forEach(item => {
          const $option = $('<option></option>')
            .val(item.deptId || item.id)
            .text(item.deptName || item.name)
          $combobox.append($option)
        })
      }

      if (selectedValue) {
        $combobox.val(selectedValue)
      }
    },
    error: function() {
      console.error('Failed to load departments')
    }
  })
}

/**
 * 코드 콤보박스 바인딩
 */
common.codeCombobox = function($combobox, grpCd, selectedValue = null, options = {}) {
  const defaults = {
    allowAll: false,
    allowMultiple: false
  }

  const opts = $.extend({}, defaults, options)

  const url = '/api/code/query'
  const params = { grpCd: grpCd }

  $.ajax({
    url: url,
    type: 'POST',
    data: JSON.stringify(params),
    contentType: 'application/json',
    success: function(response) {
      $combobox.html('')

      if (opts.allowAll) {
        $combobox.append('<option value="">전체</option>')
      }

      if (response.data && Array.isArray(response.data)) {
        response.data.forEach(item => {
          const $option = $('<option></option>')
            .val(item.cd || item.codeCd)
            .text(item.cdName || item.codeNm)
          $combobox.append($option)
        })
      }

      if (selectedValue) {
        $combobox.val(selectedValue)
      }
    },
    error: function() {
      console.error('Failed to load codes')
    }
  })
}

/**
 * 필터 콤보박스 바인딩 (동적 데이터)
 */
common.filterComboBox = function($combobox, url, params = {}, options = {}) {
  const defaults = {
    allowAll: false,
    displayKey: 'name',
    valueKey: 'id',
    onLoaded: null
  }

  const opts = $.extend({}, defaults, options)

  params = $.extend({}, params || {})

  $.ajax({
    url: url,
    type: 'POST',
    data: JSON.stringify(params),
    contentType: 'application/json',
    success: function(response) {
      $combobox.html('')

      if (opts.allowAll) {
        $combobox.append('<option value="">전체</option>')
      }

      if (response.data && Array.isArray(response.data)) {
        response.data.forEach(item => {
          const value = item[opts.valueKey] || item.id
          const text = item[opts.displayKey] || item.name
          const $option = $('<option></option>')
            .val(value)
            .text(text)
          $combobox.append($option)
        })
      }

      if (opts.onLoaded) {
        opts.onLoaded($combobox)
      }
    },
    error: function() {
      console.error('Failed to load combobox data')
    }
  })
}

/**
 * 사업분류 콤보박스
 */
common.bsnsClsfCdCombobox = function($combobox, selectedValue = null) {
  common.codeCombobox($combobox, 'BSNS_CLSF_CD', selectedValue, { allowAll: true })
}

/**
 * 제품군 콤보박스
 */
common.productCombobox = function($combobox, selectedValue = null, options = {}) {
  const defaults = {
    allowAll: false
  }

  const opts = $.extend({}, defaults, options)

  const url = '/api/product/query'

  $.ajax({
    url: url,
    type: 'GET',
    success: function(response) {
      $combobox.html('')

      if (opts.allowAll) {
        $combobox.append('<option value="">전체</option>')
      }

      if (response.data && Array.isArray(response.data)) {
        response.data.forEach(item => {
          const $option = $('<option></option>')
            .val(item.productId)
            .text(item.productName)
          $combobox.append($option)
        })
      }

      if (selectedValue) {
        $combobox.val(selectedValue)
      }
    }
  })
}

/**
 * 제품 콤보박스
 */
common.goodsCombobox = function($combobox, selectedValue = null, options = {}) {
  const defaults = {
    allowAll: false
  }

  const opts = $.extend({}, defaults, options)

  const url = '/api/goods/query'

  $.ajax({
    url: url,
    type: 'GET',
    success: function(response) {
      $combobox.html('')

      if (opts.allowAll) {
        $combobox.append('<option value="">전체</option>')
      }

      if (response.data && Array.isArray(response.data)) {
        response.data.forEach(item => {
          const $option = $('<option></option>')
            .val(item.goodsId)
            .text(item.goodsName)
          $combobox.append($option)
        })
      }

      if (selectedValue) {
        $combobox.val(selectedValue)
      }
    }
  })
}

/**
 * 표준원가 콤보박스
 */
common.costAmtCombobox = function($combobox, selectedValue = null) {
  const url = '/api/costAmt/query'

  $.ajax({
    url: url,
    type: 'GET',
    success: function(response) {
      $combobox.html('')
      $combobox.append('<option value="">선택</option>')

      if (response.data && Array.isArray(response.data)) {
        response.data.forEach(item => {
          const $option = $('<option></option>')
            .val(item.costAmtId)
            .text(item.costAmtName)
          $combobox.append($option)
        })
      }

      if (selectedValue) {
        $combobox.val(selectedValue)
      }
    }
  })
}

/**
 * 기준연도 콤보박스
 */
common.critYearCombobox = function($combobox, selectedValue = null, options = {}) {
  const defaults = {
    startYear: 2010,
    endYear: new Date().getFullYear()
  }

  const opts = $.extend({}, defaults, options)

  $combobox.html('')
  $combobox.append('<option value="">선택</option>')

  for (let year = opts.endYear; year >= opts.startYear; year--) {
    const $option = $('<option></option>')
      .val(year)
      .text(year + '년')
    $combobox.append($option)
  }

  if (selectedValue) {
    $combobox.val(selectedValue)
  }
}

// ============================================
// 12. AJAX & Form 함수들
// ============================================

/**
 * AJAX 호출 (공통)
 */
common.callAjax = function(url, data = {}, options = {}) {
  const defaults = {
    type: 'POST',
    contentType: 'application/json',
    success: null,
    error: null,
    complete: null,
    encrypt: false,
    headers: {}
  }

  const opts = $.extend({}, defaults, options)

  // 더블 서브밋 토큰 추가
  if (common.setup.doubleSubmitToken) {
    data._token = common.setup.doubleSubmitToken
  }

  common.showLoading()

  return $.ajax({
    url: url,
    type: opts.type,
    data: typeof data === 'string' ? data : JSON.stringify(data),
    contentType: opts.contentType,
    headers: opts.headers,
    success: function(response) {
      common.hideLoading()
      if (opts.success) {
        opts.success(response)
      }
    },
    error: function(xhr, status, error) {
      common.hideLoading()
      if (xhr.status === 401) {
        alert('로그인이 필요합니다.')
        window.location.href = '/login'
      } else if (xhr.status === 403) {
        alert('접근 권한이 없습니다.')
      } else if (opts.error) {
        opts.error(xhr, status, error)
      } else {
        alert('요청 처리 중 오류가 발생했습니다.')
      }
    },
    complete: function() {
      if (opts.complete) {
        opts.complete()
      }
    }
  })
}

/**
 * 동기 AJAX 호출
 */
common.callSjax = function(url, data = {}, options = {}) {
  const defaults = {
    type: 'POST',
    contentType: 'application/json',
    async: false
  }

  const opts = $.extend({}, defaults, options)

  let result = null

  $.ajax({
    url: url,
    type: opts.type,
    data: typeof data === 'string' ? data : JSON.stringify(data),
    contentType: opts.contentType,
    async: opts.async,
    success: function(response) {
      result = response
    },
    error: function() {
      result = null
    }
  })

  return result
}

/**
 * 폼 제출
 */
common.submit = function($form, options = {}) {
  const defaults = {
    url: null,
    callback: null,
    validate: true
  }

  const opts = $.extend({}, defaults, options)

  if (opts.validate && !common.validateCheck) {
    return false
  }

  const url = opts.url || $form.attr('action')
  const formData = new FormData($form[0])

  common.showLoading()

  return $.ajax({
    url: url,
    type: 'POST',
    data: formData,
    processData: false,
    contentType: false,
    success: function(response) {
      common.hideLoading()
      if (opts.callback) {
        opts.callback(response)
      }
    },
    error: function(xhr, status, error) {
      common.hideLoading()
      alert('제출 중 오류가 발생했습니다.')
    }
  })
}

/**
 * 파일 업로드 (단일)
 */
common.uploadSingleFile = function($fileInput, options = {}) {
  const defaults = {
    url: '/api/file/upload',
    maxSize: 10485760, // 10MB
    allowedTypes: ['jpg', 'jpeg', 'png', 'pdf', 'xls', 'xlsx', 'doc', 'docx'],
    onSuccess: null,
    onError: null
  }

  const opts = $.extend({}, defaults, options)

  const files = $fileInput[0].files

  if (!files || files.length === 0) {
    alert('파일을 선택해주세요.')
    return false
  }

  const file = files[0]
  const fileSize = file.size
  const fileName = file.name
  const fileExt = fileName.split('.').pop().toLowerCase()

  // 크기 검증
  if (fileSize > opts.maxSize) {
    alert(`파일 크기는 ${opts.maxSize / 1024 / 1024}MB 이하여야 합니다.`)
    return false
  }

  // 확장자 검증
  if (opts.allowedTypes.indexOf(fileExt) === -1) {
    alert(`허용되지 않는 파일 형식입니다. (${opts.allowedTypes.join(', ')})`)
    return false
  }

  const formData = new FormData()
  formData.append('file', file)

  common.showLoading()

  $.ajax({
    url: opts.url,
    type: 'POST',
    data: formData,
    processData: false,
    contentType: false,
    success: function(response) {
      common.hideLoading()
      if (opts.onSuccess) {
        opts.onSuccess(response)
      }
    },
    error: function(xhr, status, error) {
      common.hideLoading()
      if (opts.onError) {
        opts.onError(xhr, status, error)
      } else {
        alert('파일 업로드 실패')
      }
    }
  })
}

/**
 * 파일 목록 조회
 */
common.getFileList = function(uploadId, options = {}) {
  const defaults = {
    url: '/api/file/list',
    onSuccess: null
  }

  const opts = $.extend({}, defaults, options)

  $.ajax({
    url: opts.url,
    type: 'GET',
    data: { uploadId: uploadId },
    success: function(response) {
      if (opts.onSuccess) {
        opts.onSuccess(response.data)
      }
    }
  })
}

// ============================================
// 13. Data Binding 함수들
// ============================================

/**
 * 객체 데이터를 폼에 바인딩
 */
common.bindObjectData = function(data, $container = null) {
  const $parent = $container || $('body')

  for (const key in data) {
    const value = data[key]
    const $element = $parent.find('[name="' + key + '"]')

    if ($element.length === 0) continue

    if ($element.is(':radio')) {
      $parent.find('input[name="' + key + '"][value="' + value + '"]').prop('checked', true)
    } else if ($element.is(':checkbox')) {
      $element.prop('checked', value === 'Y' || value === 'true' || value === true)
    } else if ($element.is('select')) {
      $element.val(value)
    } else if ($element.is('textarea')) {
      $element.val(value || '')
    } else if ($element.is('input')) {
      if ($element.attr('type') === 'password') {
        $element.val('')
      } else {
        $element.val(value || '')
      }
    } else {
      $element.text(value || '')
    }
  }
}

/**
 * 리스트 데이터를 테이블에 바인딩
 */
common.bindListData = function(listData, $template, $container) {
  if (!$template || !$container) return false

  $container.html('')

  if (!listData || listData.length === 0) {
    common.pagerEmptyData($container)
    return false
  }

  listData.forEach((item, index) => {
    const $clone = $template.clone(true)

    for (const key in item) {
      const $element = $clone.find('[name="' + key + '"]')
      if ($element.length > 0) {
        if ($element.is('input, textarea, select')) {
          $element.val(item[key])
        } else {
          $element.text(item[key])
        }
      }
    }

    $container.append($clone)
  })

  return true
}

/**
 * Select 드롭다운 바인딩
 */
common.bindSelect = function($select, data, options = {}) {
  const defaults = {
    keyField: 'id',
    displayField: 'name',
    allowEmpty: false,
    emptyText: '선택'
  }

  const opts = $.extend({}, defaults, options)

  $select.html('')

  if (opts.allowEmpty) {
    $select.append(`<option value="">${opts.emptyText}</option>`)
  }

  if (data && Array.isArray(data)) {
    data.forEach(item => {
      const value = item[opts.keyField] || item.id
      const text = item[opts.displayField] || item.name
      $select.append(`<option value="${value}">${text}</option>`)
    })
  }
}

/**
 * 폼 데이터를 객체로 변환
 */
common.getObject = function($form) {
  const object = {}

  $form.find('input, textarea, select').each(function() {
    const $this = $(this)
    const name = $this.attr('name')
    let value

    if (name) {
      if ($this.is(':radio, :checkbox')) {
        if ($this.is(':checked')) {
          value = $this.val()
        } else {
          return
        }
      } else {
        value = $this.val()
      }

      if (object[name]) {
        if (!Array.isArray(object[name])) {
          object[name] = [object[name]]
        }
        object[name].push(value)
      } else {
        object[name] = value
      }
    }
  })

  return object
}

/**
 * 검색 조건 객체 생성
 */
common.getObjectForSearch = function($container) {
  const searchObj = {}
  const $inputs = $container.find('input[name], select[name], textarea[name]')

  $inputs.each(function() {
    const $this = $(this)
    const name = $this.attr('name')
    const value = $this.val()

    if (name && value && value.trim() !== '') {
      searchObj[name] = value.trim()
    }
  })

  return searchObj
}

/**
 * 검색 조건 바인딩
 */
common.bindObjectForSearch = function(searchObj, $container) {
  for (const key in searchObj) {
    const $element = $container.find('[name="' + key + '"]')
    if ($element.length > 0) {
      $element.val(searchObj[key])
    }
  }
}

/**
 * 우선순위 옵션 생성
 */
common.getPriorityOption = function() {
  return [
    { value: '1', text: '높음' },
    { value: '2', text: '중간' },
    { value: '3', text: '낮음' }
  ]
}

/**
 * 선택 더미 바인딩
 */
common.bindSelectDummy = function($select) {
  $select.html('<option value="">선택</option>')
}

/**
 * Serialize input을 객체로
 */
common.inputSerializeObject = function($container) {
  return common.getObject($container)
}

// ============================================
// 14. Window & Navigation 함수들
// ============================================

/**
 * 윈도우 열기 (폼 제출)
 */
common.windowOpen = function(url, target = '_blank', params = null) {
  if (params && typeof params === 'object') {
    const paramStr = common.convertQueryString(params)
    url = url + (url.indexOf('?') > -1 ? '&' : '?') + paramStr
  }

  return window.open(url, target)
}

/**
 * 폼을 통해 링크 이동
 */
common.frmLocationHref = function(url, params = null, target = '_self') {
  if (params && typeof params === 'object') {
    const $form = $('<form></form>')
      .attr('action', url)
      .attr('method', 'post')
      .attr('target', target)

    for (const key in params) {
      $form.append(`<input type="hidden" name="${key}" value="${params[key]}">`)
    }

    $('body').append($form)
    $form.submit()
    $form.remove()
  } else {
    if (target === '_self') {
      window.location.href = url
    } else {
      window.open(url, target)
    }
  }
}

/**
 * 엑셀 다운로드 (POST)
 */
common.excelDownloadPost = function(url, params = {}) {
  const paramStr = common.convertQueryString(params)
  const fullUrl = url + (url.indexOf('?') > -1 ? '&' : '?') + paramStr + '&_format=excel'

  window.location.href = fullUrl
}

/**
 * Wink 윈도우 열기
 */
common.windowWinkOpen = function(url, width = 800, height = 600) {
  const left = (window.screen.width - width) / 2
  const top = (window.screen.height - height) / 2

  return window.open(url, 'winkWindow', `width=${width},height=${height},left=${left},top=${top},resizable=yes,scrollbars=yes`)
}

/**
 * Wink용 HTML 생성
 */
common.getHtmlForWink = function(data) {
  let html = '<form>'
  for (const key in data) {
    html += `<input type="hidden" name="${key}" value="${data[key]}">`
  }
  html += '</form>'
  return html
}

/**
 * 메뉴 디스패처
 */
common.dispatcherMenu = function(menuId, url) {
  common.frmLocationHref(url, { menuId: menuId })
}

// ============================================
// 15. Calendar & Event 함수들
// ============================================

/**
 * 달력에 년도 네비게이션 추가
 */
common.showPrevNextYearButton = function($datepicker) {
  if (!$datepicker || $datepicker.length === 0) return

  // jQuery UI datepicker에 년도 버튼 추가
  const $prevBtn = $('<button type="button" class="ui-datepicker-year-prev">◀</button>')
  const $nextBtn = $('<button type="button" class="ui-datepicker-year-next">▶</button>')

  $datepicker.find('.ui-datepicker-header').prepend($nextBtn, $prevBtn)
}

/**
 * 이벤트 핸들러 추가
 */
common.addEventHandler = function($element, eventType, handler) {
  if (!$element || $element.length === 0) return false

  $element.on(eventType, handler)
  return true
}

/**
 * 다중 함수 호출
 */
common.callMultiFunction = function(functionList, data = null) {
  if (!Array.isArray(functionList)) {
    return false
  }

  for (let i = 0; i < functionList.length; i++) {
    if (typeof functionList[i] === 'function') {
      functionList[i](data)
    } else if (typeof functionList[i] === 'string') {
      const func = window[functionList[i]]
      if (typeof func === 'function') {
        func(data)
      }
    }
  }

  return true
}

/**
 * Textarea 높이 자동 조정
 */
common.textareaResize = function($textarea) {
  if (!$textarea || $textarea.length === 0) return

  $textarea.each(function() {
    const minHeight = parseInt($(this).css('min-height')) || 0
    if (this.scrollHeight > minHeight) {
      $(this).css('height', '1px')
      $(this).css('height', (this.scrollHeight + 3) + 'px')
    } else {
      $(this).css('height', $(this).css('min-height'))
    }
  })
}

// ============================================
// 16. Image Viewer 함수들
// ============================================

/**
 * 이미지뷰어 초기화
 */
common.imageViewer = function($container, options = {}) {
  const defaults = {
    viewerUrl: '/viewer',
    downloadUrl: '/download',
    deleteUrl: '/api/image/delete'
  }

  const opts = $.extend({}, defaults, options)

  $container.addClass('image-viewer-container')
  $container.data('viewerOpts', opts)
}

/**
 * 이미지뷰어 클릭 이벤트
 */
common.imageViewerClick = function(imageId) {
  const url = `/viewer?id=${imageId}`
  common.windowOpen(url, '_blank')
}

/**
 * 이미지 추가
 */
common.imageViewerInsert = function($container, imageData) {
  const opts = $container.data('viewerOpts') || {}

  const $image = $('<div class="image-item"></div>')
    .html(`
            <img src="${imageData.thumbnailUrl}" alt="${imageData.imageName}">
            <div class="image-actions">
                <button class="view-btn">보기</button>
                <button class="delete-btn">삭제</button>
            </div>
        `)

  $image.find('.view-btn').on('click', function() {
    common.imageViewerClick(imageData.imageId)
  })

  $image.find('.delete-btn').on('click', function() {
    common.imageViewerDelete($container, imageData.imageId)
  })

  $container.append($image)
}

/**
 * 이미지 수정
 */
common.imageViewerUpdate = function($container, imageId, imageData) {
  const $image = $container.find(`[data-image-id="${imageId}"]`)
  if ($image.length > 0) {
    $image.find('img').attr('src', imageData.thumbnailUrl)
  }
}

/**
 * 이미지 삭제
 */
common.imageViewerDelete = function($container, imageId) {
  const opts = $container.data('viewerOpts') || {}

  if (!confirm('이미지를 삭제하시겠습니까?')) {
    return false
  }

  $.ajax({
    url: opts.deleteUrl,
    type: 'POST',
    data: JSON.stringify({ imageId: imageId }),
    contentType: 'application/json',
    success: function() {
      $container.find(`[data-image-id="${imageId}"]`).remove()
    },
    error: function() {
      alert('이미지 삭제 실패')
    }
  })
}

/**
 * 이미지 표시
 */
common.showImage = function(imageId) {
  const url = `/image/view?id=${imageId}`
  common.windowOpen(url, '_blank')
}

/**
 * 이미지 목록 표시
 */
common.showImageList = function($container, imageIds = []) {
  $container.html('')

  if (!imageIds || imageIds.length === 0) {
    $container.append('<p>이미지가 없습니다.</p>')
    return
  }

  imageIds.forEach(imageId => {
    const $item = $(`
            <div class="image-list-item" data-image-id="${imageId}">
                <img src="/image/thumbnail?id=${imageId}" alt="Image">
                <div class="image-actions">
                    <button class="btn-view">보기</button>
                    <button class="btn-delete">삭제</button>
                </div>
            </div>
        `)

    $item.find('.btn-view').on('click', function() {
      common.showImage(imageId)
    })

    $container.append($item)
  })
}

// ============================================
// 17. Complex Functions
// ============================================

/**
 * 전결규정 처리
 */
common.processComposeReglApprovalLine = function(approvalData) {
  const approvalLine = []

  if (!approvalData || approvalData.length === 0) {
    return approvalLine
  }

  approvalData.forEach(item => {
    approvalLine.push({
      empId: item.empId,
      empName: item.empName,
      deptName: item.deptName,
      approvalStatus: item.approvalStatus || 'PENDING',
      approvalDate: item.approvalDate || null,
      approvalComment: item.approvalComment || ''
    })
  })

  return approvalLine
}

/**
 * CEO 정보 조회
 */
common.selectCEOInfo = function() {
  return common.callSjax('/api/emp/ceo', {})
}

/**
 * 권한 확인
 */
common.isAuthCheck = function() {
  const sessionUrl = '/api/session/check'
  const result = common.callSjax(sessionUrl, {})

  return result && result.authenticated === true
}

/**
 * 페이지 사용자 그룹 목록
 */
common.pageUserGrpList = function(pageRoleList) {
  let pageRoleIds = ''
  if (pageRoleList && Array.isArray(pageRoleList)) {
    for (let i = 0; i < pageRoleList.length; i++) {
      pageRoleIds += pageRoleList[i].roleId + ','
    }
    pageRoleIds = pageRoleIds.substring(0, pageRoleIds.length - 1)
  }
  return pageRoleIds
}

/**
 * 예상실적 팝업
 */
common.estiBrslListPopupView = function(options = {}) {
  const defaults = {
    width: 800,
    height: 600,
    title: '예상실적 상세'
  }

  const opts = $.extend({}, defaults, options)

  return common.modalDialog('/popup/estiBrslList.do', {
    width: opts.width,
    height: opts.height,
    title: opts.title
  })
}

/**
 * 비교분석 팝업
 */
common.cmprAnlyListPopupView = function(options = {}) {
  const defaults = {
    width: 900,
    height: 700,
    title: '비교분석'
  }

  const opts = $.extend({}, defaults, options)

  return common.modalDialog('/popup/cmprAnlyList.do', {
    width: opts.width,
    height: opts.height,
    title: opts.title
  })
}

/**
 * 다단 컨테이너 설정
 */
common.setMultiContainer = function($container, containerConfigs = []) {
  if (!$container || $container.length === 0) return false

  $container.html('')

  containerConfigs.forEach((config, index) => {
    const $panel = $(`<div class="container-panel" data-index="${index}"></div>`)
    $panel.append(config.html || '')
    $container.append($panel)
  })

  return true
}

// ============================================
// 18. 추가 Utility 함수들
// ============================================

/**
 * 세션 업데이트
 */
common.updateSession = function(sessionData) {
  $.ajax({
    url: '/api/session/update',
    type: 'POST',
    data: JSON.stringify(sessionData),
    contentType: 'application/json',
    success: function() {
      console.log('Session updated')
    }
  })
}

/**
 * 메시지 포맷
 */
common.getMessage = function(messageKey, params = []) {
  let message = common.messages[messageKey] || messageKey

  if (Array.isArray(params)) {
    params.forEach((param, index) => {
      message = message.replace(new RegExp(`\\{${index}\\}`, 'g'), param)
    })
  }

  return message
}

/**
 * URL 파라미터 변환
 */
common.convertParameter = function(url, paramKey, paramValue) {
  const regex = new RegExp(`([?&])${paramKey}=([^&]*)`)

  if (regex.test(url)) {
    return url.replace(regex, `$1${paramKey}=${paramValue}`)
  } else {
    const separator = url.indexOf('?') > -1 ? '&' : '?'
    return url + separator + paramKey + '=' + paramValue
  }
}

/**
 * 함수 동적 호출
 */
common.callFunction = function(functionName, args = []) {
  if (typeof window[functionName] === 'function') {
    return window[functionName].apply(window, args)
  }
  return null
}

/**
 * 배열을 콜렉션으로 변환
 */
common.convertCollectionFromArray = function(arr) {
  const collection = {}

  if (Array.isArray(arr)) {
    arr.forEach((item, index) => {
      collection[index] = item
    })
  }

  return collection
}

/**
 * 멤버 객체 변환
 */
common.convertMemberObjectFromObject = function(obj) {
  return obj && typeof obj === 'object' ? Object.assign({}, obj) : {}
}

/**
 * 대기 함수
 */
common.wait = function(ms) {
  return new Promise(resolve => setTimeout(resolve, ms))
}

/**
 * 날짜 값 설정
 */
common.setDataValue = function($element, value) {
  if ($element && $element.length > 0) {
    if ($element.is('input, textarea, select')) {
      $element.val(value)
    } else {
      $element.text(value)
    }
  }
}

/**
 * 날짜 값 반환
 */
common.returnDataValue = function($element) {
  if (!$element || $element.length === 0) {
    return null
  }

  if ($element.is('input, textarea, select')) {
    return $element.val()
  } else {
    return $element.text()
  }
}

/**
 * 변수값 변경 추적
 */
common.changeObjectValue = function(originalObj, changedObj) {
  const changes = {}

  for (const key in changedObj) {
    if (originalObj[key] !== changedObj[key]) {
      changes[key] = {
        oldValue: originalObj[key],
        newValue: changedObj[key]
      }
    }
  }

  return changes
}

// ============================================
// 19. Paging 함수들
// ============================================

/**
 * 페이징 처리
 */
common.pager = function($container, totalRecords, options = {}) {
  const defaults = {
    pageSize: 10,
    pageGroup: 10,
    currentPage: 1,
    onPageChange: null
  }

  const opts = $.extend({}, defaults, options)

  if (totalRecords <= opts.pageSize) {
    $container.html('').hide()
    return
  }

  const totalPages = Math.ceil(totalRecords / opts.pageSize)
  const startPage = Math.floor((opts.currentPage - 1) / opts.pageGroup) * opts.pageGroup + 1
  const endPage = Math.min(startPage + opts.pageGroup - 1, totalPages)

  let html = '<div class="pagination">'

  if (startPage > 1) {
    html += `<a href="#" class="page-link" data-page="1">«</a>`
    html += `<a href="#" class="page-link" data-page="${startPage - 1}">‹</a>`
  }

  for (let i = startPage; i <= endPage; i++) {
    const active = i === opts.currentPage ? 'active' : ''
    html += `<a href="#" class="page-link ${active}" data-page="${i}">${i}</a>`
  }

  if (endPage < totalPages) {
    html += `<a href="#" class="page-link" data-page="${endPage + 1}">›</a>`
    html += `<a href="#" class="page-link" data-page="${totalPages}">»</a>`
  }

  html += '</div>'

  $container.html(html)
  $container.show()

  $container.find('.page-link').on('click', function(e) {
    e.preventDefault()
    const page = $(this).data('page')
    if (opts.onPageChange) {
      opts.onPageChange(page)
    }
  })
}

/**
 * 빈 페이징 데이터 표시
 */
common.pagerEmptyData = function($tbody, $pager = null) {
  if ($tbody && $tbody.length > 0) {
    $tbody.html(`
            <tr>
                <td colspan="100" style="text-align: center; padding: 20px; background-color: #f9f9f9;">
                    데이터가 존재하지 않습니다.
                </td>
            </tr>
        `)
  }

  if ($pager && $pager.length > 0) {
    $pager.hide()
  }
}

// ============================================
// 20. jQuery Extension 함수들
// ============================================

/**
 * getUrlVars - URL의 쿼리스트링을 객체로 변환
 */
if (!$.getUrlVars) {
  $.getUrlVars = function() {
    const vars = []
    let queryString = ''

    if (window.location.href.indexOf('=') < 0) {
      return vars
    }

    queryString = window.location.href.slice(window.location.href.indexOf('?') + 1)
    const hashes = queryString.split('&')

    for (let i = 0; i < hashes.length; i++) {
      const hash = hashes[i].split('=')
      const key = hash[0].toLowerCase()
      const value = hash[1]

      let hasKey = false
      for (let j = 0; j < vars.length; j++) {
        if (vars[j] === key) {
          hasKey = true
          break
        }
      }

      if (!hasKey) {
        vars.push(key)
        vars[key] = value
      } else {
        let arr = []
        if (typeof vars[key] === 'string') {
          arr.push(vars[key])
        } else {
          arr = vars[key].slice()
        }
        vars[key] = arr
        vars[key].push(value)
      }
    }

    return vars
  }
}

/**
 * getUrlVar - URL에서 특정 매개변수값 가져오기
 */
if (!$.getUrlVar) {
  $.getUrlVar = function(name) {
    return $.getUrlVars()[name.toLowerCase()]
  }
}

/**
 * fn.clear - Form 내 요소 초기화
 */
if (!$.fn.clear) {
  $.fn.clear = function(includeHidden) {
    const re = /^(?:color|date|datetime|email|month|number|password|range|search|tel|text|time|url|week)$/i

    $(this).find('input:not(:disabled),textarea,select,:hidden[name=ModelType],:hidden[name=UniqueKey],:hidden[name^=DoubleSubmit_]').each(function() {
      const t = this.type
      const tag = this.tagName.toLowerCase()

      if (re.test(t) || tag === 'textarea') {
        this.value = ''
      } else if (t === 'checkbox' || t === 'radio') {
        this.checked = false
      } else if (tag === 'select') {
        this.selectedIndex = -1
      } else if (t === 'file') {
        $(this).replaceWith($(this).clone(true))
      } else if (includeHidden) {
        if ((includeHidden === true && /hidden/.test(t)) ||
                    (typeof includeHidden === 'string' && $(this).is(includeHidden))) {
          this.value = ''
        }
      }

      $(this).trigger('change')
    })

    return this
  }
}

/**
 * fn.changeObjectValue - 값 변경 추적
 */
if (!$.fn.changeObjectValue) {
  $.fn.changeObjectValue = function(obj, callback) {
    if (obj === null) {
      obj = {}
    }

    $(this).find('input:not(:disabled),textarea,select').each(function() {
      const ele = this
      if (ele.name !== '') {
        $(ele).unbind('change').on('change', function() {
          obj[ele.name] = $(this).val()
          if (callback !== null) {
            callback(obj)
          }
        })
      }
    })

    return this
  }
}

// ============================================
// 21. Date Prototype 확장
// ============================================

/**
 * Date.prototype.addWeek - 주(week) 더하기
 */
if (!Date.prototype.addWeek) {
  Date.prototype.addWeek = function(val) {
    const date = new Date(this.getTime())
    date.setDate(date.getDate() + val * 7)
    return date
  }
}

/**
 * Date.prototype.minusDay - 일 빼기
 */
if (!Date.prototype.minusDay) {
  Date.prototype.minusDay = function(val) {
    const date = new Date(this.getTime())
    date.setDate(date.getDate() - val)
    return date
  }
}

/**
 * Date.prototype.minusWeek - 주(week) 빼기
 */
if (!Date.prototype.minusWeek) {
  Date.prototype.minusWeek = function(val) {
    const date = new Date(this.getTime())
    date.setDate(date.getDate() - val * 7)
    return date
  }
}

/**
 * Date.prototype.minusMonth - 월 빼기
 */
if (!Date.prototype.minusMonth) {
  Date.prototype.minusMonth = function(val) {
    const date = new Date(this.getTime())
    date.setMonth(date.getMonth() - val)
    return date
  }
}

/**
 * Date.prototype.minusYear - 년 빼기
 */
if (!Date.prototype.minusYear) {
  Date.prototype.minusYear = function(val) {
    const date = new Date(this.getTime())
    date.setFullYear(date.getFullYear() - val)
    return date
  }
}

// ============================================
// 22. String Prototype 확장
// ============================================

/**
 * String.prototype.padLeft - 왼쪽 패딩
 */
if (!String.prototype.padLeft) {
  String.prototype.padLeft = function(totalWidth, paddingChar) {
    return Array(totalWidth - this.length + 1).join(paddingChar || ' ') + this
  }
}

/**
 * String.prototype.padRight - 오른쪽 패딩
 */
if (!String.prototype.padRight) {
  String.prototype.padRight = function(totalWidth, paddingChar) {
    return this + Array(totalWidth - this.length + 1).join(paddingChar || ' ')
  }
}

/**
 * String.prototype.trimToLength - 길이 제한
 */
if (!String.prototype.trimToLength) {
  String.prototype.trimToLength = function(m) {
    if (this.length > m) {
      return this.substring(0, m) + '...'
    } else {
      return this
    }
  }
}

/**
 * String.prototype.queryStringToJSON - queryString을 JSON으로 변환
 */
if (!String.prototype.queryStringToJSON) {
  String.prototype.queryStringToJSON = function() {
    const href = this
    const qStr = href.replace(/(.*?\?)/, '')
    const qArr = decodeURI(qStr).split('&')
    const stack = {}

    for (let i = 0; i < qArr.length; i++) {
      const a = qArr[i].split('=')
      const name = a[0]
      const value = $.isNumeric(a[1]) ? parseFloat(a[1]) : (a[1] === null ? '' : a[1])

      if (name.match(/(.*?)\[(.*?)\]/)) {
        const baseName = RegExp.$1
        const subName = RegExp.$2

        if (!Object.prototype.hasOwnProperty.call(stack, baseName)) {
          stack[baseName] = {}
        }
        stack[baseName][subName] = value
      } else {
        if (!Object.prototype.hasOwnProperty.call(stack, name)) {
          stack[name] = []
        }
        if (Array.isArray(stack[name])) {
          stack[name].push(value)
        }
      }
    }

    return stack
  }
}

// ============================================
// 23. 추가 기능 (KKPCCommon)
// ============================================

/**
 * Browser 감지
 */
common.browser = (function() {
  const obj = {
    ie: false,
    edge: false,
    chrome: false,
    firefox: false,
    safari: false,
    opera: false
  }

  if ((window.opr && window.opr.addons) || window.opera || (navigator.userAgent.indexOf(' OPR/') >= 0)) {
    obj.opera = true
  }
  if (typeof InstallTrigger !== 'undefined') {
    obj.firefox = true
  }
  if (Object.prototype.toString.call(window.HTMLElement).indexOf('Constructor') > 0) {
    obj.safari = true
  }
  if ((/* @cc_on!@ */false) || (document.documentMode)) {
    obj.ie = true
  }
  if (!(document.documentMode) && window.StyleMedia) {
    obj.edge = true
  }
  if (window.chrome && window.chrome.webstore) {
    obj.chrome = true
  }

  return obj
})()

/**
 * globalCallback - 페이지 콜백 리스너
 */
common.callbackListenerList = common.callbackListenerList || []
common.globalCallback = function(key, obj) {
  const promises = []

  for (let i = 0; i < common.callbackListenerList.length; i++) {
    if (common.callbackListenerList[i] && common.callbackListenerList[i].callback !== null) {
      const promise = common.callbackListenerList[i].callback(key, obj)
      if (promise !== null) {
        promises.push(promise)
      }
    }
  }

  if (promises.length === 0) {
    return common.dummyDeferred()
  } else {
    return Promise.all(promises)
  }
}

/**
 * afterSubmitProccess - 외부 submit 후 처리
 */
common.afterSubmitProccess = function(responseText, $form) {
  if (typeof responseText === 'string') {
    try {
      responseText = JSON.parse(responseText)
    } catch (e) {
      console.error('JSON parse error:', e)
    }
  }
  return responseText
}

/**
 * C# .NET Date 형식 변환
 */
common.convertDateFromCSharpDate = function(data) {
  if (data && data.length === 21) {
    return new Date(parseInt(data.substring(6, data.length - 2)))
  }
  return null
}

/**
 * File Upload - 파일 업로드 컴포넌트
 */
common.fileUpload = function($param, callback) {
  const defaults = {
    width: 50,
    height: 20,
    isButton: true,
    isDisable: false,
    isHide: false,
    isNewLine: false,
    text: '찾아보기',
    cursor: 'pointer'
  }

  const $option = $.extend({}, defaults, $param)

  if ($option.target === undefined) {
    common.modal('target은(는) 필수항목입니다.')
    return
  }
  if ($option.url === undefined) {
    common.modal('url은(는) 필수항목입니다.')
    return
  }

  if ($option.wrapClass !== undefined) {
    $($option.target).addClass($option.wrapClass)
  }

  if ($option.isButton !== undefined) {
    $($option.target).append($option.text)
  }

  if ($option.isDisable === true || (common.getIEVersion() && common.getIEVersion() < 10)) {
    $($option.target).addClass('base-disable')
  }

  $option.isHide === true ? $($option.target).hide() : $($option.target).show()
  $($option.target).css('display', $option.isNewLine === true ? 'block' : 'inline-block')
  $($option.target).css('width', $option.width)
  $($option.target).css('height', $option.height)
  $($option.target).css('cursor', $option.cursor)

  if ($option.color !== undefined) $($option.target).css('color', $option.color)
  if ($option.textAlign !== undefined) $($option.target).css('text-align', $option.textAlign)
  if ($option.fontFamily !== undefined) $($option.target).css('font-family', $option.fontFamily)
  if ($option.fontSize !== undefined) $($option.target).css('font-size', $option.fontSize)
  if ($option.backgroundColor !== undefined) $($option.target).css('background-color', $option.backgroundColor)

  const html = '<input type="file" name="' + $($option.target).attr('id') + '">'
  $($option.target).append(html)

  const $fileInput = $($option.target + ' input[type="file"][name="' + $($option.target).attr('id') + '"]')
  $fileInput.css('width', $option.width)
  $fileInput.css('height', $option.height)
  $fileInput.css('display', $option.isButton === true ? 'none' : 'block')

  if ($option.isMultiple) {
    $fileInput.attr('multiple', 'multiple')
  }

  common.fileUploadTrigger($option)
}

/**
 * File Upload Trigger
 */
common.fileUploadTrigger = function($option) {
  if ($option.target === undefined) {
    common.modal('target은(는) 필수항목입니다.')
    return
  }

  if ($option.isDisable === undefined) {
    common.modal('isDisable은(는) 필수항목입니다.')
    return
  }

  if ($option.isDisable || (common.getIEVersion() && common.getIEVersion() < 10)) {
    $($option.target).css('opacity', '0.5')
    $($option.target).css('cursor', 'default')
    $($option.target).off('click')
    $($option.target).on('click', function() {
      if (common.getIEVersion() && common.getIEVersion() < 10) {
        common.modal('IE 9 이하는 파일업로드를 지원하지 않습니다.')
      }
    })
  } else {
    $($option.target).css('opacity', '1')
    $($option.target).css('cursor', 'pointer')
    $($option.target).off('click')
    $($option.target).on('click', function() {
      $($option.target + ' input[type="file"][name="' + $($option.target).attr('id') + '"]').click()
    })
  }
}

// ============================================
// 24. jQuery Validator Custom Methods
// ============================================

/**
 * jQuery Validator 커스텀 메서드들 등록
 */
if (typeof $.validator !== 'undefined') {
  // customrequired - 커스텀 필수값 검증
  $.validator.addMethod('customrequired', function(value, element) {
    return this.optional(element) || common.isNotEmpty(value)
  }, '필수항목입니다.')

  // aftertoday - 오늘 이후 날짜 검증
  $.validator.addMethod('aftertoday', function(value, element) {
    return this.optional(element) || new Date(value) >= new Date(new Date().setHours(0, 0, 0, 0))
  }, '오늘 이후의 날짜를 입력하세요.')

  // beforetoday - 오늘 이전 날짜 검증
  $.validator.addMethod('beforetoday', function(value, element) {
    return this.optional(element) || new Date(value) <= new Date(new Date().setHours(0, 0, 0, 0))
  }, '오늘 이전의 날짜를 입력하세요.')

  // alphanumeric - 영문+숫자만 허용
  $.validator.addMethod('alphanumeric', function(value, element) {
    return this.optional(element) || /^[a-zA-Z0-9]+$/.test(value)
  }, '영문과 숫자만 입력하세요.')

  // datecompare - 날짜 비교
  $.validator.addMethod('datecompare', function(value, element, params) {
    if (this.optional(element)) return true
    const targetDate = $(params).val()
    if (!targetDate) return true
    return new Date(value) <= new Date(targetDate)
  }, '시작일자가 종료일자보다 클 수 없습니다.')

  // restrictdate - 특정 날짜 범위 검증
  $.validator.addMethod('restrictdate', function(value, element, param) {
    if (this.optional(element)) return true
    const dateValue = new Date(value)
    const minDate = new Date(param[0])
    const maxDate = new Date(param[1])
    return dateValue >= minDate && dateValue <= maxDate
  }, '지정된 날짜 범위를 벗어났습니다.')

  // customfixedlength - 고정 길이 검증
  $.validator.addMethod('customfixedlength', function(value, element, param) {
    return this.optional(element) || value.toString().length === parseInt(param)
  }, function(param) {
    return param + '자리를 입력하세요.'
  })

  // custommaxlength - 최대 길이 검증
  $.validator.addMethod('custommaxlength', function(value, element, param) {
    return this.optional(element) || value.toString().length <= parseInt(param)
  }, function(param) {
    return param + '자 이하를 입력하세요.'
  })

  // customminlength - 최소 길이 검증
  $.validator.addMethod('customminlength', function(value, element, param) {
    return this.optional(element) || value.toString().length >= parseInt(param)
  }, function(param) {
    return param + '자 이상을 입력하세요.'
  })

  // customrangelength - 길이 범위 검증
  $.validator.addMethod('customrangelength', function(value, element, param) {
    const length = value.toString().length
    return this.optional(element) || (length >= parseInt(param[0]) && length <= parseInt(param[1]))
  }, function(param) {
    return param[0] + '자 이상 ' + param[1] + '자 이하를 입력하세요.'
  })

  // maxnumber - 최대값 검증
  $.validator.addMethod('maxnumber', function(value, element, param) {
    return this.optional(element) || parseFloat(value) <= parseFloat(param)
  }, function(param) {
    return param + ' 이하를 입력하세요.'
  })

  // minnumber - 최소값 검증
  $.validator.addMethod('minnumber', function(value, element, param) {
    return this.optional(element) || parseFloat(value) >= parseFloat(param)
  }, function(param) {
    return param + ' 이상을 입력하세요.'
  })

  // rangenumberic - 숫자 범위 검증
  $.validator.addMethod('rangenumberic', function(value, element, param) {
    const numValue = parseFloat(value)
    return this.optional(element) || (numValue >= parseFloat(param[0]) && numValue <= parseFloat(param[1]))
  }, function(param) {
    return param[0] + ' 이상 ' + param[1] + ' 이하를 입력하세요.'
  })

  // stringcompare - 문자열 비교
  $.validator.addMethod('stringcompare', function(value, element, param) {
    return this.optional(element) || value === $(param).val()
  }, '입력한 값이 일치하지 않습니다.')

  // password - 비밀번호 검증 (영문, 숫자, 특수문자 조합)
  $.validator.addMethod('password', function(value, element) {
    return this.optional(element) || /^(?=.*[a-zA-Z])(?=.*[0-9])(?=.*[!@#$%^&*])/.test(value)
  }, '영문, 숫자, 특수문자가 포함되어야 합니다.')

  // datatype - 데이터 타입 검증
  $.validator.addMethod('datatype', function(value, element, param) {
    if (this.optional(element)) return true

    switch (param) {
      case 'alphanumeric':
        return /^[a-zA-Z0-9]*$/.test(value)
      case 'numeric':
        return /^[0-9]*$/.test(value)
      case 'alpha':
        return /^[a-zA-Z]*$/.test(value)
      case 'email':
        return /^[a-zA-Z0-9._%-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,4}$/.test(value)
      case 'date':
        return /^\d{4}-\d{2}-\d{2}$/.test(value)
      default:
        return true
    }
  }, '올바른 형식이 아닙니다.')

  // Jumin - 주민등록번호 검증
  $.validator.addMethod('jumin', function(value, element) {
    if (this.optional(element)) return true

    const jumin = value.replace(/[^0-9]/g, '')
    if (jumin.length !== 13) return false

    let chk = 0
    const multipliers = [2, 3, 4, 5, 6, 7, 8, 9, 2, 3, 4, 5]

    for (let i = 0; i < 12; i++) {
      chk += multipliers[i] * parseInt(jumin.charAt(i))
    }

    const remainder = (11 - (chk % 11)) % 10
    return remainder === parseInt(jumin.charAt(12))
  }, '올바른 주민등록번호가 아닙니다.')

  // BusinessNumber - 사업자등록번호 검증
  $.validator.addMethod('businessnumber', function(value, element) {
    if (this.optional(element)) return true

    const biz = value.replace(/[^0-9]/g, '')
    if (biz.length !== 10) return false

    let sum = 0
    const multipliers = [1, 3, 7, 1, 3, 7, 1, 3, 5, 9]

    for (let i = 0; i < 10; i++) {
      sum += parseInt(biz.charAt(i)) * multipliers[i]
    }

    return sum % 10 === 0
  }, '올바른 사업자등록번호가 아닙니다.')

  // CorporateNumber - 법인등록번호 검증
  $.validator.addMethod('corporatenumber', function(value, element) {
    if (this.optional(element)) return true

    const corp = value.replace(/[^0-9]/g, '')
    if (corp.length !== 13) return false

    let sum = 0
    const multipliers = [1, 2, 1, 2, 1, 2, 1, 2, 1, 2, 1, 2]
    const digits = []

    for (let i = 0; i < 12; i++) {
      const num = parseInt(corp.charAt(i)) * multipliers[i]
      digits.push(num % 10 + Math.floor(num / 10))
    }

    for (let i = 0; i < digits.length; i++) {
      sum += digits[i]
    }

    const checkDigit = (10 - (sum % 10)) % 10
    return checkDigit === parseInt(corp.charAt(12))
  }, '올바른 법인등록번호가 아닙니다.')

  // PhoneNumber - 전화번호 검증
  $.validator.addMethod('phonenumber', function(value, element) {
    if (this.optional(element)) return true
    const phone = value.replace(/[^0-9]/g, '')
    return phone.length >= 10 && phone.length <= 11
  }, '올바른 전화번호가 아닙니다.')

  // CellphoneNumber - 휴대폰번호 검증
  $.validator.addMethod('cellphonenumber', function(value, element) {
    if (this.optional(element)) return true
    const mobile = value.replace(/[^0-9]/g, '')
    return /^01[0-9]/.test(mobile) && mobile.length === 11
  }, '올바른 휴대폰번호가 아닙니다.')
}

// ============================================
// 25. 키보드 입력 제한 핸들러
// ============================================

/**
 * Document Ready에서 키보드 입력 제한 설정
 */
if (typeof $ !== 'undefined') {
  $(document).on('keydown', 'input.float', function(e) {
    // 숫자, 소수점, 백스페이스, 삭제, 탭, 엔터, 좌우 화살표 허용
    const allowedKeys = [46, 8, 9, 13, 27, 37, 39, 188, 190]
    const key = e.keyCode

    if (allowedKeys.indexOf(key) !== -1 ||
            (key >= 48 && key <= 57) || // 0-9
            (key >= 96 && key <= 105) || // numpad 0-9
            (e.ctrlKey || e.metaKey || e.altKey)) {
      return
    }
    e.preventDefault()
  })

  $(document).on('keydown', 'input.uint', function(e) {
    // 양의 정수만 허용
    const allowedKeys = [8, 9, 13, 27, 37, 39]
    const key = e.keyCode

    if (allowedKeys.indexOf(key) !== -1 ||
            (key >= 48 && key <= 57) || // 0-9
            (key >= 96 && key <= 105) || // numpad 0-9
            (e.ctrlKey || e.metaKey || e.altKey)) {
      return
    }
    e.preventDefault()
  })

  $(document).on('keydown', 'input.int', function(e) {
    // 정수 허용 (음수 포함)
    const allowedKeys = [8, 9, 13, 27, 37, 39, 189, 109] // 189=-, 109=numpad -
    const key = e.keyCode

    if (allowedKeys.indexOf(key) !== -1 ||
            (key >= 48 && key <= 57) || // 0-9
            (key >= 96 && key <= 105) || // numpad 0-9
            (e.ctrlKey || e.metaKey || e.altKey)) {
      return
    }
    e.preventDefault()
  })

  $(document).on('keydown', 'input.engnum', function(e) {
    // 영문, 숫자만 허용
    const allowedKeys = [8, 9, 13, 27, 37, 39]
    const key = e.keyCode

    if (allowedKeys.indexOf(key) !== -1 ||
            (key >= 48 && key <= 57) || // 0-9
            (key >= 65 && key <= 90) || // A-Z
            (key >= 96 && key <= 105) || // numpad 0-9
            (e.ctrlKey || e.metaKey || e.altKey)) {
      return
    }
    e.preventDefault()
  })
}

// ============================================
// 26. 향상된 데이터 바인딩 함수들
// ============================================

/**
 * 향상된 bindObjectData - HTML5 data-attributes 지원
 */
common.bindObjectDataEnhanced = function(selector, data, option = {}) {
  const $obj = $(selector)
  if ($obj.length === 0) return

  for (const key in data) {
    if (!Object.prototype.hasOwnProperty.call(data, key)) continue

    const value = data[key]
    const $element = $obj.find('[name="' + key + '"]')

    if ($element.length === 0) continue

    // data-unitcode 속성 확인
    const unitCode = $element.data('unitcode')
    const powNum = $element.data('pownum')
    const round = $element.data('round')
    const dateFormat = $element.data('dateformat')
    const rtCode = $element.data('rtcode')

    let displayValue = value

    if (unitCode) {
      switch (unitCode.toLowerCase()) {
        case 'amt': // 금액 포맷
          if (value !== null && value !== '') {
            let numValue = parseFloat(value)
            if (powNum) {
              numValue = numValue / Math.pow(10, powNum)
            }
            if (round !== undefined) {
              numValue = numValue.toFixed(round)
            }
            displayValue = common.numberWithComma(numValue)
          }
          break

        case 'date': // 날짜 포맷
          if (value !== null && value !== '') {
            displayValue = common.formatDate(value, dateFormat || 'yyyy-MM-dd')
          }
          break

        case '%': // 퍼센트
          if (value !== null && value !== '') {
            displayValue = parseFloat(value) + '%'
          }
          break
      }
    }

    // rtCode 조건부 포맷
    if (rtCode) {
      const rtValue = $obj.find('[name="' + rtCode + '"]').val() || ''
      displayValue = value + (rtValue ? ' ' + rtValue : '')
    }

    const tagName = $element.prop('tagName').toLowerCase()

    if (tagName === 'input' || tagName === 'textarea') {
      $element.val(displayValue)
    } else if (tagName === 'select') {
      $element.val(displayValue)
    } else {
      $element.text(displayValue)
    }
  }
}

/**
 * 데이터 바인딩 추가 - Select2 지원
 */
common.bindSelectWithSelect2 = function($selector, items, valueField, textField, selectedValue) {
  const $select = $($selector)

  if ($select.length === 0) return

  $select.empty()

  if (!Array.isArray(items)) {
    items = []
  }

  items.forEach(function(item) {
    const value = item[valueField] || ''
    const text = item[textField] || ''
    const $option = $('<option></option>').val(value).text(text)

    if (selectedValue && value === selectedValue) {
      $option.prop('selected', true)
    }

    $select.append($option)
  })

  // Select2 초기화 (if available)
  if ($select.hasClass('select2') && typeof $().select2 !== 'undefined') {
    $select.select2()
  }
}

/**
 * 데이터 언바인딩 - 바인딩된 데이터 추출
 */
common.unbindObjectData = function(selector, option = {}) {
  const $obj = $(selector)
  const data = {}

  $obj.find('input[name]:not(:disabled)').each(function() {
    const $this = $(this)
    const name = $this.attr('name')

    if (name && name !== '') {
      const type = $this.attr('type')

      if (type === 'checkbox') {
        if ($this.is(':checked')) {
          if (data[name]) {
            if (!Array.isArray(data[name])) {
              data[name] = [data[name]]
            }
            data[name].push($this.val())
          } else {
            data[name] = $this.val()
          }
        }
      } else if (type === 'radio') {
        if ($this.is(':checked')) {
          data[name] = $this.val()
        }
      } else {
        data[name] = $this.val()
      }
    }
  })

  $obj.find('select[name]:not(:disabled)').each(function() {
    const name = $(this).attr('name')
    if (name && name !== '') {
      data[name] = $(this).val()
    }
  })

  $obj.find('textarea[name]:not(:disabled)').each(function() {
    const name = $(this).attr('name')
    if (name && name !== '') {
      data[name] = $(this).val()
    }
  })

  return data
}

/**
 * 유틸리티: isEmpty - 빈 값 검증
 */
if (!common.isEmpty) {
  common.isEmpty = function(value) {
    if (value === null || value === undefined) return true
    if (typeof value === 'string') return value.trim() === ''
    if (Array.isArray(value)) return value.length === 0
    if (typeof value === 'object') return Object.keys(value).length === 0
    return false
  }
}

/**
 * 유틸리티: isNotEmpty - 값이 있는지 검증
 */
if (!common.isNotEmpty) {
  common.isNotEmpty = function(value) {
    return !common.isEmpty(value)
  }
}

/**
 * 유틸리티: getDateDiff - 날짜 간격 계산
 */
if (!common.getDateDiff) {
  common.getDateDiff = function(d1, d2, type = 'day') {
    const date1 = new Date(d1)
    const date2 = new Date(d2)
    const msPerDay = 24 * 60 * 60 * 1000
    const diff = Math.abs(date2 - date1)

    switch (type) {
      case 'day':
        return Math.floor(diff / msPerDay)
      case 'hour':
        return Math.floor(diff / (60 * 60 * 1000))
      case 'minute':
        return Math.floor(diff / (60 * 1000))
      case 'second':
        return Math.floor(diff / 1000)
      default:
        return Math.floor(diff / msPerDay)
    }
  }
}

/**
 * 유틸리티: getSeasonFromMonth - 월에서 계절 가져오기
 */
if (!common.getSeasonFromMonth) {
  common.getSeasonFromMonth = function(month) {
    const m = parseInt(month)
    if (m >= 3 && m <= 5) return '봄'
    if (m >= 6 && m <= 8) return '여름'
    if (m >= 9 && m <= 11) return '가을'
    return '겨울'
  }
}

/**
 * 유틸리티: formatPhoneNumber - 전화번호 포맷
 */
if (!common.formatPhoneNumber) {
  common.formatPhoneNumber = function(phone, separator = '-') {
    if (!phone) return ''
    const digits = phone.replace(/[^0-9]/g, '')

    if (digits.length === 11) {
      return digits.substring(0, 3) + separator + digits.substring(3, 7) + separator + digits.substring(7)
    } else if (digits.length === 10) {
      return digits.substring(0, 3) + separator + digits.substring(3, 6) + separator + digits.substring(6)
    }
    return digits
  }
}

/**
 * 유틸리티: formatBusinessNumber - 사업자등록번호 포맷
 */
if (!common.formatBusinessNumber) {
  common.formatBusinessNumber = function(bizNo, separator = '-') {
    if (!bizNo) return ''
    const digits = bizNo.replace(/[^0-9]/g, '')

    if (digits.length === 10) {
      return digits.substring(0, 3) + separator + digits.substring(3, 5) + separator + digits.substring(5)
    }
    return digits
  }
}

/**
 * 유틸리티: formatJuminNumber - 주민등록번호 포맷
 */
if (!common.formatJuminNumber) {
  common.formatJuminNumber = function(jumin, separator = '-') {
    if (!jumin) return ''
    const digits = jumin.replace(/[^0-9]/g, '')

    if (digits.length === 13) {
      return digits.substring(0, 6) + separator + digits.substring(6)
    }
    return digits
  }
}

/**
 * 유틸리티: maskPhoneNumber - 전화번호 마스킹
 */
if (!common.maskPhoneNumber) {
  common.maskPhoneNumber = function(phone) {
    if (!phone) return ''
    const digits = phone.replace(/[^0-9]/g, '')

    if (digits.length === 11) {
      return digits.substring(0, 3) + '-****-' + digits.substring(7)
    } else if (digits.length === 10) {
      return digits.substring(0, 3) + '-****-' + digits.substring(6)
    }
    return digits
  }
}

/**
 * 유틸리티: maskJuminNumber - 주민등록번호 마스킹
 */
if (!common.maskJuminNumber) {
  common.maskJuminNumber = function(jumin) {
    if (!jumin) return ''
    const digits = jumin.replace(/[^0-9]/g, '')

    if (digits.length === 13) {
      return digits.substring(0, 6) + '-****-' + digits.substring(10, 13)
    }
    return digits
  }
}

// ============================================
// Export
// ============================================

export default common
