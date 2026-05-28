/**
 * RSMSCommonVue.js
 * Vue에서 사용할 수 있도록 변환된 RSMSCommon.js
 * 모든 함수를 export하여 Vue 컴포넌트에서 import하여 사용 가능
 */

// 전역 변수들
let documentFileListTarget

/**
 * 날짜 선택기에 이전/다음 연도 버튼 표시
 */
export function showPrevNextYearButton($input) {
  setTimeout(function () {
    if (typeof $ === 'undefined' || typeof $.datepicker === 'undefined') return

    var header = $input.datepicker('widget').find('.ui-datepicker-header')
    var $prevMonth = header.find('a.ui-datepicker-prev')
    if (header.find('a.ui-datepicker-prevYear.ui-corner-all').length == 0) {
      var $prevYearButton = $('<a title="' + (window.KKPC?.messages?.datepicker_prev_year || '이전 연도') + '" class="ui-datepicker-prevYear ui-corner-all" ><span>' + (window.KKPC?.messages?.datepicker_prev_year || '이전 연도') + '</span></a>')
      $prevMonth.before($prevYearButton)
      $prevYearButton.unbind('click').bind('click', function () {
        $.datepicker._adjustDate($input, -1, 'Y')
      })
    }
    var $nextMonth = header.find('a.ui-datepicker-next')
    if (header.find('a.ui-datepicker-nextYear.ui-corner-all').length == 0) {
      var $nextYearButton = $('<a title="' + (window.KKPC?.messages?.datepicker_next_year || '다음 연도') + '" class="ui-datepicker-nextYear ui-corner-all" ><span>' + (window.KKPC?.messages?.datepicker_next_year || '다음 연도') + '</span></a>')
      $nextMonth.after($nextYearButton)
      $nextYearButton.unbind('click').bind('click', function () {
        $.datepicker._adjustDate($input, +1, 'Y')
      })
    }
  }, 1)
}

/**
 * 로딩 표시
 */
export function showLoading() {
  if (typeof $ === 'undefined') return
  if (!$('#divLoading').is(':visible')) {
    $('#divLoading').show()
    if ($('.content').height() > $('.load-box').height()) {
      $('.load-box').css('height', $('.content').height() + 'px')
    }
  }
}

/**
 * 로딩 숨김
 */
export function hideLoading() {
  if (typeof $ === 'undefined') return
  if ($('#divLoading').is(':visible')) {
    $('#divLoading').hide()
  }
}

/**
 * 로딩 메시지 변경
 */
export function changeLoadingMsg(mainMsg, subMsg) {
  if (typeof $ === 'undefined') return
  if (typeof mainMsg !== 'undefined') {
    $('#divLoading').find('[name=mainMsg]').text(mainMsg)
  }
  if (typeof subMsg !== 'undefined') {
    $('#divLoading').find('[name=subMsg]').text(subMsg)
  }
}

/**
 * 필수입력값 체크
 */
export function validateRequiredCheck($container, elements) {
  if (typeof $ === 'undefined') return true

  var isValid = true
  var focusIndex = -1
  var $focusElement

  for (var k = 0; k < elements.length; k++) {
    if (typeof elements[k] === 'string' || typeof elements[k] === 'number' || typeof elements[k] === 'boolean') {
      var targetValue = ''
      if ($container.find('[name=' + elements[k] + ']').prop('nodeName') == 'SPAN') {
        targetValue = $container.find('[name=' + elements[k] + ']').text()
      } else {
        targetValue = $container.find('[name=' + elements[k] + ']').val()
      }
      if (targetValue == '' || targetValue == null) {
        if ($container.find('[name=' + elements[k] + ']') != 'undefined') {
          if (window.KKPC && window.KKPC.showTooltip) {
            window.KKPC.showTooltip($container.find('[name=' + elements[k] + ']'), '필수 입력값입니다.', 'bottom')
          }
          if (focusIndex <= 0) {
            focusIndex = k
          }
        }
        isValid = false
      }
    } else if (typeof elements[k] === 'object') {
      if ($container.find('input[name=' + elements[k].key + ']').val() == '' && $container.find('input[name=' + elements[k].key + ']').text() == '') {
        if ($container.find('[name=' + elements[k].display + ']') != 'undefined') {
          if (window.KKPC && window.KKPC.showTooltip) {
            window.KKPC.showTooltip($container.find('[name=' + elements[k].display + ']'), '필수 입력값입니다.', 'bottom')
          }
          if (focusIndex <= 0) {
            focusIndex = k
          }
        }
        isValid = false
      }
    }
  }
  if (!isValid) {
    if (typeof elements[focusIndex] === 'string' || typeof elements[focusIndex] === 'number' || typeof elements[focusIndex] === 'boolean') {
      $focusElement = $container.find('[name=' + elements[focusIndex] + ']')
    } else if (typeof elements[focusIndex] === 'object') {
      $focusElement = $container.find('[name=' + elements[focusIndex].display + ']')
    }
    if ($focusElement != 'undefined') {
      $focusElement.focus()
    }
  }
  return isValid
}

/**
 * 날짜 비교 검증
 */
export function validateDateCompare($container, param) {
  if (typeof $ === 'undefined') return true

  var isValid = true
  var $focusElement
  var message = ''

  for (var k = 0; k < param.startDate.length; k++) {
    var $startDate = $container.find('[name=' + param.startDate[k].key + ']')
    var $endDate = $container.find('[name=' + param.endDate[k].key + ']')

    if ($.trim($startDate.val()) == '' || $.trim($endDate.val()) == '') {
      return true
    }
    if (param.isAllowedEqual) {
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
    if (typeof param.message !== 'undefined') {
      if (param.message != '') {
        message = param.message
      } else {
        if (window.KKPC && window.KKPC.getMessage) {
          message = window.KKPC.getMessage('{1}을 {0} 이후로 지정하세요.', [param.startDate[k].display, param.endDate[k].display])
        } else {
          message = param.endDate[k].display + '을 ' + param.startDate[k].display + ' 이후로 지정하세요.'
        }
      }
    } else {
      if (window.KKPC && window.KKPC.getMessage) {
        message = window.KKPC.getMessage('{1}을 {0} 이후로 지정하세요.', [param.startDate[k].display, param.endDate[k].display])
      } else {
        message = param.endDate[k].display + '을 ' + param.startDate[k].display + ' 이후로 지정하세요.'
      }
    }
    if (param.isAllowedEqual != null && param.isAllowedEqual != '') {
      param.isAllowedEqual = false
    }

    if ($.trim($startDate.val()) == '' || $.trim($endDate.val()) == '') {
      isValid = false
      if (window.KKPC && window.KKPC.showTooltip) {
        window.KKPC.showTooltip($endDate, message, 'bottom')
      }
      break
    }

    if (!isValid) {
      $focusElement = $container.find('[name=' + param.endDate[k].key + ']')
      if ($focusElement != 'undefined') {
        $focusElement.focus()
        if (window.KKPC && window.KKPC.showTooltip) {
          window.KKPC.showTooltip($focusElement, message, 'bottom')
        }
      }
      break
    }
  }
  return isValid
}

/**
 * 통합 검증 체크
 */
export function validateCheck($container, checkObj) {
  if (typeof $ === 'undefined') return true

  var isValid = true
  var focusIndex = -1
  var $focusElement
  var message = '필수 입력값입니다.'

  var elements = checkObj.elements

  if (checkObj.message != '') {
    message = checkObj.message
  }
  for (var k = 0; k < elements.length; k++) {
    if (typeof elements[k] === 'string' || typeof elements[k] === 'number' || typeof elements[k] === 'boolean') {
      var targetValue = ''
      if ($container.find('[name=' + elements[k] + ']').prop('nodeName') == 'SPAN') {
        targetValue = $container.find('[name=' + elements[k] + ']').text()
      } else {
        targetValue = $container.find('[name=' + elements[k] + ']').val()
      }
      if (targetValue == '' || targetValue == null) {
        if ($container.find('[name=' + elements[k] + ']') != 'undefined') {
          if (window.KKPC && window.KKPC.showTooltip) {
            window.KKPC.showTooltip($container.find('[name=' + elements[k] + ']'), '필수 입력값입니다.', 'bottom')
          }
          if (focusIndex <= 0) {
            focusIndex = k
          }
        }
        isValid = false
      }
    } else if (typeof elements[k] === 'object') {
      if ($container.find('input[name=' + elements[k].key + ']').val() == '' && $container.find('input[name=' + elements[k].key + ']').text() == '') {
        if ($container.find('[name=' + elements[k].display + ']') != 'undefined') {
          if (window.KKPC && window.KKPC.showTooltip) {
            window.KKPC.showTooltip($container.find('[name=' + elements[k].display + ']'), message, 'bottom')
          }
          if (focusIndex <= 0) {
            focusIndex = k
          }
        }
        isValid = false
      }
    }
  }
  // 필수입력체크 통과후 dateCompare체크
  if (isValid) {
    // dateCompare 체크
    if (checkObj.dateCompare) {
      for (var m = 0; m < checkObj.dateCompareOption.startDate.length; m++) {
        if (!validateDateCompare($container, checkObj.dateCompareOption)) {
          isValid = false
          break
        }
      }
    }
  }

  if (!isValid) {
    if (typeof checkObj.elements[focusIndex] === 'string' || typeof checkObj.elements[focusIndex] === 'number' || typeof checkObj.elements[focusIndex] === 'boolean') {
      $focusElement = $container.find('[name=' + checkObj.elements[focusIndex] + ']')
    } else if (typeof checkObj.elements[focusIndex] === 'object') {
      $focusElement = $container.find('[name=' + checkObj.elements[focusIndex].display + ']')
    }
    if (typeof $focusElement !== 'undefined') {
      $focusElement.focus()
      $focusElement[0].scrollIntoView(true)
    }
  }
  return isValid
}

/**
 * 배열 통합 검증 체크
 */
export function validateCheckArray(checkArray) {
  if (typeof $ === 'undefined') return true

  var isValid = true
  var focusIndex = -1
  var $focusElement
  var message = '필수 입력값입니다.'

  for (var i = 0; i < checkArray.length; i++) {
    var $tr = checkArray[i].container
    var elements = checkArray[i].elements

    if (checkArray[i].message != null) {
      message = checkArray[i].message
    }
    for (var k = 0; k < elements.length; k++) {
      if (typeof elements[k] === 'string' || typeof elements[k] === 'number' || typeof elements[k] === 'boolean') {
        if ($tr.find('[name=' + elements[k] + ']').val() == '') {
          if ($tr.find('[name=' + elements[k] + ']') != 'undefined') {
            if (window.KKPC && window.KKPC.showTooltip) {
              window.KKPC.showTooltip($tr.find('[name=' + elements[k] + ']'), message, 'bottom')
            }
            if (focusIndex <= 0) {
              focusIndex = k
            }
          }
          isValid = false
        }
      } else if (typeof elements[k] === 'object') {
        if ($tr.find('input[name=' + elements[k].key + ']').val() == '' && $tr.find('input[name=' + elements[k].key + ']').text() == '') {
          if ($tr.find('[name=' + elements[k].display + ']') != 'undefined') {
            if (window.KKPC && window.KKPC.showTooltip) {
              window.KKPC.showTooltip($tr.find('[name=' + elements[k].display + ']'), message, 'bottom')
            }
            if (focusIndex <= 0) {
              focusIndex = k
            }
          }
          isValid = false
        }
      }
    }
    // 필수입력체크 통과후 dateCompare체크
    if (isValid) {
      // dateCompare 체크
      if (checkArray[i].dateCompare) {
        for (var m = 0; m < checkArray[i].dateCompareOption.startDate.length; m++) {
          if (!validateDateCompare($tr, checkArray[i].dateCompareOption)) {
            isValid = false
            break
          }
        }
      }
    }
  }

  if (!isValid) {
    if (typeof checkArray[0].elements[focusIndex] === 'string' || typeof checkArray[0].elements[focusIndex] === 'number' || typeof checkArray[0].elements[focusIndex] === 'boolean') {
      $focusElement = $(checkArray[0].container).find('[name=' + checkArray[0].elements[focusIndex] + ']')
    } else if (typeof checkArray[0].elements[focusIndex] === 'object') {
      $focusElement = $(checkArray[0].container).find('[name=' + checkArray[0].elements[focusIndex].display + ']')
    }
    if (typeof $focusElement !== 'undefined') {
      $focusElement.focus()
      $focusElement[0].scrollIntoView(true)
    }
  }
  return isValid
}

/**
 * 중복 배열 검증
 */
export function duplicateArray(checkArray) {
  if (typeof $ === 'undefined') return []

  var focusIndex = -1
  var $focusElement
  var message = '필수 입력값입니다.'
  var returnArray = []

  for (var i = 0; i < checkArray.length; i++) {
    var returnList = []
    var duplicateList = []
    for (var j = 0; j < checkArray[i].container.find('tr').length; j++) {
      var $tr = checkArray[i].container.find('tr').eq(j)
      var elements = checkArray[i].elements
      var addElements = checkArray[i].addElements
      var isKeyEmpty = false
      var keyValue = ''
      var listObj = {}
      var returnObj = {
        'isValid': true
      }

      if (checkArray[i].message != null) {
        message = checkArray[i].message
      }
      // array가 필수입력이 아니기 때문에 key가 되는 값의 빈값 체크
      for (var k = 0; k < elements.length; k++) {
        if ($tr.find('[name=' + elements[k] + ']').val() != '') {
          isKeyEmpty = true
          break
        }
      }
      if (isKeyEmpty) {
        for (var k = 0; k < elements.length; k++) {
          if (typeof elements[k] === 'string' || typeof elements[k] === 'number' || typeof elements[k] === 'boolean') {
            if ($tr.find('[name=' + elements[k] + ']').val() == '') {
              if ($tr.find('[name=' + elements[k] + ']') != 'undefined') {
                if (window.KKPC && window.KKPC.showTooltip) {
                  window.KKPC.showTooltip($tr.find('[name=' + elements[k] + ']'), message, 'bottom')
                }
                if (focusIndex <= 0) {
                  focusIndex = k
                }
              }
              returnObj.isValid = false
            } else {
              keyValue += $tr.find('[name=' + elements[k] + ']').val() + '_'
              listObj[elements[k]] = $tr.find('[name=' + elements[k] + ']').val()
              if (k == elements.length - 1) {
                keyValue = keyValue.substring(0, keyValue.length - 1)
                duplicateList.push(keyValue)
              }
            }
          } else if (typeof elements[k] === 'object') {
            if ($tr.find('input[name=' + elements[k].key + ']').val() == '' && $tr.find('input[name=' + elements[k].key + ']').text() == '') {
              if ($tr.find('[name=' + elements[k].display + ']') != 'undefined') {
                if (window.KKPC && window.KKPC.showTooltip) {
                  window.KKPC.showTooltip($tr.find('[name=' + elements[k].display + ']'), message, 'bottom')
                }
                if (focusIndex <= 0) {
                  focusIndex = k
                }
              }
              returnObj.isValid = false
            }
          }
        }
        // key 값이 아닌 다른 element value returnList에 담기.
        for (var k = 0; k < addElements.length; k++) {
          listObj[addElements[k]] = $tr.find('[name=' + addElements[k] + ']').val()
          if (k == addElements.length - 1) {
            returnList.push(listObj)
          }
        }
        if (addElements.length == 0) {
          returnList.push(listObj)
        }
      }
    }

    // 필수입력체크 통과후 중복체크 ( duplicateList 비교 )
    if (returnObj?.isValid) {
      // 중복 체크
      for (var m = 1; m < duplicateList.length; m++) {
        for (var n = 0; n < m; n++) {
          var tmpA = duplicateList[m]
          var tmpB = duplicateList[n]

          if (tmpA == tmpB) {
            if (window.KKPC && window.KKPC.modal) {
              window.KKPC.modal(checkArray[i].duplicationMessage, '오류')
            }
            returnObj.isValid = false
            break
          }
        }
        if (!returnObj.isValid) {
          break
        }
      }
      returnObj.returnList = returnList
    }
    returnArray.push(returnObj)
  }
  return returnArray
}

/**
 * Object 비교 (1:1)
 */
export function isEquivalent(categoryData, DefaultObj, CheckObj) {
  for (var i = 0; i < categoryData.length; i++) {
    var propName = categoryData[i]
    if (DefaultObj[propName] !== CheckObj[propName]) {
      if ((DefaultObj[propName] == null ? '' : DefaultObj[propName]) !== CheckObj[propName]) {
        return false
      }
    }
  }
  return true
}

/**
 * Array Object 비교 (N:N)
 */
export function isArrayObjEquivalent(categoryData, DefaultObj, CheckObj) {
  // check할 객체의 갯수가 클 경우(새롭게 입력) false 반환
  if (DefaultObj.length < CheckObj.length) {
    return false
  }
  for (var i = 0; i < categoryData.length; i++) {
    var propName = categoryData[i]
    for (var j = 0; j < DefaultObj.length; j++) {
      if (DefaultObj[j][propName] !== CheckObj[j][propName]) {
        if (((DefaultObj[j][propName] == null ? '' : DefaultObj[j][propName]) !== CheckObj[j][propName])) {
          return false
        }
      }
    }
  }
  return true
}

/**
 * 페이징 처리
 */
export function pager($target, records, options) {
  if (typeof $ === 'undefined' || !$.fn.paging) return

  var defaults = {
    format: '[< nncnnnnnnn >]',
    perpage: 10,
    lapping: 0,
    pagerAutoHide: false,
    page: 1,
    onSelect: function (page) {},
    onFormat: function (type) {
      switch (type) {
        case 'block':
          if (this.value !== this.page) {
            return '<li id="page-nav-li"><a id="page-nav-a" title="" href="javascript:;">' + this.value + '</a></li>'
          } else {
            return '<li id="page-nav-li" class="page-now"><a id="page-nav-a" title="" href="javascript:;">' + this.value + '</a></li>'
          }
        case 'next':
          return '<li id="page-nav-li"><a id="page-nav-a" class="btn-paging-next" href="javascript:;">&gt;</a></li>'
        case 'prev':
          return '<li id="page-nav-li"><a id="page-nav-a" class="btn-paging-prev" href="javascript:;">&lt;</a></li>'
        case 'first':
          return ''
        case 'last':
          return ''
      }
    }
  }

  var opts = $.extend({}, defaults, options)
  $target.paging(records, opts)

  // pager Hide option
  if (options.pagerAutoHide == true) {
    if (options.perpage < records) {
      $target.parent().show()
      $target.show()
    } else {
      $target.parent().hide()
      $target.hide()
    }
  }
  // pager div hide option
  if (records > options.perpage) {
    $target.parent().show()
    $target.parent().prev().removeClass('mgb20')
    $target.parent().prev().addClass('mgb10')
  } else {
    $target.parent().hide()
    $target.parent().prev().removeClass('mgb10')
    $target.parent().prev().addClass('mgb20')
  }

  $target.find('li').on('click', function(e) {
    $(this).find('a').trigger('click')
  })
}

/**
 * 페이징 영역 빈 데이터 처리
 */
export function pagerEmptyData($tbody, $pager) {
  if (typeof $ === 'undefined') return

  var $emptyTr = $('<tr>')
  var $emptyTd = $('<td>', { 'colspan': $tbody.parent('table').find('col').length, 'style': 'text-align: center; background-color:#fff;' })

  $emptyTr.append($emptyTd.append('데이터가 존재하지 않습니다.'))

  $tbody.append($emptyTr)
  $pager.parent().hide()
  $pager.parent().prev().addClass('mgb20')
}

/**
 * 코드 필터 콤보박스
 */
export function codeFilterCombobox($target, clmnNm, selectedValue, visabledAll, allMessage, classString, style, hgrkComCd) {
  if (typeof $ === 'undefined' || !window.KKPC) return Promise.resolve()

  $target.empty()
  var obj = {
    'class': classString != '' ? classString : '',
    'style': style != '' ? style : ''
  }
  $target.attr(obj)

  if (clmnNm != null) {
    return window.KKPC.callAjax('/combo/selectComboBoxAjax.do', 'post', { 'clmnNm': clmnNm, 'hgrkComCd': hgrkComCd }, true, function (response) {
      if (response.IsSucceed) {
        if (visabledAll) {
          $target.append('<option value="">' + allMessage + '</option>')
        }
        for (var i = 0; i < response.Data.length; i++) {
          if (clmnNm == 'CUST_STAT_CD' || clmnNm == 'PRJT_STAT_CD' || clmnNm == 'ISSUE_DLNG_STAT_CD') {
            if (response.Data[i].comCd == 'D' || response.Data[i].comCd == 'N' || response.Data[i].comCd == 'F') {
              continue
            }
          }

          if (response.Data[i].comCdCharVal == 'I/F') {
            continue
          } else {
            $target.append('<option value="' + response.Data[i].comCd + '">' + response.Data[i].comCdNm + '</option>')
          }
        }
        if (selectedValue != null) {
          $target.val(selectedValue)
        }
      }
    })
  } else {
    if (visabledAll) {
      $target.append('<option value="">' + allMessage + '</option>')
    }
    return Promise.resolve()
  }
}

/**
 * 코드 콤보박스
 */
export function codeCombobox($target, clmnNm, selectedValue, visabledAll, allMessage, classString, style, hgrkComCd, useYN) {
  if (typeof $ === 'undefined' || !window.KKPC) return Promise.resolve()

  $target.empty()
  var obj = {
    'class': classString != '' ? classString : '',
    'style': style != '' ? style : ''
  }

  $target.attr(obj)

  var param = { 'clmnNm': clmnNm, 'hgrkComCd': hgrkComCd }

  if (clmnNm != null) {
    if (typeof useYN !== 'undefined' && useYN == 'N') {
      param.useYN = 'N'
    }
    return window.KKPC.callAjax('/combo/selectComboBoxAjax.do', 'post', param, true, function (response) {
      if (response.IsSucceed) {
        if (visabledAll) {
          $target.append('<option value="">' + allMessage + '</option>')
        }
        for (var i = 0; i < response.Data.length; i++) {
          $target.append('<option value="' + response.Data[i].comCd + '">' + response.Data[i].comCdNm + '</option>')
        }
        if (selectedValue != null) {
          $target.val(selectedValue)
        }
      }
    })
  } else {
    if (visabledAll) {
      $target.append('<option value="">' + allMessage + '</option>')
    }
    return Promise.resolve()
  }
}

/**
 * 부서 콤보박스
 */
export function deptCombobox($target, styleOption, dataOption) {
  if (typeof $ === 'undefined' || !window.KKPC) return Promise.resolve()

  var uri
  if (typeof dataOption.critYear === 'undefined') {
    dataOption.critYear = new Date().getFullYear()
  }
  // authorityCheck 값에 따라 모든부서 or 권한별 부서 조회
  if (dataOption.authorityCheck) {
    uri = '/cmn/selectAuthDeptListAjax.do'
  } else {
    uri = '/cmn/selectAllDeptListAjax.do'
  }

  return window.KKPC.callAjax(uri, 'post', dataOption, true, function(response) {
    if (response.IsSucceed) {
      $target.empty()
      var obj = {
        'class': styleOption.classString != '' ? styleOption.classString : '',
        'style': styleOption.style != '' ? styleOption.style : ''
      }
      $target.attr(obj)
      if (response.Data.length > 0) {
        if (styleOption.visabledAll) {
          if (styleOption.allMessage.indexOf('-') > -1) {
            styleOption.allMessage = styleOption.allMessage.replace(/-/g, '')
          }
          $target.append('<option value="" class="txt-deep-blue" >' + styleOption.allMessage + '</option>')
          $target.addClass('txt-deep-blue')
        }
        for (var i = 0; i < response.Data.length; i++) {
          if (response.Data[i].depthLevel > 1) {
            if (response.Data[i].depthLevel == 2) {
              var lvl = ''
            } else if (response.Data[i].depthLevel == 3) {
              var lvl = '&nbsp&nbsp&nbsp&nbsp'
            } else if (response.Data[i].depthLevel == 4) {
              var lvl = '&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp'
            }
            response.Data[i].deptNm = lvl + 'ㄴ' + response.Data[i].deptNm
            $target.append('<option style="color:black" value="' + response.Data[i].deptId + '">' + response.Data[i].deptNm + '</option>')
          } else {
            $target.append('<option style="color:black" value="' + response.Data[i].deptId + '">' + response.Data[i].deptNm + '</option>')
          }
        }
        if (styleOption.selectedValue == '' || styleOption.selectedValue == null) {
          $target.val($target.find('option:eq(0)').val())
        } else {
          if ($target.find('[value="' + styleOption.selectedValue + '"]').length == 0) {
            $target.val($target.find('option:eq(0)').val())
          } else {
            $target.val(styleOption.selectedValue)
            $target.removeClass('txt-deep-blue')
            $target.css('color', 'black')
          }
        }
      } else {
        if (styleOption.allMessage.indexOf('-') > -1) {
          styleOption.allMessage = styleOption.allMessage.replace(/-/g, '')
        }
        $target.append('<option value="" class="txt-deep-blue" >' + styleOption.allMessage + '</option>')
        $target.addClass('txt-deep-blue')
      }
    }
  })
}

/**
 * 사업분류코드 콤보박스
 */
export function bsnsClsfCdCombobox($target, params, $options) {
  if (typeof $ === 'undefined' || !window.KKPC) return Promise.resolve()

  $target.empty()
  var obj = {
    'class': '',
    'style': ''
  }
  $options = $.extend({}, obj, $options)
  $target.attr('class', $options['class'])
  $target.attr('style', $options['style'])

  if (typeof params !== 'object') {
    params = {}
  }

  return window.KKPC.callAjax('/brsl/selectBsnsClsfCdListByCritYearAjax.do', 'post', params, true, function (response) {
    if (response.IsSucceed) {
      if (typeof $options.allMessage === 'string' && typeof $options.allMessage !== 'undefined' && $options.allMessage != '') {
        if ($options.allMessage.indexOf('-') > -1) {
          $options.allMessage = $options.allMessage.replace(/-/g, '')
        }
        $target.append('<option value="" class="txt-deep-blue" >' + $options.allMessage + '</option>')
        $target.addClass('txt-deep-blue')
      }
      for (var i = 0; i < response.Data.length; i++) {
        $target.append('<option  style="color:black" value="' + response.Data[i].bsnsClsfCd + '">' + response.Data[i].bsnsClsfNm + '</option>')
      }
      if ($options.selectedValue != null) {
        $target.val($options.selectedValue)
        $target.removeClass('txt-deep-blue')
        $target.css('color', 'black')
      }
    }
  })
}

/**
 * 제품군 콤보박스
 */
export function productCombobox($target, classString, style, selectedValue, visabledAll, allMessage) {
  if (typeof $ === 'undefined' || !window.KKPC) return Promise.resolve()

  return window.KKPC.callAjax('/product/selectGoodsClassListAjax.do', 'post', {}, true, function(response) {
    if (response.IsSucceed) {
      $target.empty()
      var obj = {
        'class': classString != '' ? classString : '',
        'style': style != '' ? style : ''
      }
      $target.attr(obj)

      if (response.Data.length > 0) {
        if (visabledAll) {
          if (allMessage.indexOf('-') > -1) {
            allMessage = allMessage.replace(/-/g, '')
          }
          $target.append('<option value="" class="txt-deep-blue" >' + allMessage + '</option>')
          $target.addClass('txt-deep-blue')
        }
        for (var i = 0; i < response.Data.length; i++) {
          $target.append('<option  style="color:black" value="' + response.Data[i].gdclsId + '">' + response.Data[i].gdclsNm + '</option>')
        }

        if (selectedValue != null) {
          $target.val(selectedValue)
          $target.removeClass('txt-deep-blue')
          $target.css('color', 'black')
        }
      }
    }
  })
}

/**
 * 제품 콤보박스
 */
export function goodsCombobox($target, godsClsfCd, classString, style, selectedValue, visabledAll, allMessage) {
  if (typeof $ === 'undefined' || !window.KKPC) return Promise.resolve()

  return window.KKPC.callAjax('/product/selectGoodsListAjax.do', 'post', { 'godsClsfCd': godsClsfCd }, true, function(response) {
    if (response.IsSucceed) {
      $target.empty()
      var obj = {
        'class': classString != '' ? classString : '',
        'style': style != '' ? style : ''
      }
      $target.attr(obj)

      if (visabledAll) {
        if (allMessage.indexOf('-') > -1) {
          allMessage = allMessage.replace(/-/g, '')
        }
        $target.append('<option value="" class="txt-deep-blue" >' + allMessage + '</option>')
        $target.addClass('txt-deep-blue')
      }
      if (response.Data.length > 0) {
        for (var i = 0; i < response.Data.length; i++) {
          if (response.Data[i].dateYn == 'N') {
            $target.append('<option style="color:black" value="' + response.Data[i].godsId + '" style="background: #eee;">' + response.Data[i].gdclsNm + ' - ' + response.Data[i].godsNm + ' (X)' + '</option>')
          } else {
            $target.append('<option style="color:black" value="' + response.Data[i].godsId + '">' + response.Data[i].gdclsNm + ' - ' + response.Data[i].godsNm + '</option>')
          }
        }

        if (selectedValue != null) {
          $target.val(selectedValue)
          $target.removeClass('txt-deep-blue')
          $target.css('color', 'black')
        }
      }
    }
  })
}

/**
 * 표준원가 콤보박스
 */
export function costAmtCombobox($target, putTimeUnitCd, svcUpcCritCd, classString, style, selectedValue, visabledAll, allMessage) {
  if (typeof $ === 'undefined' || !window.KKPC) return Promise.resolve()

  return window.KKPC.callAjax('/product/selectStdServiceCostByServiceOptionAjax.do', 'post', { 'putTimeUnitCd': putTimeUnitCd, 'svcUpcCritCd': svcUpcCritCd }, true, function(response) {
    if (response.IsSucceed) {
      $target.empty()
      var obj = {
        'class': classString != '' ? classString : '',
        'style': style != '' ? style : ''
      }
      $target.attr(obj)

      if (visabledAll) {
        if (allMessage.indexOf('-') > -1) {
          allMessage = allMessage.replace(/-/g, '')
        }
        $target.append('<option class="txt-deep-blue" value="' + allMessage.replace(/,/g, '') + '" data-unitcode="amt">' + allMessage + '</option>')
        $target.addClass('txt-deep-blue')
      }
      if (response.Data.length > 0) {
        for (var i = 0; i < response.Data.length; i++) {
          if (allMessage.replace(/,/g, '') != response.Data[i].varCostAmt) {
            $target.append('<option style="color:black" value="' + response.Data[i].varCostAmt + '" data-unitcode="amt">' + numberWithComma(response.Data[i].varCostAmt) + '</option>')
          }
        }

        if (selectedValue != null) {
          $target.val(selectedValue)
          $target.removeClass('txt-deep-blue')
          $target.css('color', 'black')
        }
      }
    }
  })
}

/**
 * 기준연도 콤보박스
 */
export function critYearCombobox($target, manageTarget, classString, style, selectedValue, visabledAll, allMessage) {
  if (typeof $ === 'undefined' || !window.KKPC) return Promise.resolve()

  if (manageTarget != null) {
    return window.KKPC.callAjax('/businessTarget/selectBusinessTargetYearAjax.do', 'post', { 'manageTarget': manageTarget }, true, function(response) {
      if (response.IsSucceed) {
        $target.empty()
        var obj = {
          'class': classString != '' ? classString : '',
          'style': style != '' ? style : ''
        }
        $target.attr(obj)

        var arrYear = []
        arrYear.push(Number(response.Data.minYear))
        for (var i = 0; i < response.Data.maxYear - response.Data.minYear; i++) {
          arrYear.push(Number(response.Data.minYear) + i + 1)
        }
        if (arrYear.length > 0) {
          if (visabledAll) {
            if (allMessage.indexOf('-') > -1) {
              allMessage = allMessage.replace(/-/g, '')
            }
            $target.append('<option class="txt-deep-blue" value="' + allMessage.replace(/,/g, '') + '" data-unitcode="amt">' + allMessage + '</option>')
            $target.addClass('txt-deep-blue')
          }
          for (var i = 0; i < arrYear.length; i++) {
            $target.append('<option style="color:black" value="' + arrYear[i] + '">' + arrYear[i] + '</option>')
          }
          if (selectedValue != null) {
            $target.val(selectedValue)
            $target.removeClass('txt-deep-blue')
            $target.css('color', 'black')
          }
        }
      }
    })
  }
}

/**
 * 세션 정보 업데이트
 */
export function updateSession(myInterval) {
  if (typeof $ === 'undefined' || !window.KKPC) return Promise.resolve()

  return window.KKPC.callAjax('/account/updateSessionAjax.do', 'post', {}, true, function (response) {
    if (response.IsSucceed) {
    } else {
      if (myInterval) clearInterval(myInterval)
    }
  })
}

/**
 * 검색 조건 객체 생성
 */
export function getObjectForSearch($tgtContainer) {
  if (typeof $ === 'undefined') return {}

  var targetObj = {}
  if ($tgtContainer.getObject && typeof $tgtContainer.getObject === 'function') {
    targetObj = $tgtContainer.getObject()
  } else {
    // fallback for jQuery serialization
    $tgtContainer.find('[name]').each(function() {
      var name = $(this).attr('name')
      var value = $(this).val()
      if (name) targetObj[name] = value
    })
  }

  var currentPageName = window.location.pathname.substring(window.location.pathname.lastIndexOf('/'), window.location.pathname.length)
  var tempObj = {
    dispatchPageName: currentPageName
  }

  for (var i = 0; i < Object.keys(targetObj).length; i++) {
    if (Object.keys(targetObj)[i].indexOf('Id') > -1) {
      var prefix = Object.keys(targetObj)[i].substring(0, Object.keys(targetObj)[i].indexOf('Id'))
      var suffix = 'Id'
      var searchId = prefix + 'Search' + suffix
      tempObj[searchId] = targetObj[Object.keys(targetObj)[i]]
    }
  }

  return $.extend(targetObj, tempObj)
}

/**
 * 검색 조건 객체 바인딩
 */
export function bindObjectForSearch($tgtContainer, dataObj) {
  if (typeof $ === 'undefined') return

  if (!dataObj.hasOwnProperty('pageNumber')) {
    dataObj.pageNumber = '1'
  }

  for (var i = 0; i < Object.keys(dataObj).length; i++) {
    if (Object.keys(dataObj)[i].indexOf('Id') > -1) {
      var prefix = Object.keys(dataObj)[i].substring(0, Object.keys(dataObj)[i].indexOf('Id'))
      var suffix = 'Id'
      var searchId = prefix + 'Search' + suffix

      if (dataObj[searchId] == '') {
        dataObj[Object.keys(dataObj)[i]] = ''
      }
    }
    if (Object.keys(dataObj)[i].indexOf('Search') > -1 && dataObj[Object.keys(dataObj)[i]] != '') {
      var prefix = Object.keys(dataObj)[i].slice(Object.keys(dataObj)[i].indexOf('Search'))
      var orinName = prefix + 'Id'
      orinName = orinName.charAt(0).toLowerCase() + orinName.slice(1)
      dataObj[orinName] = dataObj[Object.keys(dataObj)[i]]
    }
  }

  if (window.KKPC && window.KKPC.bindObjectData) {
    window.KKPC.bindObjectData(dataObj, { $parent: $tgtContainer })
  }
}

/**
 * 우선순위 옵션 조회
 */
export function getPriorityOption($target, arrayPriority, addArray) {
  if (typeof $ === 'undefined') return {}

  var returnObj = {}
  if ($target.getObject && typeof $target.getObject === 'function') {
    returnObj = $target.getObject()
  } else {
    $target.find('[name]').each(function() {
      var name = $(this).attr('name')
      var value = $(this).val()
      if (name) returnObj[name] = value
    })
  }

  var addObj = {}
  var defaultObj = {
    pageNumber: returnObj['pageNumber'],
    pageSize: returnObj['pageSize'],
    dispatchPageName: (typeof returnObj['dispatchPageName'] !== 'undefined' ? returnObj['dispatchPageName'] : '')
  }

  if (addArray != null) {
    if (addArray.length > 0) {
      for (var i = 0; i < addArray.length; i++) {
        addObj[addArray[i]] = returnObj[addArray[i]]
      }
    }
  }

  for (var i = 0; i < arrayPriority.length; i++) {
    if (returnObj[arrayPriority[i]] != null) {
      var priorityObj = {}
      priorityObj[arrayPriority[i]] = returnObj[arrayPriority[i]]
      $.extend(defaultObj, priorityObj)
      returnObj = defaultObj
      break
    }
  }

  if (Object.keys(addObj).length > 0) {
    $.extend(returnObj, addObj)
  }

  return returnObj
}

/**
 * 엑셀 다운로드 (POST 방식)
 */
export function excelDownloadPost(url, param) {
  if (typeof $ === 'undefined') return

  var $form = $('<form>', { 'action': url, 'method': 'post', 'name': 'excelDownloadForm', 'enctype': 'multipart/form-data' })

  for (var i = 0; i < Object.keys(param).length; i++) {
    var data = param[Object.keys(param)[i]]
    $form.append($('<input>', { 'type': 'hidden', 'value': data, 'name': Object.keys(param)[i] }))
  }

  $(document.body).append($form)
  $form.submit()
}

/**
 * 파일 업로드
 */
export function uploadSingleFile($selector, formData, acceptFileType, fileSize, callback) {
  if (window.KKPC && window.KKPC.uploadSingleFile) {
    window.KKPC.uploadSingleFile($selector, '/file/uploadAjax.do', formData, acceptFileType, fileSize, callback)
  }
}

/**
 * 파일 목록 조회
 */
export function getfileList(attcId, appendSelector) {
  if (typeof $ === 'undefined' || !window.KKPC) return Promise.resolve()

  if (typeof appendSelector === 'undefined' || appendSelector == null || appendSelector == '') {
    documentFileListTarget = $('#fileList')
  } else {
    documentFileListTarget = $(appendSelector)
  }

  return window.KKPC.callAjax('/file/getFileListAjax.do', 'post', { fileAttcId: attcId }, false, function(response) {
    if (response.IsSucceed) {
      var files = new Array()
      documentFileListTarget.empty()
      for (var i = 0; i < response.Data.length; i++) {
        var item = response.Data[i]
        var file = {
          fileRef: item,
          attcId: item.fileAttcId,
          attcSeq: item.attcSeq,
          name: item.atcflNm,
          downloadUrl: '/file/downloadFile.do?fileAttcId=' + item.fileAttcId + '&attcSeq=' + item.attcSeq,
          size: parseInt(item.atcflCapa),
          deleteType: 'get',
          deleteUrl: '/file/removeFileAjax.do?fileAttcId=' + item.fileAttcId + '&attcSeq=' + item.attcSeq
        }
        var $div = $('<div>', { 'class': 'file-wrap' })
        var $a = $('<a>', { 'href': file.downloadUrl, 'title': file.name, 'download': file.name }).append($('<span>', { 'class': 'txt-file', 'text': file.name }))
        var $deleteFilebtn = $('<button>', { 'type': 'button', 'name': 'deleteFile', 'class': 'btn-delete' })
        var $hiddenField = $('<input>', { 'type': 'hidden', 'name': 'delUrl', 'value': file.deleteUrl })
        $div.append($a)
        var CheckDelete = documentFileListTarget.attr('data-delete')
        if (CheckDelete == 'false') {
          $div.append($deleteFilebtn)
        }
        $div.append($hiddenField)

        documentFileListTarget.append($div)
      }
    }
  })
}

/**
 * 권한 체크
 */
export function isAuthCheck(param) {
  if (!window.KKPC) return Promise.resolve({ Data: true })

  var checkType = ''
  var url = ''

  if (param != null || param != 'undefined') {
    if (param.deptIds != null && param.empIds != null) {
      checkType = 'A'
      param.deptIds = param.deptIds.join()
      param.empIds = param.empIds.join()
    } else if (param.deptIds != null) {
      checkType = 'D'
      param.deptIds = param.deptIds.join()
      url = '/account/isAuthCheckDeptAjax.do'
    } else if (param.empIds != null) {
      checkType = 'E'
      param.empIds = param.empIds.join()
      url = '/account/isAuthCheckEmpAjax.do'
    }
  }

  if (checkType == 'A') {
    return window.KKPC.callAjax('/account/isAuthCheckDeptAjax.do', 'post', param, false, function(response) {
      if (response.IsSucceed) {
        if (response.Data != true) {
          window.KKPC.callAjax('/account/isAuthCheckDeptAjax.do', 'post', param, false, function(response) {
            if (response.IsSucceed) {
            }
          })
        }
      }
    })
  } else {
    return window.KKPC.callAjax(url, 'post', param, false, function(response) {
      if (response.IsSucceed) {
      }
    })
  }
}

/**
 * 금액을 한글로 변환
 */
export function amtKor(amt) {
  var arrDigit1 = Array('', '일', '이', '삼', '사', '오', '육', '칠', '팔', '구')
  var arrDigit3 = Array('', '십', '백', '천')
  var arrDigit4 = Array('', '만', '억', '조', '경', '해', '자', '양', '구', '간', '정', '재', '극')
  var digitIdx = 0
  var digit4Idx = 0
  var digit4Rest = 0
  var digit4Used = false
  var rslt = ''

  amt = amt.toString().replace(/[^\d\.]/g, '').replace(/\.\d+$/g, '')

  for (var idx = amt.length - 1; idx >= 0; idx--) {
    digit4Rest = digitIdx % 4
    if (digitIdx && !digit4Rest) {
      digit4Idx++
      digit4Used = false
    }
    if (amt[idx] > 0) {
      if (!digit4Used) {
        rslt = arrDigit4[digit4Idx] + rslt
        digit4Used = true
      }
      rslt = arrDigit3[digit4Rest] + rslt
      rslt = arrDigit1[amt[idx]] + rslt
    }
    digitIdx++
  }
  return rslt + '원'
}

/**
 * 자리수 처리 (반올림)
 */
export function integerRound(num, roundNum) {
  var tempNum = num * Math.pow(10, roundNum)
  var roundTempNum = Math.round(tempNum)
  var result = roundTempNum / Math.pow(10, roundNum)
  return result
}

/**
 * 합계 계산
 */
export function tableSumCalc($target, namingGroup, metaDataSum) {
  if (typeof $ === 'undefined') return 0

  var resultData = 0
  var dataName = namingGroup.toLowerCase()
  var $elements

  if (typeof metaDataSum === 'undefined') {
    metaDataSum = 'N'
  }

  if ($target.is('tbody') || $target.is('table')) {
    $elements = $target.find('[name="' + namingGroup + '"]')
  } else if ($target.length != 0) {
    $elements = $target
  }

  for (var i = 0; i < $elements.length; i++) {
    var $targetElement = $($elements[i])
    if ($targetElement.is('tr')) {
      $targetElement = $($elements[i]).find('[name="' + namingGroup + '"]')
    }
    if ($targetElement.is('span, td')) {
      if ($targetElement.text() != '') {
        if (metaDataSum == 'Y') {
          var data = Number($targetElement.attr('data-' + dataName))
        } else {
          var viewData = $targetElement.text()
          var data = Number((viewData.replace(/,/g, '').replace('%', '')))
        }

        if (!isNaN(data)) {
          resultData += data
        }
      }
    } else if ($targetElement.is('input')) {
      if ($targetElement.val() != '') {
        if (metaDataSum == 'Y') {
          resultData += Number($targetElement.attr('data-' + dataName))
        } else {
          var viewData = $targetElement.val()
          resultData += Number((viewData.replace(/,/g, '').replace('%', '')))
        }
      }
    }
  }

  if (resultData == 0) {
    resultData = ''
  }
  return resultData
}

/**
 * 나누기 연산 (퍼센트 계산)
 */
export function dividePercentCalc($firstOperand, $secondOperand, roundNum, diffCalc) {
  if (typeof $ === 'undefined') return 0

  var calc = 0
  if (typeof roundNum === 'undefined') {
    roundNum = 1
  }
  if (typeof diffCalc === 'undefined') {
    diffCalc = false
  }

  var dataAttName = {
    firstOperand: $firstOperand.attr('name').toLowerCase(),
    secondOperand: $secondOperand.attr('name').toLowerCase()
  }
  var firstOperandValue = isNaN(Number($firstOperand.attr('data-' + dataAttName.firstOperand))) ? 0 : Number($firstOperand.attr('data-' + dataAttName.firstOperand))
  var secondOperandValue = isNaN(Number($secondOperand.attr('data-' + dataAttName.secondOperand))) ? 0 : Number($secondOperand.attr('data-' + dataAttName.secondOperand))

  if (firstOperandValue == 0 && !diffCalc) {
    calc = ''
  } else if (firstOperandValue == 0 && diffCalc) {
    calc = parseFloat((1 - firstOperandValue / secondOperandValue) * 100).toFixed(roundNum)
  } else if (secondOperandValue == 0 || (mathSign(firstOperandValue) != 0 && mathSign(secondOperandValue) != 0)) {
    if ((mathSign(firstOperandValue) != mathSign(secondOperandValue))) {
      calc = 'n/a'
    } else {
      if (firstOperandValue != 0 && secondOperandValue != 0) {
        if (diffCalc == false) {
          calc = parseFloat((firstOperandValue / secondOperandValue) * 100).toFixed(roundNum)
        } else if (diffCalc == true) {
          calc = parseFloat((1 - firstOperandValue / secondOperandValue) * 100).toFixed(roundNum)
        }
      }
    }
  }
  return calc
}

/**
 * 퍼센트 변환
 */
export function convertToPercent(value, roundNum) {
  var returnValue = 0
  if (value <= 1) {
    returnValue = value * 100
    if (!(value && value % 1 !== 0)) {
      returnValue = returnValue.toFixed(roundNum)
    }
  }
  return returnValue
}

/**
 * 날짜 형식 표시
 */
export function viewDateFormat(viewerNm, date, type) {
  var resultFormatDate = ''
  var result = ''
  if (typeof type === 'undefined') {
    type = 's'
  }
  if (viewerNm == null) {
    viewerNm = ''
  }

  // 날짜 변환 로직 (필요시 구현)
  try {
    if (typeof date === 'string') {
      var dateObj = new Date(date)
      if (type == 'd') {
        resultFormatDate = dateObj.toLocaleDateString('ko-KR')
      } else if (type == 't') {
        resultFormatDate = dateObj.toLocaleTimeString('ko-KR', { hour: '2-digit', minute: '2-digit' })
      } else if (type == 'g') {
        resultFormatDate = dateObj.toLocaleDateString('ko-KR') + ' ' + dateObj.toLocaleTimeString('ko-KR', { hour: '2-digit', minute: '2-digit' })
      } else if (type == 's') {
        resultFormatDate = dateObj.toLocaleString('ko-KR')
      } else if (type == 'm') {
        resultFormatDate = dateObj.getFullYear() + '-' + String(dateObj.getMonth() + 1).padStart(2, '0')
      }
    }
  } catch (e) {
    // date 변환 실패시 원본값 사용
    resultFormatDate = date
  }

  if (resultFormatDate.length > 0) {
    result = viewerNm + ' (' + resultFormatDate + ')'
  } else {
    result = viewerNm
  }

  return result
}

/**
 * 수학 부호 확인
 */
export function mathSign(num) {
  if (num > 0) return 1
  if (num < 0) return -1
  return 0
}

/**
 * 숫자 포맷 (콤마 추가)
 */
export function numberWithComma(num) {
  if (typeof num !== 'number') {
    num = parseFloat(num)
  }
  if (isNaN(num)) return ''
  return num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ',')
}

/**
 * 데이터 값 설정
 */
export function setDataValue($target, value, options) {
  if (typeof $ === 'undefined' || typeof $target === 'undefined') {
    return
  }

  var key = ''
  if ($target.attr('name') != 'undefined') {
    if (typeof $target.attr('name') !== 'undefined') {
      key = $target.attr('name').toLowerCase()
    }
  }

  $target.attr('data-' + key, value)

  if (value == 0 || value == '') {
    value = ''
  }

  if ($target.is('span, td')) {
    var unitCode = $target.attr('data-unitcode')

    if (unitCode == 'amt') {
      var valueView = null
      if (typeof $target.attr('data-round') !== 'undefined') {
        valueView = integerRound(value, $target.attr('data-round'))
      }

      if (valueView != null && $target.attr('data-nvl') != 'false') {
        $target.text(isNaN(valueView) ? 0 : numberWithComma(valueView))
      } else {
        $target.text(isNaN(value) ? 0 : numberWithComma(value))
      }
    } else {
      if (typeof unitCode === 'undefined') {
        unitCode = ''
      }
      if (!isNaN(parseFloat(value))) {
        if (value != 0) {
          var fixedNum = 1
          if (typeof $target.attr('data-round') !== 'undefined') {
            fixedNum = $target.attr('data-round')
          }
          $target.text(parseFloat(value).toFixed(fixedNum) + unitCode)
        } else {
          $target.text(parseFloat(value) + unitCode)
        }
      } else {
        $target.text(value)
      }
    }
  } else if ($target.is('input')) {
    $target.val(value)
  }

  if (typeof options === 'undefined') {
    if (value < 0) {
      if (!$target.hasClass('txt-red')) {
        $target.addClass('txt-red')
      }
    } else if (value >= 0 || value != '') {
      if ($target.hasClass('txt-red')) {
        $target.removeClass('txt-red')
      }
    }
  }
}

/**
 * 데이터 값 조회
 */
export function returnDataValue($target, key) {
  if (typeof $ === 'undefined') return ''

  if (typeof key === 'undefined') {
    if ($target.attr('name') != 'undefined') {
      if (typeof $target.attr('name') !== 'undefined') {
        key = $target.attr('name').toLowerCase()
      }
    }
  } else {
    key = key.toLowerCase()
  }

  if ($target.is('span, td')) {
    if ($target.text() != '') {
      var num = Number($target.attr('data-' + key))
      if (isNaN(num)) {
        num = 0
      }
      return num
    }
  } else if ($target.is('input')) {
    if ($target.val() != '') {
      var num = Number($target.attr('data-' + key))
      if (isNaN(num)) {
        num = 0
      }
      return num
    }
  } else if ($target.is('select')) {
    if ($target.val() != '') {
      var result = $target.val()
      return result
    }
  } else {
    var result = $target.attr('data-' + key)
    return result
  }
  return ''
}

/**
 * Byte 수 체크 및 제한
 */
export function checkByte($container, maxByte) {
  if (typeof $ === 'undefined') return

  var str = $container.val()
  var str_len = str.length

  var rbyte = 0
  var rlen = 0
  var one_char = ''
  var str2 = ''

  for (var i = 0; i < str_len; i++) {
    one_char = str.charAt(i)
    if (escape(one_char).length > 4) {
      rbyte += 2
    } else {
      rbyte++
    }

    if (rbyte <= maxByte) {
      rlen = i + 1
    }
  }

  if (rbyte > maxByte) {
    alert('한글 ' + (maxByte / 2) + '자 / 영문 ' + maxByte + '자를 초과 입력할 수 없습니다.')
    str2 = str.substr(0, rlen)
    $container.val(str2)
    checkByte($container, maxByte)
  } else {
    $container.innerText = rbyte
  }
}

/**
 * Object Array 인덱스 찾기
 */
export function objectFindIndex(arr, name, value) {
  for (var i = 0; i < arr.length; i++) {
    if (arr[i][name] == value) {
      return i
    }
  }
  return -1
}

/**
 * Object Array 다중값 인덱스 찾기
 */
export function objectFindArrIndex(arr, compareObj) {
  for (var i = 0; i < arr.length; i++) {
    var booleanArray = []
    for (var k = 0; k < Object.keys(compareObj).length; k++) {
      var key = Object.keys(compareObj)[k]
      var data = compareObj[Object.keys(compareObj)[k]]

      if (arr[i][key] == data) {
        booleanArray.push(true)
      }
    }
    if (Object.keys(compareObj).length == booleanArray.length) {
      return i
    }
  }
  return -1
}

/**
 * 에러 페이지로 리다이렉트
 */
export function returnErrorPage(errorType) {
  var errorParameter = ''
  switch (errorType) {
    case 'NP':
      errorParameter = 'errorCode=RSMSEC_100'
      break
    case 'NV':
      errorParameter = 'errorCode=RSMSEC_200'
      break
  }
  window.location.href = '/errors/internalSysError.do?' + errorParameter + '&mode=F'
}

/**
 * 다단 계층 컨테이너 설정
 */
export function setMultiContainer($divLeftArea, $contentScroll) {
  if (typeof $ === 'undefined' || !$.fn.resizable) return

  $divLeftArea.addClass('multiple-container')

  $divLeftArea.resizable({
    handles: 'e',
    resize: function(event, ui) {
      if (typeof $contentScroll !== 'undefined' && $contentScroll.getNiceScroll) {
        $contentScroll.getNiceScroll().resize()
      }
    }
  })
}

/**
 * 필터 콤보박스
 */
export function filterComboBox($target, params, $options) {
  if (typeof $ === 'undefined' || !window.KKPC) return Promise.resolve()

  $target.empty()
  var filterStr = true
  var obj = {
    'class': '',
    'style': ''
  }
  $options = $.extend({}, obj, $options)
  $target.attr('class', $options['class'])
  $target.attr('style', $options['style'])

  if (typeof params !== 'object') {
    params = {}
  }

  if (Array.isArray($options.filter)) {
    if ($options.filter.length == 1) {
      filterStr = 'data["' + $options.filter[0].name + '"] ' + $options.filter[0].operator + ' "' + $options.filter[0].value + '"'
    } else {
      filterStr = 'data["' + $options.filter[0].name + '"] ' + $options.filter[0].operator + ' "' + $options.filter[0].value + '"'
      for (var i = 1; i < $options.filter.length; i++) {
        var data = $options.filter[i]
        if (typeof data.logic !== 'undefined' && data.logic != '') {
          filterStr += data.logic + ' ' + 'data["' + data.name + '"] ' + data.operator + ' "' + data.value + '"'
        }
      }
    }
  }

  if (typeof $options.useYN !== 'undefined' || $options.useYN == 'N') {
    params.useYN = 'N'
  } else {
    params.useYN = 'Y'
  }

  if (typeof $options.url === 'string' && typeof $options.url !== 'undefined' && $options.url != '') {
    return window.KKPC.callAjax($options.url, 'post', params, true, function (response) {
      if (response.IsSucceed) {
        $target.empty()

        if (typeof $options.allMessage === 'string' && typeof $options.allMessage !== 'undefined' && $options.allMessage != '') {
          if ($options.allMessage.indexOf('-') > -1) {
            $options.allMessage = $options.allMessage.replace(/-/g, '')
          }
          $target.append('<option value="" class="txt-deep-blue" >' + $options.allMessage + '</option>')
          $target.addClass('txt-deep-blue')
        }

        if (response.Data != null) {
          for (var i = 0; i < response.Data.length; i++) {
            var data = response.Data[i]
            if (eval(filterStr)) {
              if (typeof $options.useYN !== 'undefined' || $options.useYN == 'N') {
                if (response.Data[i].useYN == 'N') {
                  var $selectOption = $('<option value="' + response.Data[i][$options.dataValue] + '" style="color:black"  disabled>' + response.Data[i][$options.dataName] + '</option>')
                } else {
                  var $selectOption = $('<option value="' + response.Data[i][$options.dataValue] + '" style="color:black" >' + response.Data[i][$options.dataName] + '</option>')
                }
              } else {
                var $selectOption = $('<option value="' + response.Data[i][$options.dataValue] + '" style="color:black" >' + response.Data[i][$options.dataName] + '</option>')
              }

              if (typeof $options.attr !== 'undefined' && $options.attr.length != 0) {
                for (var j = 0; j < $options.attr.length; j++) {
                  $selectOption.attr($options.attr[j].dataName, response.Data[i][$options.attr[j].dataValue])
                }
              }
              $target.append($selectOption)
            }
          }
        }

        if (typeof $options.change === 'function' && typeof $options.change !== 'undefined' && $options.change != '') {
          $target.off('change')
          $target.on('change', $options.change)
        }

        if (typeof $options.selectedValue !== 'undefined' && $options.selectedValue != null) {
          $target.val($options.selectedValue)
          $target.removeClass('txt-deep-blue')
          $target.css('color', 'black')
        }
      }
    })
  } else {
    if (typeof $options.allMessage === 'string' && typeof $options.allMessage !== 'undefined' && $options.allMessage != '') {
      if ($options.allMessage.indexOf('-') > -1) {
        $options.allMessage = $options.allMessage.replace(/-/g, '')
      }
      $target.append('<option value="" class="txt-deep-blue" >' + $options.allMessage + '</option>')
      $target.addClass('txt-deep-blue')
    }
    return Promise.resolve()
  }
}

/**
 * Event 핸들러 추가
 */
export function addEventHandler() {
  if (typeof $ === 'undefined') return

  $('.uint').css('ime-mode', 'disabled')
  $('.int').css('ime-mode', 'disabled')
  $('.engnum').css('ime-mode', 'disabled')
  $('.float').css('ime-mode', 'disabled')
  $('.input-datepicker').css('ime-mode', 'disabled')

  if ($('.scrollbar').length > 0) {
    $('.scrollbar').each(function () {
      if (typeof $.getNiceScroll === 'undefined' || $(this).getNiceScroll().length == 0) {
        if (typeof $.fn.niceScroll === 'function') {
          if ($(this).is('.horizrailenabled')) {
            $(this).niceScroll({
              cursorcolor: '#b4b4b4',
              enableobserver: false
            })
          } else {
            $(this).niceScroll({
              cursorcolor: '#b4b4b4',
              enableobserver: false,
              horizrailenabled: false
            })
          }
        }
      } else {
        $(this).getNiceScroll().resize()
      }
    })
  }

  if ($('.ipt-datepicker').length > 0) {
    $('.btn-datepicker').off('click')
    if (typeof $.datepicker !== 'undefined') {
      $('.ipt-datepicker').datepicker({
        onSelect: function (text, obj) {},
        beforeShow: function () {
          showPrevNextYearButton($(this))
        },
        onChangeMonthYear: function () {
          showPrevNextYearButton($(this))
        },
        onClose: function (text, obj) {
          $(obj.input).focusout()
          $(obj.input).next().focus()
        }
      })

      $(document).on('keyup', '.ipt-datepicker', function (e) {
        e.stopImmediatePropagation()
        if (typeof $.datepicker !== 'undefined') {
          showPrevNextYearButton($(this))
        }
      })
    }
  }

  $('.btn-datepicker').click(function (e) {
    e.preventDefault()
    $(this).prev().focus()
  })

  if (typeof Inputmask !== 'undefined') {
    Inputmask({
      alias: 'datetime',
      inputFormat: 'yyyy-mm-dd',
      clearIncomplete: true,
      showMaskOnHover: false
    }).mask($('.ipt-datepicker'))
  }

  $('.ipt-datepicker').blur(function() {
    $(this).removeAttr('placeholder')
  })

  if ($('.ipt-monthpicker').length > 0) {
    $('.btn-monthpicker').off('click')

    if (typeof $.fn.MonthPicker !== 'undefined') {
      $('.ipt-monthpicker').MonthPicker({
        onSelect: function () {},
        onAfterChooseMonth: function () {},
        onClose: function (text, obj) {
          $(obj.input).focusout()
          $(obj.input).next().focus()
        }
      })
    }
  }

  $('.btn-monthpicker').click(function (e) {
    e.preventDefault()
    $(this).prev().focus()
  })

  if (typeof Inputmask !== 'undefined') {
    Inputmask({
      alias: 'datetime',
      inputFormat: 'yyyy-mm',
      clearIncomplete: true,
      showMaskOnHover: false
    }).mask($('.ipt-monthpicker'))
  }
}

/**
 * 파일 업로드 팝업 열기
 */
export function openFileUploadPopup(data, selectCallback) {
  if (typeof $ === 'undefined' || !window.KKPC) return

  if ($('.modal-container').length > 0 && $('.alert').length == 0) {
    if ($('.modal-container').hasClass('popup')) {
      console.log('중복 레이어')
      $('.modal-container').remove()
    }
  } else {
    var options = {
      url: '/popup/fileUploadPopup.do',
      width: 450,
      height: 150,
      minHeight: 150,
      closeCallback: closeCallback,
      title: '파일 업로드',
      data: data,
      resizable: true,
      visible: false
    }
    var $dialog = window.KKPC.modalDialog(options)

    function closeCallback($dialog) {
      if ($dialog.data('data') != null) {
        if (typeof selectCallback === 'function') {
          selectCallback($dialog.data('data'))
        }
      }
    }
  }
}

/**
 * 주소 검색 팝업 열기
 */
export function openAddrSearchPopup(data, selectCallback) {
  if (typeof $ === 'undefined' || !window.KKPC) return

  if ($('.modal-container').length > 0 && $('.alert').length == 0) {
    if ($('.modal-container').hasClass('popup')) {
      console.log('중복 레이어')
      $('.modal-container').remove()
    }
  } else {
    var options = {
      url: '/popup/addrSearchPopup.do',
      width: 750,
      height: 470,
      minHeight: 300,
      closeCallback: closeCallback,
      title: '주소 검색',
      data: data,
      resizable: true,
      visible: false
    }
    var $dialog = window.KKPC.modalDialog(options)

    function closeCallback($dialog) {
      if ($dialog.data('data') != null) {
        if (typeof selectCallback === 'function') {
          selectCallback($dialog.data('data'))
        }
      }
    }
  }
}

/**
 * 부서 검색 팝업 열기
 */
export function openDeptSearchPopup(data, selectCallback) {
  if (typeof $ === 'undefined' || !window.KKPC) return

  if ($('.modal-container').length > 0 && $('.alert').length == 0) {
    if ($('.modal-container').hasClass('popup')) {
      console.log('중복 레이어')
      $('.modal-container').remove()
    }
  } else {
    var options = {
      url: '/popup/deptSearchPopup.do',
      width: 750,
      height: 470,
      minHeight: 300,
      closeCallback: closeCallback,
      title: '부서 검색',
      data: data,
      resizable: true,
      visible: false
    }
    var $dialog = window.KKPC.modalDialog(options)

    function closeCallback($dialog) {
      if ($dialog.data('data') != null) {
        if (typeof selectCallback === 'function') {
          selectCallback($dialog.data('data'))
        }
      }
    }
  }
}

/**
 * 추천 팝업 열기
 */
export function openRcmdPopup(data, selectCallback) {
  if (typeof $ === 'undefined' || !window.KKPC) return

  if ($('.modal-container').length > 0 && $('.alert').length == 0) {
    if ($('.modal-container').hasClass('popup')) {
      console.log('중복 레이어')
      $('.modal-container').remove()
    }
  } else {
    var options = {
      url: '/popup/rcmdPopup.do',
      width: 750,
      height: 470,
      minHeight: 300,
      closeCallback: closeCallback,
      title: '추천 검색',
      data: data,
      resizable: true,
      visible: false
    }
    var $dialog = window.KKPC.modalDialog(options)

    function closeCallback($dialog) {
      if ($dialog.data('data') != null) {
        if (typeof selectCallback === 'function') {
          selectCallback($dialog.data('data'))
        }
      }
    }
  }
}

/**
 * 사원 검색 팝업 열기
 */
export function openEmpSearchPopup(data, selectCallback) {
  if (typeof $ === 'undefined' || !window.KKPC) return

  if ($('.modal-container').length > 0 && $('.alert').length == 0) {
    if ($('.modal-container').hasClass('popup')) {
      console.log('중복 레이어')
      $('.modal-container').remove()
    }
  } else {
    var options = {
      url: '/popup/empSearchPopup.do',
      width: 750,
      height: 470,
      minHeight: 300,
      closeCallback: closeCallback,
      title: '사원 검색',
      data: data,
      resizable: true,
      visible: false
    }
    var $dialog = window.KKPC.modalDialog(options)

    function closeCallback($dialog) {
      if ($dialog.data('data') != null) {
        if (typeof selectCallback === 'function') {
          selectCallback($dialog.data('data'))
        }
      }
    }
  }
}

/**
 * 인감 번호 검색 팝업 열기
 */
export function openRsnoSearchPopup(data, selectCallback) {
  if (typeof $ === 'undefined' || !window.KKPC) return

  if ($('.modal-container').length > 0 && $('.alert').length == 0) {
    if ($('.modal-container').hasClass('popup')) {
      console.log('중복 레이어')
      $('.modal-container').remove()
    }
  } else {
    var options = {
      url: '/popup/rsnoSearchPopup.do',
      width: 750,
      height: 470,
      minHeight: 300,
      closeCallback: closeCallback,
      title: '인감 번호 검색',
      data: data,
      resizable: true,
      visible: false
    }
    var $dialog = window.KKPC.modalDialog(options)

    function closeCallback($dialog) {
      if ($dialog.data('data') != null) {
        if (typeof selectCallback === 'function') {
          selectCallback($dialog.data('data'))
        }
      }
    }
  }
}

/**
 * 공통 그룹 코드 검색 팝업 열기
 */
export function openComGrpCdSearchPopup(data, selectCallback) {
  if (typeof $ === 'undefined' || !window.KKPC) return

  if ($('.modal-container').length > 0 && $('.alert').length == 0) {
    if ($('.modal-container').hasClass('popup')) {
      console.log('중복 레이어')
      $('.modal-container').remove()
    }
  } else {
    var options = {
      url: '/popup/comGrpCdSearchPopup.do',
      width: 750,
      height: 470,
      minHeight: 300,
      closeCallback: closeCallback,
      title: '공통 코드 검색',
      data: data,
      resizable: true,
      visible: false
    }
    var $dialog = window.KKPC.modalDialog(options)

    function closeCallback($dialog) {
      if ($dialog.data('data') != null) {
        if (typeof selectCallback === 'function') {
          selectCallback($dialog.data('data'))
        }
      }
    }
  }
}

/**
 * 고객사 검색 팝업 열기
 */
export function openCustomerSearchPopup(data, selectCallback) {
  if (typeof $ === 'undefined' || !window.KKPC) return

  if ($('.modal-container').length > 0 && $('.alert').length == 0) {
    if ($('.modal-container').hasClass('popup')) {
      console.log('중복 레이어')
      $('.modal-container').remove()
    }
  } else {
    var options = {
      url: '/popup/customerSearchPopup.do',
      width: 1000,
      height: 600,
      minHeight: 300,
      closeCallback: closeCallback,
      title: '고객사 검색',
      data: data,
      resizable: true,
      visible: false
    }
    var $dialog = window.KKPC.modalDialog(options)

    function closeCallback($dialog) {
      if ($dialog.data('data') != null) {
        if (typeof selectCallback === 'function') {
          selectCallback($dialog.data('data'))
        }
      }
    }
  }
}

/**
 * 프로젝트 검색 팝업 열기
 */
export function openProjectSearchPopup(data, selectCallback) {
  if (typeof $ === 'undefined' || !window.KKPC) return

  if ($('.modal-container').length > 0 && $('.alert').length == 0) {
    if ($('.modal-container').hasClass('popup')) {
      console.log('중복 레이어')
      $('.modal-container').remove()
    }
  } else {
    var options = {
      url: '/popup/projectSearchPopup.do',
      width: 1000,
      height: 600,
      minHeight: 300,
      closeCallback: closeCallback,
      title: '프로젝트 검색',
      data: data,
      resizable: true,
      visible: false
    }
    var $dialog = window.KKPC.modalDialog(options)

    function closeCallback($dialog) {
      if ($dialog.data('data') != null) {
        if (typeof selectCallback === 'function') {
          selectCallback($dialog.data('data'))
        }
      }
    }
  }
}

/**
 * 비즈니스 기회 검색 팝업 열기
 */
export function openBizOpportunitySearchPopup(data, selectCallback) {
  if (typeof $ === 'undefined' || !window.KKPC) return

  if ($('.modal-container').length > 0 && $('.alert').length == 0) {
    if ($('.modal-container').hasClass('popup')) {
      console.log('중복 레이어')
      $('.modal-container').remove()
    }
  } else {
    var options = {
      url: '/popup/bizOpportunitySearchPopup.do',
      width: 1000,
      height: 600,
      minHeight: 300,
      closeCallback: closeCallback,
      title: '비즈니스 기회 검색',
      data: data,
      resizable: true,
      visible: false
    }
    var $dialog = window.KKPC.modalDialog(options)

    function closeCallback($dialog) {
      if ($dialog.data('data') != null) {
        if (typeof selectCallback === 'function') {
          selectCallback($dialog.data('data'))
        }
      }
    }
  }
}

/**
 * 날짜 선택 팝업 열기
 */
export function openDateSearchPopup(data, selectCallback) {
  if (typeof $ === 'undefined' || !window.KKPC) return

  if ($('.modal-container').length > 0 && $('.alert').length == 0) {
    if ($('.modal-container').hasClass('popup')) {
      console.log('중복 레이어')
      $('.modal-container').remove()
    }
  } else {
    var options = {
      url: '/popup/dateSearchPopup.do',
      width: 450,
      height: 350,
      minHeight: 250,
      closeCallback: closeCallback,
      title: '날짜 선택',
      data: data,
      resizable: true,
      visible: false
    }
    var $dialog = window.KKPC.modalDialog(options)

    function closeCallback($dialog) {
      if ($dialog.data('data') != null) {
        if (typeof selectCallback === 'function') {
          selectCallback($dialog.data('data'))
        }
      }
    }
  }
}

/**
 * 화면 검색 팝업 열기
 */
export function openScrnSearchPopup(data, selectCallback) {
  if (typeof $ === 'undefined' || !window.KKPC) return

  if ($('.modal-container').length > 0 && $('.alert').length == 0) {
    if ($('.modal-container').hasClass('popup')) {
      console.log('중복 레이어')
      $('.modal-container').remove()
    }
  } else {
    var options = {
      url: '/popup/scrnSearchPopup.do',
      width: 750,
      height: 470,
      minHeight: 300,
      closeCallback: closeCallback,
      title: '화면 검색',
      data: data,
      resizable: true,
      visible: false
    }
    var $dialog = window.KKPC.modalDialog(options)

    function closeCallback($dialog) {
      if ($dialog.data('data') != null) {
        if (typeof selectCallback === 'function') {
          selectCallback($dialog.data('data'))
        }
      }
    }
  }
}

/**
 * 메뉴 검색 팝업 열기
 */
export function openMenuSearchPopup(data, selectCallback) {
  if (typeof $ === 'undefined' || !window.KKPC) return

  if ($('.modal-container').length > 0 && $('.alert').length == 0) {
    if ($('.modal-container').hasClass('popup')) {
      console.log('중복 레이어')
      $('.modal-container').remove()
    }
  } else {
    var options = {
      url: '/popup/menuSearchPopup.do',
      width: 750,
      height: 470,
      minHeight: 300,
      closeCallback: closeCallback,
      title: '메뉴 검색',
      data: data,
      resizable: true,
      visible: false
    }
    var $dialog = window.KKPC.modalDialog(options)

    function closeCallback($dialog) {
      if ($dialog.data('data') != null) {
        if (typeof selectCallback === 'function') {
          selectCallback($dialog.data('data'))
        }
      }
    }
  }
}

/**
 * 상품 검색 팝업 열기
 */
export function openGoodsSearchPopup(data, selectCallback) {
  if (typeof $ === 'undefined' || !window.KKPC) return

  if ($('.modal-container').length > 0 && $('.alert').length == 0) {
    if ($('.modal-container').hasClass('popup')) {
      console.log('중복 레이어')
      $('.modal-container').remove()
    }
  } else {
    var options = {
      url: '/popup/goodsSearchPopup.do',
      width: 750,
      height: 470,
      minHeight: 300,
      closeCallback: closeCallback,
      title: '상품 검색',
      data: data,
      resizable: true,
      visible: false
    }
    var $dialog = window.KKPC.modalDialog(options)

    function closeCallback($dialog) {
      if ($dialog.data('data') != null) {
        if (typeof selectCallback === 'function') {
          selectCallback($dialog.data('data'))
        }
      }
    }
  }
}

/**
 * 제품 검색 팝업 열기
 */
export function openProductSearchPopup(data, selectCallback) {
  if (typeof $ === 'undefined' || !window.KKPC) return

  if ($('.modal-container').length > 0 && $('.alert').length == 0) {
    if ($('.modal-container').hasClass('popup')) {
      console.log('중복 레이어')
      $('.modal-container').remove()
    }
  } else {
    var options = {
      url: '/popup/productSearchPopup.do',
      width: 750,
      height: 470,
      minHeight: 300,
      closeCallback: closeCallback,
      title: '제품 검색',
      data: data,
      resizable: true,
      visible: false
    }
    var $dialog = window.KKPC.modalDialog(options)

    function closeCallback($dialog) {
      if ($dialog.data('data') != null) {
        if (typeof selectCallback === 'function') {
          selectCallback($dialog.data('data'))
        }
      }
    }
  }
}

/**
 * 수익 분석 팝업 열기
 */
export function openProfitAnalysisPopup(data, selectCallback) {
  if (typeof $ === 'undefined' || !window.KKPC) return

  if ($('.modal-container').length > 0 && $('.alert').length == 0) {
    if ($('.modal-container').hasClass('popup')) {
      console.log('중복 레이어')
      $('.modal-container').remove()
    }
  } else {
    var options = {
      url: '/popup/profitAnalysisPopup.do',
      width: 1200,
      height: 700,
      minHeight: 400,
      closeCallback: closeCallback,
      title: '수익 분석',
      data: data,
      resizable: true,
      visible: false
    }
    var $dialog = window.KKPC.modalDialog(options)

    function closeCallback($dialog) {
      if ($dialog.data('data') != null) {
        if (typeof selectCallback === 'function') {
          selectCallback($dialog.data('data'))
        }
      }
    }
  }
}

/**
 * 예정/실적 리스트 팝업 열기
 */
export function estiBrslListPopupView($selectItem, $searchElement, pageType) {
  if (typeof $ === 'undefined') return

  var param = {}
  if ($searchElement && $searchElement.getObject && typeof $searchElement.getObject === 'function') {
    param = $searchElement.getObject()
  }

  var key = typeof $selectItem.closest('tr').find('[brslDstCd]').attr('brslDstCd') === 'undefined'
    ? $selectItem.closest('tr').attr('brslDstCd')
    : $selectItem.closest('tr').find('[brslDstCd]').attr('brslDstCd')

  param.pageType = pageType

  if (key == 'A') {
    param.title = 'iBiz 수주 예상/실적 리스트'
  } else if (key == 'B') {
    param.title = 'iBiz 매출 예상/실적 리스트'
  } else {
    param.title = 'iBiz 매입 예상/실적 리스트'
  }

  var queryString = ''
  for (var k in param) {
    queryString += k + '=' + encodeURIComponent(param[k]) + '&'
  }
  queryString = queryString.slice(0, -1)

  window.open('http://' + window.location.host + '/popup/estiBrslListPopup.do?' + queryString, 'estiBrslList', 'location=no,toolbar=no,scrollbars=yes,resizable=yes,width=1280px,height=720px')
}

/**
 * 수익 분석 비교 팝업 열기
 */
export function cmprAnlyListPopupView($selectItem, $searchElement, pageType) {
  if (typeof $ === 'undefined') return

  var param = {}
  if ($searchElement && $searchElement.getObject && typeof $searchElement.getObject === 'function') {
    param = $searchElement.getObject()
  }

  var key = typeof $selectItem.closest('tr').find('[brslDstCd]').attr('brslDstCd') === 'undefined'
    ? $selectItem.closest('tr').attr('brslDstCd')
    : $selectItem.closest('tr').find('[brslDstCd]').attr('brslDstCd')

  param.pageType = pageType

  if (key == 'A') {
    param.title = 'iBiz 수주 비교 분석'
  } else if (key == 'B') {
    param.title = 'iBiz 매출 비교 분석'
  } else {
    param.title = 'iBiz 매입 비교 분석'
  }

  var queryString = ''
  for (var k in param) {
    queryString += k + '=' + encodeURIComponent(param[k]) + '&'
  }
  queryString = queryString.slice(0, -1)

  window.open('http://' + window.location.host + '/popup/compareProfitAnalysisPopup.do?' + queryString, 'cmprAnly', 'location=no,toolbar=no,scrollbars=yes,resizable=yes,width=720px,height=430px')
}

/**
 * 메뉴 디스패치
 */
export function dispatcherMenu(param) {
  if (typeof $ === 'undefined') return

  var $form = $('<form>', { 'action': '/menu/dispatcherMenu.do', 'method': 'post' })
  var $hidden = $('<input>', { 'type': 'hidden', 'value': param.url, 'name': 'requestUrl' })
  var $hidden1 = $('<input>', { 'type': 'hidden', 'value': param.currentSysMenuId, 'name': 'currentSysMenuId' })
  $form.append($hidden)
  $form.append($hidden1)
  $(document.body).append($form)
  $form.submit()
}

/**
 * Form을 통한 위치 이동
 */
export function frmLocationHref(url, param) {
  if (typeof $ === 'undefined') return

  var $form = $('<form>', { 'action': url, 'method': 'post', 'name': 'frmLocationForm' })
  var urlParam = {}

  // URL에서 파라미터 추출
  try {
    if (window.location.search) {
      var urlParams = new URLSearchParams(window.location.search)
      urlParams.forEach(function(value, key) {
        urlParam[key] = value
      })
    }
  } catch (e) {}

  for (var i = 0; i < Object.keys(param).length; i++) {
    var data = param[Object.keys(param)[i]]
    if (urlParam != null) {
      if (typeof urlParam[Object.keys(param)[i]] === 'undefined') {
        $form.append($('<input>', { 'type': 'hidden', 'value': data, 'name': Object.keys(param)[i] }))
      }
    } else {
      $form.append($('<input>', { 'type': 'hidden', 'value': data, 'name': Object.keys(param)[i] }))
    }
  }

  if (param.currentSysMenuId != null && typeof param.currentSysMenuId !== 'undefined') {
    $form.append($('<input>', { 'type': 'hidden', 'value': param.currentSysMenuId, 'name': 'currentSysMenuId' }))
  }

  $(document.body).append($form)
  $form.submit()
}

/**
 * 윈도우 팝업 열기 (Wink용)
 */
export function windowWinkOpen(param, winkUrl, windowNm) {
  var options = {
    'location': 'no',
    'toolbar': 'no',
    'scrollbars': 'yes',
    'resizable': 'yes',
    'width': '1150px',
    'height': '940px'
  }

  var optionsStringify = JSON.stringify(options).replace(/:/g, '=').replace(/"/g, '').replace('{', '').replace('}', '')

  var callUrl = winkUrl + '?' + paramStringify
  var paramStringify = JSON.stringify(param).replace(/:/g, '=').replace(/"/g, '').replace('{', '').replace('}', '').replace(/,/g, '&')
  return window.open(callUrl, windowNm, optionsStringify)
}

/**
 * Wink용 HTML 생성
 */
export function getHtmlForWink(type, $container, obj) {
  var html = ''
  // 인감신청서양식
  if (type.name == 'RSMS' && type.dstCd == 'REQ') {
    // rsReqHtml.getHtmlForWink(obj);
    // html = rsReqHtml.getHtmlForWink(obj);
  }
  return html
}

/**
 * 윈도우 팝업 열기
 */
export function windowOpen($target, param, options) {
  if (typeof $ === 'undefined') return

  if (!options) {
    options = {
      'location': 'no',
      'toolbar': 'no',
      'scrollbars': 'yes',
      'resizable': 'yes',
      'width': '1280px',
      'height': '720px'
    }
  }

  for (var i = 0; i < Object.keys(param).length; i++) {
    var data = param[Object.keys(param)[i]]
    $target.append($('<input>', { 'type': 'hidden', 'value': data, 'name': Object.keys(param)[i] }))
  }
  $target.append($('<input>', { 'type': 'hidden', 'value': 'Y', 'name': 'winPopupCd' }))
  if ($target.attr('data-print') == 'formPrint') {
    $target.append($('<input>', { 'type': 'hidden', 'value': 'Y', 'name': 'winPrintCd' }))
  }
  $(document.body).append($target)

  var url = $target.attr('action')

  // 팝업별 사이즈 조정
  if (url == '/estimation/profitAnalysisPnsDetail.do') {
    options.width = '1420px'
    options.height = '920px'
    $target.attr('target', 'profitAnalysisPns')
  } else if (url == '/estimation/profitAnalysisMaDetail.do') {
    options.width = '1420px'
    options.height = '720px'
    $target.attr('target', 'profitAnalysisMa')
  } else if (url == '/project/analysisVRBDetail.do') {
    options.width = '1420px'
    options.height = '920px'
    $target.attr('target', 'analysisVRB')
  } else if (url == '/customer/projectDetail.do' || url == '/project/modifyPRJT.do') {
    options.width = '1400px'
    options.height = '600px'
    if (url == '/customer/projectDetail.do') {
      $target.attr('target', 'projectDetail')
    } else {
      $target.attr('target', 'projectInput')
    }
  } else if (url == '/customer/customerDetail.do' || url == '/customer/customerModify.do') {
    options.width = '1400px'
    options.height = '700px'
    if (url == '/project/customerDetail.do') {
      $target.attr('target', 'customerDetail')
    } else {
      $target.attr('target', 'customerInput')
    }
  } else if (url == '/project/bizOpportunityDetail.do' || url == '/project/createBizOppty.do') {
    options.width = '1450px'
    options.height = '920px'
    if (url == '/project/bizOpportunityDetail.do') {
      $target.attr('target', 'bizOpportunityDetail')
    } else {
      $target.attr('target', 'bizOpportunityModify')
    }
  } else if (url == '/popup/businessIssuePopup.do') {
    options.width = '1300px'
    options.height = '500px'
    $target.attr('target', 'businessIssue')
  } else if (url == '/estimation/estimatePnsDetail.do') {
    options.width = '1420px'
    options.height = '720px'
    $target.attr('target', 'estimationPns')
  } else if (url == '/estimation/estimateMaDetail.do') {
    options.width = '1420px'
    options.height = '720px'
    $target.attr('target', 'estimationMa')
  } else if (url == '/approval/draftDetail.do') {
    options.width = '1420px'
    options.height = '720px'
    $target.attr('target', 'draftDetail')
  } else if (url == '/popup/approvalErrorListPopup.do') {
    options.width = '1500px'
    options.height = '600px'
    $target.attr('target', 'errorList')
  } else if (url == '/popup/compareProfitAnalysisPopup.do') {
    options.width = '720px'
    options.height = '430px'
    $target.attr('target', 'compareProfitAnalysis')
  }

  var top = window.outerHeight / 2 + window.screenY - (options.height.replace(/px/, '') / 2)
  var left = window.outerWidth / 2 + window.screenX - (options.width.replace(/px/, '') / 2)

  options.top = top
  options.left = left

  var optionsStringify = JSON.stringify(options).replace(/:/g, '=').replace(/"/g, '').replace('{', '').replace('}', '')

  if (typeof window.popupOpener === 'undefined' || window.popupOpener.closed) {
    window.popupOpener = window.open('', $target.attr('target'), optionsStringify)
  } else {
    if (window.popupOpener.name != $target.attr('target')) {
      window.popupOpener = window.open('', $target.attr('target'), optionsStringify)
    } else {
      window.popupOpener.open('', $target.attr('target'), optionsStringify)
    }
  }

  $target.submit()
}

/**
 * 페이지 사용자 그룹 리스트 조회
 */
export function pageUserGrpList(pageRoleList) {
  var pageRoleIds = ''
  if (pageRoleList && pageRoleList.length > 0) {
    for (var i = 0; i < pageRoleList.length; i++) {
      pageRoleIds += pageRoleList[i].roleId + ','
    }
    pageRoleIds = pageRoleIds.substring(0, pageRoleIds.length - 1)
  }
  return pageRoleIds
}

/**
 * CEO 정보 조회
 */
export function selectCEOInfo() {
  if (!window.KKPC) return Promise.resolve()

  return window.KKPC.callAjax('/approval/selectCeoEmpInfoAjax.do', 'post', {}, true, function(response) {
    if (response.Data != null) {
      // window.RSMS.ceoEmpId = response.Data.aprnEmpId;
    }
  })
}

/**
 * 복수 함수 호출
 */
export function callMultiFunction($elements, functionName, args) {
  if (typeof $ === 'undefined') return

  $elements.each(function() {
    if (typeof window[functionName] === 'function') {
      window[functionName].apply(this, args)
    }
  })
}

/**
 * 파일 다운로드
 */
export function download(filename, text) {
  var element = document.createElement('a')
  element.setAttribute('href', 'data:text/plain;charset=utf-8,' + encodeURIComponent(text))
  element.setAttribute('download', filename)
  element.style.display = 'none'
  document.body.appendChild(element)
  element.click()
  document.body.removeChild(element)
}

/**
 * Object 기본값 설정
 */
export function objectDefaultData(data, key, defaultValue) {
  for (var k = 0; k < Object.keys(data).length; k++) {
    if (Object.keys(data)[k].indexOf(key) > -1) {
      if (data[Object.keys(data)[k]] == 0) {
        data[Object.keys(data)[k]] = defaultValue
      }
    }
  }
}

/**
 * 전결규정 체크 및 적용
 */
export function processComposeReglApprovalLine() {
  if (!window.KKPC) return Promise.resolve()

  var isCheck = true

  // MA
  if (typeof window.profitAnalysisMaCreate !== 'undefined' || typeof window.profitAnalysisMaDetail !== 'undefined') {
    var isSmplDcarLine = false
    if ($('[name=divProfitAnalysisMaDetail]').find('[name=contractOptions]').find('input').length > 0) {
      isSmplDcarLine = true
      isCheck = false
    }
    var sellVersusContributionMarginRt = isNaN($('[name=divProfitAnalysisMaDetail]').find('[name="sellVersusContributionMarginRt"]').attr('data-sellversuscontributionmarginrt')) ? 0 : $('[name=divProfitAnalysisMaDetail]').find('[name="sellVersusContributionMarginRt"]').attr('data-sellversuscontributionmarginrt')
    if (sellVersusContributionMarginRt < 10) {
      isSmplDcarLine = false
    }
    if (window.INCLApprovalLine && !window.INCLApprovalLine.getAprnLineListValid(isCheck)) {
      return Promise.resolve()
    }

    if (window.MA && window.MA.createDcarReglLine) {
      return window.MA.createDcarReglLine(isSmplDcarLine).then(function() {
        var filterApprovalLine = window.INCLApprovalLine.exceptMdtrYApprovalLine(window.INCLApprovalLine.getAprnLineList())
        return window.MA.applyComposeReglApprovalLine(filterApprovalLine)
      }).catch(() => {})
    }
  } else {
    if (window.INCLApprovalLine && !window.INCLApprovalLine.getAprnLineListValid(true)) {
      return Promise.resolve()
    }
    return window.KKPC.dummyDeferred ? window.KKPC.dummyDeferred() : Promise.resolve()
  }
}

/**
 * jQuery 확장: Input 직렬화 객체
 */
if (typeof $ !== 'undefined') {
  $.fn.inputSerializeObject = function() {
    var obj = null
    var $this = $(this)
    var inputs = $this.find('input')
    if (inputs.length != 0) {
      obj = {}
    }
    for (var i = 0; i < inputs.length; i++) {
      var key = ''
      key = $(inputs[i]).attr('id')
      if (typeof key === 'undefined') {
        key = $(inputs[i]).attr('name')
      }
      obj[key] = $(inputs[i]).val()
    }
    return obj
  }

  /**
     * jQuery 확장: 데이터 어트리뷰트 제거
     */
  $.fn.dataRemoveAttr = function() {
    return this.each(function() {
      var $this = $(this)
      var key = ''
      key = $this.attr('id')
      if (typeof key === 'undefined') {
        key = $this.attr('name').toLowerCase()
      }
      if ($this.length != 0) {
        if ($this.is('span, td')) {
          $this.text('')
          $this.removeAttr('data-' + key)
        } else if ($this.is('input')) {
          $this.val('')
          $this.removeAttr('data-' + key)
        } else if ($this.is('select')) {
          $this.val('')
        }
      }
    })
  }

  /**
     * jQuery 확장: hghSelect 플러그인
     */
  $.fn.hghSelect = function(options, param) {
    var $this
    function hghSelect(element, options) {
      $this = $(element)
      this.options = $.extend({}, this.defalut, options)
      this.options.index = $.fn.hghSelect.index
      $.fn.hghSelect.index = this.options.index + 1
      this._init(this.options)
    }
    hghSelect.prototype.defalut = {
      'class': 'hgh-selectInput',
      'inputName': '',
      'dataName': 'name',
      'dataValue': 'value'
    }
    hghSelect.prototype._init = function(options) {
      if (typeof $.fn.inputmask !== 'function') {
        console.error('inputmask가 필요합니다')
        return
      }
      $this.attr('data-hghselectinput', options.index)
      var $input = $('<input>', { 'type': 'text', 'name': options.inputName, 'class': 'hgh-selectInputText' })
      $input.attr('autocomplete', 'off')

      var $button = $('<button>', { 'data-hghselectinput': options.index, 'type': 'button', 'class': 'hgh-selectButton', 'html': '<img src="/images/KKPCCommon/select/selectbox_1_icon.png">' })
      var $list = $('<div>', { 'data-hghselectinput': options.index, 'class': 'hgh-selectList' })
      $this.addClass(options['class'])
      $this.css('display', 'inline-block')
      $this.css('border', '1px solid #ccc')
      $this.append($input)
      $this.append($button)
      $this.append($list)

      if (typeof options['textwidth'] !== 'undefined') {
        $input.css('max-width', options.textwidth)
      } else {
        if (typeof options.width === 'undefined') {
          $this.css('width', 'calc(100% - 21px)')
        } else {
          $this.css('width', options.width)
          if ($this.css('box-sizing') == 'border-box') {
            $input.css('width', 'calc(100% - ' + $this.css('border-right-width') + ' - ' + $this.css('border-left-width') + ' - 20px)')
            $input.css('max-width', 'calc(' + options.width + ' - ' + $this.css('border-right-width') + ' - ' + $this.css('border-left-width') + ' - 20px)')
          } else {
            $input.css('max-width', 'calc(' + options.width + ' - 20px)')
          }
        }
      }

      if (typeof options['inputMask'] !== 'undefined') {
        Inputmask(options['inputMask']).mask($input)
      }
      this._databind(options)

      $button.bind('click', (function(self) { return self._listopen.bind(self) })(this))

      if (options.index == 0) {
        $(window).bind('click', (function(self) { return self._listClose.bind(self) })(this))
        $(window).bind('resize', (function(self) { return self._listClose.bind(self) })(this))
        $(window).bind('mousewheel', (function(self) { return self._listClose.bind(self) })(this))
      }
    }

    hghSelect.prototype._add = function(options) {
      if (typeof options.data !== 'undefined') {
        var $list = $this.find('.hgh-selectList')
        var $hghSelect = $this.data('hghSelect')
        var name = options.data[$hghSelect.options.dataName]
        var value = options.data[$hghSelect.options.dataValue]
        var $div = $('<div>', { 'class': 'hgh-option', 'text': name, 'data-value': value })
        if (typeof options.index !== 'undefined') {
          $div.insertBefore($list.find('.hgh-option').get(options.index))
          $hghSelect.options.listData.splice(options.index, 0, options.data)
        } else {
          $list.append($div)
          $hghSelect.options.listData.push(options.data)
        }
      }
    }

    hghSelect.prototype._delete = function(options) {
      if (typeof options.index !== 'undefined') {
        var $list = $this.find('.hgh-selectList')
        var $hghSelect = $this.data('hghSelect')
        $($list.find('.hgh-option').get(options.index)).remove()
        $hghSelect.options.listData.splice(options.index, 1)
      }
    }

    hghSelect.prototype._databind = function(options) {
      if (typeof options['listData'] !== 'undefined') {
        var $list = $this.find('.hgh-selectList')
        $list.empty()
        for (var i = 0; i < options.listData.length; i++) {
          var name = options.listData[i][options.dataName]
          var value = options.listData[i][options.dataValue]
          var $div = $('<div>', { 'class': 'hgh-option', 'text': name, 'data-value': value })
          $list.append($div)
        }
      }
    }

    hghSelect.prototype._listopen = function() {
      if ($('div.hgh-selectControlPopup').length != 0) {
        if ($(this).attr('data-hghSelectInput') == $('div.hgh-selectControlPopup').attr('data-hghSelectInput')) {
          $('div.hgh-selectControlPopup').remove()
          return
        } else {
          $('div.hgh-selectControlPopup').remove()
        }
      }
      var targetposition = $this[0].getBoundingClientRect()
      var offset = $this.offset()
      var $temp = $this.find('div.hgh-selectList').clone()
      $temp.addClass('hgh-selectControlPopup')
      $temp.show()
      $temp.css('width', targetposition.width)
      $temp.css('left', offset.left)
      if ((targetposition.bottom) + $this.find('div.hgh-selectList').outerHeight() > document.body.clientHeight) {
        $temp.css('top', offset.top - $this.find('div.hgh-selectList').outerHeight())
      } else {
        $temp.css('top', offset.top + $this.height())
      }

      $temp.css('position', 'absolute')
      $('body').append($temp)

      var self = this
      $temp.find('.hgh-option').bind('click', function() {
        var dataValue = $(this).attr('data-value')
        $this.find('input').val(dataValue)
        $('div.hgh-selectControlPopup').remove()
        event.stopPropagation()
      })
      event.stopPropagation()
    }

    hghSelect.prototype._listClose = function() {
      if ($('div.hgh-selectControlPopup').length != 0) {
        $('div.hgh-selectControlPopup').remove()
      }
    }

    hghSelect.prototype._destroy = function(options) {
      $this.find('.hgh-selectInputText').remove()
      $this.find('.hgh-selectButton').remove()
      $this.find('.hgh-selectList').remove()
      $this.css('display', '')
      $this.removeAttr('data-hghselectinput')
      $this.removeClass('hgh-selectInput')
      if ($('div[data-hghselectinput]').length == 0) {
        $(window).unbind('click')
        $(window).unbind('resize')
        $(window).unbind('mousewheel')
      }
      $this.removeData('hghSelect')
    }

    return this.each(function() {
      if (!$.data(this, 'hghSelect')) {
        $.data(this, 'hghSelect', new hghSelect(this, options))
      } else {
        var $hghSelect = $.data(this, 'hghSelect')
        if (typeof options === 'string') {
          switch (options) {
            case 'add' :
              if (typeof param !== 'undefined') {
                $hghSelect._add(param)
              }
              break
            case 'delete' :
              if (typeof param !== 'undefined') {
                $hghSelect._delete(param)
              }
              break
            case 'databind' :
              if (typeof param !== 'undefined') {
                $hghSelect._databind(param)
              }
            case 'destroy':
              $hghSelect._destroy()
              break
          }
        }
      }
    })
  }

  $.fn.hghSelect.index = 0
}

export default {
  showPrevNextYearButton,
  showLoading,
  hideLoading,
  changeLoadingMsg,
  validateRequiredCheck,
  validateDateCompare,
  validateCheck,
  validateCheckArray,
  duplicateArray,
  isEquivalent,
  isArrayObjEquivalent,
  pager,
  pagerEmptyData,
  codeFilterCombobox,
  codeCombobox,
  deptCombobox,
  bsnsClsfCdCombobox,
  productCombobox,
  goodsCombobox,
  costAmtCombobox,
  critYearCombobox,
  updateSession,
  getObjectForSearch,
  bindObjectForSearch,
  getPriorityOption,
  excelDownloadPost,
  uploadSingleFile,
  getfileList,
  isAuthCheck,
  amtKor,
  integerRound,
  tableSumCalc,
  dividePercentCalc,
  convertToPercent,
  viewDateFormat,
  mathSign,
  numberWithComma,
  setDataValue,
  returnDataValue,
  checkByte,
  objectFindIndex,
  objectFindArrIndex,
  returnErrorPage,
  setMultiContainer,
  filterComboBox,
  addEventHandler,
  openFileUploadPopup,
  openAddrSearchPopup,
  openDeptSearchPopup,
  openRcmdPopup,
  openEmpSearchPopup,
  openRsnoSearchPopup,
  openComGrpCdSearchPopup,
  openCustomerSearchPopup,
  openProjectSearchPopup,
  openBizOpportunitySearchPopup,
  openDateSearchPopup,
  openScrnSearchPopup,
  openMenuSearchPopup,
  openGoodsSearchPopup,
  openProductSearchPopup,
  openProfitAnalysisPopup,
  estiBrslListPopupView,
  cmprAnlyListPopupView,
  dispatcherMenu,
  frmLocationHref,
  windowWinkOpen,
  getHtmlForWink,
  windowOpen,
  pageUserGrpList,
  selectCEOInfo,
  callMultiFunction,
  download,
  objectDefaultData,
  processComposeReglApprovalLine
}
