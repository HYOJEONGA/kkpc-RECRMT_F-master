var RSMS = {}
function showPrevNextYearButton($input) {
  setTimeout(function () {
    var header = $input.datepicker('widget').find('.ui-datepicker-header')
    var $prevMonth = header.find('a.ui-datepicker-prev')
    if (header.find('a.ui-datepicker-prevYear.ui-corner-all').length == 0) {
        	var $prevYearButton = $('<a title="' + KKPC.messages.datepicker_prev_year + '" class="ui-datepicker-prevYear ui-corner-all" ><span>' + KKPC.messages.datepicker_prev_year + '</span></a>')
        	$prevMonth.before($prevYearButton)
        	$prevYearButton.unbind('click').bind('click', function () {
        $.datepicker._adjustDate($input, -1, 'Y')
      })
    }
    // $prevMonth.find('span').attr('class', '');
    var $nextMonth = header.find('a.ui-datepicker-next')
    if (header.find('a.ui-datepicker-nextYear.ui-corner-all').length == 0) {
        	var $nextYearButton = $('<a title="' + KKPC.messages.datepicker_next_year + '" class="ui-datepicker-nextYear ui-corner-all" ><span>' + KKPC.messages.datepicker_next_year + '</span></a>')
        	$nextMonth.after($nextYearButton)
        	$nextYearButton.unbind('click').bind('click', function () {
        $.datepicker._adjustDate($input, +1, 'Y')
      })
    }
    // $nextMonth.find('span').attr('class', '');
  }, 1)
}
/**
 * @returns
 */
/**
 * @returns
 */
/**
 * @returns
 */
/**
 * @returns
 */
/**
 * @returns
 */
function CommonClass() {
  document.fileListTarget = undefined// 파일업로드

  var $this = this
  var patientModel // 차트의 환자
  var receiptModel // 차트 정보
  var searchedPatientModel // 조회용 환자
  var isOpenPatient = false

  this.messages = {}
  this.defaultPageInitializerCaller = []

  this.getCurrentPatient = function () { return patientModel }
  this.getCurrentSearchedPatient = function () { return searchedPatientModel }
  this.getCurrentReceipt = function () { return receiptModel }

  var isCheckDcarRegl = false // 전결규정체크용
  var isChangeDraft = false // 전결규정 체크시 기안자 변경여부

  this.ceoEmpId = null // 전결규정용 변수

  // showLoading
  this.showLoading = function () {
    if (!$('#divLoading').is(':visible')) {
      $('#divLoading').show()
      if ($('.content').height() > $('.load-box').height()) {
            	$('.load-box').css('height', $('.content').height() + 'px')
      }
    }
  }

  // hideLoading
  this.hideLoading = function () {
    if ($('#divLoading').is(':visible')) {
      $('#divLoading').hide()
    }
  }

  // messageChange
  this.changeLoadingMsg = function(mainMsg, subMsg) {
    	if (typeof mainMsg !== 'undefined') {
    		$('#divLoading').find('[name=mainMsg]').text(mainMsg)
    	}
    	if (typeof subMsg !== 'undefined') {
    		$('#divLoading').find('[name=subMsg]').text(subMsg)
    	}
  }

  // callMultiFunction - 한페이지에 같은 아이템이 여러개 존재 할 경우 그 전부를 실행하게 함.
  this.callMultiFunction = function ($selector, targetSelectorString, functionName, param1, param2, param3, param4) {
    var deferred = Q.defer()
    if ($selector.length > 0) {
      var clientIds = []
      for (var i = 0; i < $selector.length; i++) {
        var clientId = $selector[i].id.split('_')[1]
        var contains = false
        for (var j = 0; j < clientIds.length; j++) {
          if (clientIds[j] === clientId) {
            contains = true
            break
          }
        }
        if (!contains) {
          clientIds.push(clientId)
        }
      }
      var promises = []
      for (var k = 0; i < clientIds.length; k++) {
        if (window[targetSelectorString + clientIds[k]] !== null) {
          promises.push(window[targetSelectorString + clientIds[k]][functionName](param1, param2, param3, param4))
        }
      }
      return Q.all(promises)
    }
    deferred.resolve()
    return deferred.promise
  }

  // uploadSingleFile
  this.uploadSingleFile = function ($selector, formData, acceptFileType, fileSize, callback) {
    // KKPC.uploadSingleFile($selector, '/Services/File/UploadFiles.do?ModelType=Models.Physical.FileInfoModel', formData, acceptFileType, fileSize, callback);
  }

  this.download = function (url) {
    $this.showLoading()
    $.fileDownload(url, {
      successCallback: function (url) {
        $this.hideLoading()
      },
      failCallback: function (html, url) {
        //                console.log(html);
        $this.hideLoading()
      }
    })
  }

  // addEventHandler
  this.addEventHandler = function () {
    $('.uint').css('ime-mode', 'disabled')
    $('.int').css('ime-mode', 'disabled')
    $('.engnum').css('ime-mode', 'disabled')
    $('.float').css('ime-mode', 'disabled')
    $('.input-datepicker').css('ime-mode', 'disabled')

    //        $('body').on('keydown', '.input-datepicker', function (event) {
    //            if (event.shiftKey || event.ctrlKey || event.altKey) {
    //                event.preventDefault();
    //            }
    //            // 숫자, -, BS, Left, Right, Del, Tab
    //            if (event.keyCode && (event.keyCode < 48 || event.keyCode > 57) && (event.keyCode < 96 || event.keyCode > 105)
    //                && event.keyCode != 189 && event.keyCode != 109
    //                && event.keyCode != 8
    //                && event.keyCode != 37
    //                && event.keyCode != 39
    //                && event.keyCode != 46
    //                && event.keyCode != 9) {
    //                event.preventDefault();
    //            }
    //        });

    if ($('.scrollbar').length > 0) {
      $('.scrollbar').each(function () {
        if ($(this).getNiceScroll().length == 0) {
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
        } else {
          $(this).getNiceScroll().resize()
        }
      })
    }

    // 생성 부분
    if ($('.ipt-datepicker').length > 0) {
        	$('.btn-datepicker').off('click')
	        if ($.datepicker) {
	            $('.ipt-datepicker').datepicker({
	                onSelect: function (text, obj) {
	                },
	                beforeShow: function () {
	                    showPrevNextYearButton($(this))
            //                    setTimeout(function () {
            //                        $('.ui-datepicker').css('z-index', 1);
            //                    }, 0);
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
	                var date = KKPC.convertToDate($(this).val())
	                if (date !== null) {
	                    showPrevNextYearButton($(this))
	                }
	            })
	        }
    }

    $('.btn-datepicker').click(function (e) {
      e.preventDefault()
      $(this).prev().focus()
    })
    Inputmask({
        	alias: 'datetime',
      inputFormat: 'yyyy-mm-dd',
      clearIncomplete: true,
	        showMaskOnHover: false
    }).mask($('.ipt-datepicker'))

    	$('.ipt-datepicker').blur(function() {
    		$(this).removeAttr('placeholder')
    	})

    if ($('.ipt-monthpicker').length > 0) {
        	$('.btn-monthpicker').off('click')

	        $('.ipt-monthpicker').MonthPicker({
	    	    onSelect: function () {
	            },
	            onAfterChooseMonth: function () {
	            },
	            onClose: function (text, obj) {
	                $(obj.input).focusout()
	                $(obj.input).next().focus()
	            }
	        })
    }
    $('.btn-monthpicker').click(function (e) {
      e.preventDefault()
      $(this).prev().focus()
    })
    Inputmask({
        	alias: 'datetime',
      inputFormat: 'yyyy-mm',
      clearIncomplete: true,
	        showMaskOnHover: false
    }).mask($('.ipt-monthpicker'))
  }

  // validateRequiredCheck 필수입력값 체크
  //  var checkElements = [{'key':'prjtId','display':'prjtNm'},'boptNm','bsnsClsfCd','wctPrbbCd','cntrDate','boptStatCd','boptEndTypeCd',{'key':'slsEmpId','direction':'slsEmpNm'}];
  //	var requiredCheck = RSMS.validateRequiredCheck($container,checkElements);
  //	if(requiredCheck == false){
  //		return;
  //	}
  this.validateRequiredCheck = function($container, elements) {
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
            KKPC.showTooltip($container.find('[name=' + elements[k] + ']'), '필수 입력값입니다.', 'bottom')
            if (focusIndex <= 0) {
              focusIndex = k
            }
          }
          isValid = false
        }
      } else if (typeof elements[k] === 'object') {
        if ($container.find('input[name=' + elements[k].key + ']').val() == '' && $container.find('input[name=' + elements[k].key + ']').text() == '') {
          if ($container.find('[name=' + elements[k].display + ']') != 'undefined') {
            KKPC.showTooltip($container.find('[name=' + elements[k].display + ']'), '필수 입력값입니다.', 'bottom')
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
        // if($focusElement.prop('tagName').toLowerCase() == 'select' ){
        //	KKPC.showTooltip($focusElement, "필수 입력값입니다.", 'bottom');
        // }
      }
    }
    return isValid
  }

  // validDateCompare
  // 사용법
  // var options = {
  //		startDate: [{key: 'avlStartDate', display:'시작일'}],
  //		endDate: [{key: 'avlEndDate', display:'유효기간 종료일'}],
  //		message:'',
  //		isAllowedEqual:true
  // }
  // RSMS.validateDateCompare($container,options)
  this.validateDateCompare = function ($container, param) {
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
                	message = KKPC.getMessage('{1}을 {0} 이후로 지정하세요.', [param.startDate[k].display, param.endDate[k].display])
            	}
      } else {
            	message = KKPC.getMessage('{1}을 {0} 이후로 지정하세요.', [param.startDate[k].display, param.endDate[k].display])
      }
      if (param.isAllowedEqual != null && param.isAllowedEqual != '') {
            	param.isAllowedEqual = false
      }

        	if ($.trim($startDate.val()) == '' || $.trim($endDate.val()) == '') {
        		isValid = false
        		KKPC.showTooltip($endDate, message, 'bottom')
        		break
      }

      var startDate = KKPC.convertToDate($.trim($startDate.val()))
      var endDate = KKPC.convertToDate($.trim($endDate.val()))

      if (!isValid) {
    			$focusElement = $container.find('[name=' + param.endDate[k].key + ']')
    			if ($focusElement != 'undefined') {
    				$focusElement.focus()
    				KKPC.showTooltip($focusElement, message, 'bottom')
    			}
    			break
    		}
    }
    return isValid
  }

  /* validateCheck
		// 사용법
		// 각 데이터 바인딩하는 영역에서 push...
		var checkObj = {
			'container' : $container,
			'elements' : ['pchsUpcAmt','copyQnt','pchsAmt'],
			'message' : "",
			'dateCompare' : true,
			'dateCompareOption' : {
									startDate: [{key: 'maStartDate', display:'시작일'}],
									endDate: [{key: 'maEndDate', display:'유지보수 종료일'}],
									message:'',
									isAllowedEqual:true
							 }
		};

		// 저장 시점에서  체크
		RSMS.validateCheck(checkObj);
	*/
  this.validateCheck = function($container, checkObj) {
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
            KKPC.showTooltip($container.find('[name=' + elements[k] + ']'), '필수 입력값입니다.', 'bottom')
            if (focusIndex <= 0) {
              focusIndex = k
            }
          }
          isValid = false
        }
      } else if (typeof elements[k] === 'object') {
        if ($container.find('input[name=' + elements[k].key + ']').val() == '' && $container.find('input[name=' + elements[k].key + ']').text() == '') {
          if ($container.find('[name=' + elements[k].display + ']') != 'undefined') {
            KKPC.showTooltip($container.find('[name=' + elements[k].display + ']'), message, 'bottom')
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
          if (!this.validateDateCompare($container, checkObj.dateCompareOption)) {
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

  /* validateCheckArray
		// 사용법
		// 각 데이터 바인딩하는 영역에서 push...
		var bsnsProdDetailElement = ['pchsUpcAmt','copyQnt','pchsAmt'];
		var bsnsProdDetailCheckObj = {
			'container' : $tr,
			'elements' : bsnsProdDetailElement,
			'message' : "정보가 필요합니다.",
			'dateCompare' : true,
			'dateCompareOption' : {
									startDate: [{key: 'maStartDate', display:'시작일'}],
									endDate: [{key: 'maEndDate', display:'유지보수 종료일'}],
									message:'',
									isAllowedEqual:true
							 }
		};
		errorList.push(bsnsProdDetailCheckObj);

		// 저장 시점에서  체크
		RSMS.validateCheckArray(errorList);
	*/
  this.validateCheckArray = function(checkArray) {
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
              KKPC.showTooltip($tr.find('[name=' + elements[k] + ']'), message, 'bottom')
              if (focusIndex <= 0) {
                focusIndex = k
              }
            }
            isValid = false
          }
        } else if (typeof elements[k] === 'object') {
          if ($tr.find('input[name=' + elements[k].key + ']').val() == '' && $tr.find('input[name=' + elements[k].key + ']').text() == '') {
            if ($tr.find('[name=' + elements[k].display + ']') != 'undefined') {
              KKPC.showTooltip($tr.find('[name=' + elements[k].display + ']'), message, 'bottom')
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
            if (!this.validateDateCompare($tr, checkArray[i].dateCompareOption)) {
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

  /* duplicateArray
		// 사용법
		// 각 데이터 바인딩하는 영역에서 push...
		var amtCheckObj = {
			'container' : $tbody,
			'elements' : ['fcstYam','prodDstCd','godsClsfCd'],
			'addElements' : ['sellAmt','buyAmt'],
			'message' : "정보가 필요합니다.",
			'duplicationMessage' : '월별 매출/매입에 중복된 데이터가 존재합니다.'
		};
		duplicateList.push(amtCheckObj);

		// 저장 시점에서  체크
		RSMS.duplicateArray(duplicateList);
	*/
  this.duplicateArray = function(checkArray) {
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
                  KKPC.showTooltip($tr.find('[name=' + elements[k] + ']'), message, 'bottom')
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
                  KKPC.showTooltip($tr.find('[name=' + elements[k].display + ']'), message, 'bottom')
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
      if (returnObj.isValid) {
        // 중복 체크
        for (var m = 1; m < duplicateList.length; m++) {
          for (n = 0; n < m; n++) {
				      // 값비교
				         tmpA = duplicateList[m]
				         tmpB = duplicateList[n]

				         if (tmpA == tmpB) {
				        	 KKPC.modal(checkArray[i].duplicationMessage, KKPC.messages.common_error_title)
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

  // Object 비교 ( 1 : 1)
  // var var categoryData = ["boptNm","ordeCustId","slsDeptId","slsEmpId"];
  // var originalData = []; // oringinal 데이터 담는 array(model) 1
  // var changeBizOpportunity = []; // 바뀐 데이터 담는 array(model) 1
  // for(var i=0;i<categoryData.length;i++){
  //	originalData[categoryData[i]] = response.Data[categoryData[i]];
  // }
  // if(RSMS.isEquivalent(categoryData, originalData, changeBizOpportunity))
  this.isEquivalent = function(categoryData, DefaultObj, CheckObj) {
	    var DefaultProps = Object.getOwnPropertyNames(DefaultObj)
	    var CheckProps = Object.getOwnPropertyNames(CheckObj)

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

  // Array Object 비교 ( N : N )
  // var amtCategoryData = ["fcstYam","godsClsfCd","prodDstCd","sellAmt","buyAmt"];
  // var originalBizOpportunityAmt = []; // oringinal 데이터 담는 array
  // var changeBizOpportunityAmt = []; // 바뀐 데이터 담는 array
  // if(RSMS.isArrayObjEquivalent(amtCategoryData, originalBizOpportunityAmt, changeBizOpportunityAmt))
  this.isArrayObjEquivalent = function (categoryData, DefaultObj, CheckObj) {
	    var DefaultProps = Object.getOwnPropertyNames(DefaultObj)
	    var CheckProps = Object.getOwnPropertyNames(CheckObj)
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

  /*
     * paging 공통
     * jquery.paging.js 사용
     *
     *   var option =
     *       {
     *           format: "[< nncnn>]",
     *           perpage: pageSize,
     *           lapping: 0,
     *           page: response.page,
     *           onSelect: function (page) {
     *               if (page != response.page)
     *                   drugSearch(page);
     *           },
     *       };
     *
     * RSMS.pager($("#pagination"), response.records, option);
     * $target = 페이징이 들어가는 target , records = list total count
     * onSelect 는 페이지 선택시 호출되며, 페이징 완료후에도 호출되므로 if 처리를 해준다.
     * perpage = 한페이지의 리스트 갯수, page = 현재 페이지
     * pagerAutoHide = 보여져야할 데이터의 길이가 페이지당 제한된 글의 개수보다 작으면 pager를 숨길것인지
     *
    */
  this.pager = function ($target, records, options) {
    var defaults =
            {
              format: '[< nncnnnnnnn >]',
              perpage: 10,
              lapping: 0,
              pagerAutoHide: false,
              page: 1,
              onSelect: function (page) {
              },
              onFormat: function (type) {
                switch (type) {
                  case 'block':
                    if (this.value !== this.page) {
                      // return '<a class="paging_active" title="" href="javascript:;">' + this.value + '</a>';
                            	return '<li id="page-nav-li"><a id="page-nav-a" title="" href="javascript:;">' + this.value + '</a></li>'
                    } else {
                      // return '<a class="paging_active active" title="" href="javascript:;">' + this.value + '</a>';
                            	return '<li id="page-nav-li" class="page-now"><a id="page-nav-a" title="" href="javascript:;">' + this.value + '</a></li>'
                    }
                  case 'next':
                    // return '<a class="btn_paging_next" href="javascript:;">&gt;</a>';
                        	return '<li id="page-nav-li"><a id="page-nav-a" class="btn-paging-next" href="javascript:;">&gt;</a></li>'
                  case 'prev':
                    // return '<a class="btn_paging_prev" href="javascript:;">&lt;</a>';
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

  // empty data 시 pager 영역 설정 및 공통문구 설정
  this.pagerEmptyData = function ($tbody, $pager) {
    	var $emptyTr = $('<tr>')
    	var $emptyTd = $('<td>', { 'colspan': $tbody.parent('table').find('col').length, 'style': 'text-align: center; background-color:#fff;' })

    	$emptyTr.append($emptyTd.append('데이터가 존재하지 않습니다.'))

    	$tbody.append($emptyTr)
    	$pager.parent().hide()
    	$pager.parent().prev().addClass('mgb20')
  }
  /*
     * 콤보박스 바인딩을 위한 함수
     * $target : 바인딩할 select 객체
     * clmnNm : 테이블 코드컬럼명
     * visabledAll : 0 인덱스에 특정(전체 혹은 선택 등의) 항목을 보여 줄 것인가.
     * allMessage : 메시지명
     * classString : 클래스명
     * style : 스타일 속성
     * hgrkComCd : 상위코드
     */
  // 삭제코드
  this.codeFilterCombobox = function($target, clmnNm, selectedValue, visabledAll, allMessage, classString, style, hgrkComCd) {
    	$target.empty()
    var obj = {
      'class': classString != '' ? classString : '',
      'style': style != '' ? style : ''
    }
    $target.attr(obj)
    if (clmnNm != null) {
    		return KKPC.callAjax('/combo/selectComboBoxAjax.do', 'post', { 'clmnNm': clmnNm, 'hgrkComCd': hgrkComCd }, true, function (response) {
    			if (response.IsSucceed) {
    				if (visabledAll) {
    					$target.append('<option value="">' + allMessage + '</option>')
    				}
    				for (var i = 0; i < response.Data.length; i++) {
    					if (clmnNm == 'CUST_STAT_CD') {
    						if (response.Data[i].comCd == 'D') {
    							continue
    						}
    					} else if (clmnNm == 'PRJT_STAT_CD') {
    						if (response.Data[i].comCd == 'D') {
    							continue
    						}
    					} else if (clmnNm == 'ISSUE_DLNG_STAT_CD') {
    						if (response.Data[i].comCd == 'N' || response.Data[i].comCd == 'F') {
    							continue
    						}
    					}

    					if (response.Data[i].comCdCharVal == 'I/F') {
              //    						$target.append('<option value="'+response.Data[i].comCd+'" disabled="disabled" style="display:none;">'+response.Data[i].comCdNm+'</option>');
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
      return KKPC.dummyDeferred()
    	}
  }
  /*
     * 콤보박스 바인딩을 위한 함수
     * $target : 바인딩할 select 객체
     * clmnNm : 테이블 코드컬럼명
     * visabledAll : 0 인덱스에 특정(전체 혹은 선택 등의) 항목을 보여 줄 것인가.
     * allMessage : 메시지명
     * classString : 클래스명
     * style : 스타일 속성
     * hgrkComCd : 상위코드
     */
  // 삭제코드
  this.codeCombobox = function($target, clmnNm, selectedValue, visabledAll, allMessage, classString, style, hgrkComCd, useYN) {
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
    		return KKPC.callAjax('/combo/selectComboBoxAjax.do', 'post', param, true, function (response) {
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
      return KKPC.dummyDeferred()
    	}
  }
  /*
     * 부서 콤보박스
     * $target : 바인딩할 div 객체
     * rootDeptId : rootDeptId 에 속한 부서정보만을 바인딩하고자 할때 사용하는 속성 (전체검색일 경우 null)
     * isHRGK : 트리구조로 보여야 하는 것인가 아닌가
     * classString : 클래스명
     * style : 스타일 속성
     * selectedValue : 현재 선택된 값이 있으면 그 값, 없으면 null
     * visabledAll : 0 인덱스에 특정(전체 혹은 선택 등의) 항목을 보여 줄 것인가.
     * allMessage : 메시지명
     * autoDeptCheck : true 권한별 부서 , false 모든부서
     * role : 권한에 따라 -- 전체 -- 옵션 추가/제거
     * orgDstCdVale : 부서 구분 B > 영업, M > 경영, R > R&D, T 기술, null 전체
     */
  //    this.deptCombobox = function($target, rootDeptId, classString, style, selectedValue, visabledAll, allMessage, isAllAuth){
  // 	   var param = { deptId : rootDeptId, isAllAuth : isAllAuth };
  // 	   return KKPC.callAjax('/cmn/selectAuthDeptListAjax.do', 'post', param , true, function(response) {
  // 			if (response.IsSucceed) {
  // 				$target.empty();
  // 				var obj = {
  // 						'class':  classString !=""?  classString : '',
  // 						'style':  style !=""?  style : ''
  // 				}
  // 				$target.attr(obj);
  // 				if(response.Data.length > 0){
  // 					if(visabledAll){
  // 						$target.append('<option value="">'+allMessage+'</option>');
  // 					}
  // 					for(var i = 0 ; i<response.Data.length; i++){
  // 						if(response.Data[i].depthLevel > 1){
  // 							if(response.Data[i].depthLevel == 2){
  // 								lvl = ""
  // 							} else if (response.Data[i].depthLevel == 3){
  // 								lvl = "&nbsp&nbsp&nbsp&nbsp";
  // 							} else if (response.Data[i].depthLevel == 4){
  // 								lvl = "&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp";
  // 							}
  // 							response.Data[i].deptNm = lvl+'ㄴ'+response.Data[i].deptNm;
  // 							$target.append('<option value="'+response.Data[i].deptId+'">'+response.Data[i].deptNm+'</option>');
  // 						}
  // 						else{
  // 							$target.append('<option value="'+response.Data[i].deptId+'">'+response.Data[i].deptNm+'</option>');
  // 						}
  // 					}
  //     				if(selectedValue == '' || selectedValue == null){
  //     					$target.val($target.find('option:eq(0)').val());
  //     				}else{
  //     					if($target.find('[value="'+selectedValue+'"]').length == 0){
  //     						$target.val($target.find('option:eq(0)').val());
  //     					}
  //     					else{
  //     						$target.val(selectedValue);
  //     					}
  //     				}
  // 				}else{
  // 					$target.append('<option value="">'+allMessage+'</option>');
  // 				}
  // 			}
  // 		});
  //    };

  /*
    $target
    styleOption = {
    		'classString' : '',
    		'style' : '',
    		'selectedValue' : '8110',
    		'visabledAll' : true,
    		'allMessage' : '-- 전체 --'
    };
    dataOption = {
    		'authorityCheck' : true,
    		'userGrpCd' : 'BS'
    } */
  this.deptCombobox = function($target, styleOption, dataOption) {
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
    	 return KKPC.callAjax(uri, 'post', dataOption, true, function(response) {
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
 								lvl = ''
 							} else if (response.Data[i].depthLevel == 3) {
 								lvl = '&nbsp&nbsp&nbsp&nbsp'
 							} else if (response.Data[i].depthLevel == 4) {
 								lvl = '&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp'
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

  // 기준연도별 사업분류코드 조회
  this.bsnsClsfCdCombobox = function($target, params, $options) {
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
    if (typeof useYN !== 'undefined' && useYN == 'N') {
      params.useYN = 'N'
    }
    return KKPC.callAjax('/brsl/selectBsnsClsfCdListByCritYearAjax.do', 'post', params, true, function (response) {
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
  /* this.deptCombobox = function($target, rootDeptId, isHRGK, classString, style, selectedValue, visabledAll, allMessage, autoDeptCheck, role, orgDstCdVal){
	   var param = { deptId : rootDeptId, orgDstCd : orgDstCdVal };
	   var uri;

	   // autoDeptCheck 값에 따라 모든부서 or 권한별 부서 조회
	   if(autoDeptCheck){
		   uri = '/cmn/selectAuthDeptListAjax.do';
		   if(!role){
			   visabledAll = false;
		   }
	   }else{
		   uri = '/cmn/selectAllDeptListAjax.do';
	   }
	   return KKPC.callAjax(uri, 'post', param , true, function(response) {
			if (response.IsSucceed) {
				$target.empty();
				var obj = {
						'class':  classString !=""?  classString : '',
						'style':  style !=""?  style : ''
				}
				$target.attr(obj);
				if(response.Data.length > 0){
					if(visabledAll){
						$target.append('<option value="">'+allMessage+'</option>');
					}
					for(var i = 0 ; i<response.Data.length; i++){
						if(response.Data[i].depthLevel > 1){
							if(response.Data[i].depthLevel == 2){
								lvl = ""
							} else if (response.Data[i].depthLevel == 3){
								lvl = "&nbsp&nbsp&nbsp&nbsp";
							} else if (response.Data[i].depthLevel == 4){
								lvl = "&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp";
							}
							response.Data[i].deptNm = lvl+'ㄴ'+response.Data[i].deptNm;
							$target.append('<option value="'+response.Data[i].deptId+'">'+response.Data[i].deptNm+'</option>');
						}
						else{
							$target.append('<option value="'+response.Data[i].deptId+'">'+response.Data[i].deptNm+'</option>');
						}
					}
    				if(selectedValue == '' || selectedValue == null){
    					$target.val($target.find('option:eq(0)').val());
    				}else{
    					if($target.find('[value="'+selectedValue+'"]').length == 0){
    						$target.val($target.find('option:eq(0)').val());
    					}
    					else{
    						$target.val(selectedValue);
    					}
    				}
				}else{
					$target.append('<option value="">'+allMessage+'</option>');
				}
			}
		});
   }; */

  /*
    * 제품군리스트 콤보박스
    * $target : 바인딩할 div 객체
    * classString : 클래스명
    * style : 스타일 속성
    * selectedValue : 현재 선택된 값이 있으면 그 값, 없으면 null
    * visabledAll : 0 인덱스에 특정(전체 혹은 선택 등의) 항목을 보여 줄 것인가.
    * allMessage : 메시지명
    */
  this.productCombobox = function($target, classString, style, selectedValue, visabledAll, allMessage) {
	   return KKPC.callAjax('/product/selectGoodsClassListAjax.do', 'post', {}, true, function(response) {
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

  /*
    * 제품 리스트 콤보박스
    * $target : 바인딩할 div 객체
    * godsClsfCd : 제품분류코드
    * classString : 클래스명
    * style : 스타일 속성
    * selectedValue : 현재 선택된 값이 있으면 그 값, 없으면 null
    * visabledAll : 0 인덱스에 특정(전체 혹은 선택 등의) 항목을 보여 줄 것인가.
    * allMessage : 메시지명
    */
  this.goodsCombobox = function($target, godsClsfCd, classString, style, selectedValue, visabledAll, allMessage) {
	   return KKPC.callAjax('/product/selectGoodsListAjax.do', 'post', { 'godsClsfCd': godsClsfCd }, true, function(response) {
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

  /*
    * 표준원가 리스트 콤보박스
    * $target : 바인딩할 div 객체
    * putTimeUnitCd : 투입시간단위
    * svcUpcCritCd : 서비스단가기준
    * classString : 클래스명
    * style : 스타일 속성
    * selectedValue : 현재 선택된 값이 있으면 그 값, 없으면 null
    * visabledAll : 0 인덱스에 특정(전체 혹은 선택 등의) 항목을 보여 줄 것인가.
    * allMessage : 메시지명
    */
  this.costAmtCombobox = function($target, putTimeUnitCd, svcUpcCritCd, classString, style, selectedValue, visabledAll, allMessage) {
	   return KKPC.callAjax('/product/selectStdServiceCostByServiceOptionAjax.do', 'post', { 'putTimeUnitCd': putTimeUnitCd, 'svcUpcCritCd': svcUpcCritCd }, true, function(response) {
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
              $target.append('<option style="color:black" value="' + response.Data[i].varCostAmt + '" data-unitcode="amt">' + KKPC.numberWithComma(response.Data[i].varCostAmt) + '</option>')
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

  /*
    * 기준연도 리스트 콤보박스
    * $target : 바인딩할 div 객체
    * classString : 클래스명
    * style : 스타일 속성
    * selectedValue : 현재 선택된 값이 있으면 그 값, 없으면 null
    * visabledAll : 0 인덱스에 특정(전체 혹은 선택 등의) 항목을 보여 줄 것인가.
    * allMessage : 메시지명
    */
  this.critYearCombobox = function($target, manageTarget, classString, style, selectedValue, visabledAll, allMessage) {
	   if (manageTarget != null) {
		   return KKPC.callAjax('/businessTarget/selectBusinessTargetYearAjax.do', 'post', { 'manageTarget': manageTarget }, true, function(response) {
        if (response.IsSucceed) {
          $target.empty()
          var obj = {
            'class': classString != '' ? classString : '',
            'style': style != '' ? style : ''
          }
          $target.attr(obj)

          var arrYear = []
          arrYear.push(Number(response.Data.minYear))
          for (i = 0; i < response.Data.maxYear - response.Data.minYear; i++) {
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

  this.openFileUploadPopup = function (data, closeCallback) {
    var options = {
      url: '/popup/fileUploadPopup.do',
      width: 700,
      height: 520,
      minHeight: 280,
      resizable: true,
      title: '파일 업로드',
      openCallback: function () { RSMS.addEventHandler() },
      data: data,
      closeCallback: closeCallback
    }
    var $container = KKPC.modalDialog(options)
  }

  this.openAddrSearchPopup = function(data, selectCallback) {
	      var options = {
		                url: '/popup/addressSearchPopup.do',
		                width: 800,
		                height: 470,
		                minHeight: 300,
		                closeCallback: closeCallback,
		                title: '주소검색',
		                resizable: true,
		                data: data
	      			}
		   var $dialog = KKPC.modalDialog(options)
		   function closeCallback($dialog) {
	           if ($dialog.data('data') != null) {
	        	   if (typeof selectCallback === 'function') {
	        		   selectCallback($dialog.data('data'))
	        	   }
	           }
	       }
  }

  this.openDeptSearchPopup = function(data, selectCallback) {
    	// button event 가 중복 호출 될 경우 ajax의 결과값이 return 받기전(modal close 되기전)에
    	// 또 다시 호출되어 중복으로 레이어가 띄어지는 경우 발생
    	// 기존에 존재한다면 팝업을 호출하지 않음.(엔터키를 쭉 누를 경우)
    	if ($('.modal-container').length > 0) {
    		if ($('.modal-container').hasClass('popup')) {
    			console.log('중복 레이어')
    			$('.modal-container').remove()
    		}
    	} else {
	    	var options = {
		                url: '/popup/deptSearchPopup.do',
		                width: 460,
		                height: 640,
		                minHeight: 300,
		                closeCallback: closeCallback,
		                title: '부서선택',
		                resizable: false,
		                data: data
		            }
		   var $dialog = KKPC.modalDialog(options)
		   function closeCallback($dialog) {
	           if ($dialog.data('data') != null) {
	        	   if (typeof selectCallback === 'function') {
	        		   selectCallback($dialog.data('data'))
	        	   }
	           }
	       }
    	}
  }

  this.openRcmdPopup = function(data, selectCallback) {
    	var options = {
	                 url: '/popup/rcmdPopup.do',
	                 width: 700,
	                 height: 400,
	                 minHeight: 300,
	                 closeCallback: closeCallback,
	                 title: '추천이력',
	                 resizable: true,
	                 data: {
	                 	notcDocId: data
	                 }
	             }
	             var $dialog = KKPC.modalDialog(options)

	     function closeCallback(returnValue) {
	         // close시 콜백 내용
	     }
  }

  this.openEmpSearchPopup = function(data, selectCallback) {
    	// button event 가 중복 호출 될 경우 ajax의 결과값이 return 받기전(modal close 되기전)에
    	// 또 다시 호출되어 중복으로 레이어가 띄어지는 경우 발생
    	// 기존에 존재한다면 팝업을 호출하지 않음.(엔터키를 쭉 누를 경우)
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
		                title: '임직원 검색',
		                data: data,
		                resizable: true,
		                visible: false
		            }
		   var $dialog = KKPC.modalDialog(options)
		   function closeCallback($dialog) {
	           if ($dialog.data('data') != null) {
	        	   if (typeof selectCallback === 'function') {
	        		   selectCallback($dialog.data('data'))
	        	   }
	           }
	       }
    	}
  }

  this.openDeptSearchPopup = function(data, selectCallback) {
     	// button event 가 중복 호출 될 경우 ajax의 결과값이 return 받기전(modal close 되기전)에
    	// 또 다시 호출되어 중복으로 레이어가 띄어지는 경우 발생
    	// 기존에 존재한다면 팝업을 호출하지 않음.(엔터키를 쭉 누를 경우)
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
		   var $dialog = KKPC.modalDialog(options)
		   function closeCallback($dialog) {
	           if ($dialog.data('data') != null) {
	        	   if (typeof selectCallback === 'function') {
	        		   selectCallback($dialog.data('data'))
	        	   }
	           }
	       }
    	}
  }

  this.openRsnoSearchPopup = function(data, selectCallback) {
    	// button event 가 중복 호출 될 경우 ajax의 결과값이 return 받기전(modal close 되기전)에
    	// 또 다시 호출되어 중복으로 레이어가 띄어지는 경우 발생
    	// 기존에 존재한다면 팝업을 호출하지 않음.(엔터키를 쭉 누를 경우)
    	if ($('.modal-container').length > 0 && $('.alert').length == 0) {
    		if ($('.modal-container').hasClass('popup')) {
    			console.log('중복 레이어')
    			$('.modal-container').remove()
    		}
    	} else {
	    	var options = {
		                url: '/popup/rsnoSearchPopup.do',
		                width: 750,
		                height: 490,
		                minHeight: 300,
		                closeCallback: closeCallback,
		                title: '인감번호 검색',
		                data: data,
		                resizable: true,
		                visible: false
		            }
		   var $dialog = KKPC.modalDialog(options)
		   function closeCallback($dialog) {
	           if ($dialog.data('data') != null) {
	        	   if (typeof selectCallback === 'function') {
	        		   selectCallback($dialog.data('data'))
	        	   }
	           }
	       }
    	}
  }

  this.openComGrpCdSearchPopup = function(data, selectCallback) {
    	// button event 가 중복 호출 될 경우 ajax의 결과값이 return 받기전(modal close 되기전)에
    	// 또 다시 호출되어 중복으로 레이어가 띄어지는 경우 발생
    	// 기존에 존재한다면 팝업을 호출하지 않음.(엔터키를 쭉 누를 경우)
    	if ($('.modal-container').length > 0) {
    		if ($('.modal-container').hasClass('popup')) {
    			console.log('중복 레이어')
    			$('.modal-container').remove()
    		}
    	} else {
        	var options = {
        			url: '/popup/comGrpCdSearchPopup.do',
        width: 550,
        height: 450,
        minHeight: 300,
        closeCallback: closeCallback,
        title: '공통그룹코드 검색',
        data: data,
        resizable: true,
        visible: false
        	}
        	var $dialog = KKPC.modalDialog(options)
        	function closeCallback($dialog) {
        		if ($dialog.data('data') != null) {
    				if (typeof selectCallback === 'function') {
    					selectCallback($dialog.data('data'))
    				}
        		}
        	}
    	}
  }

  this.openCustomerSearchPopup = function(data, selectCallback) {
    	// button event 가 중복 호출 될 경우 ajax의 결과값이 return 받기전(modal close 되기전)에
    	// 또 다시 호출되어 중복으로 레이어가 띄어지는 경우 발생
    	// 기존에 존재한다면 팝업을 호출하지 않음.(엔터키를 쭉 누를 경우)
    	if ($('.modal-container').length > 0) {
    		if ($('.modal-container').hasClass('popup')) {
    			console.log('중복 레이어')
    			$('.modal-container').remove()
    		}
    	} else {
	    	var options = {
		                url: '/popup/customerSearchPopup.do',
		                width: 1200,
		                height: 480,
		                minHeight: 300,
		                closeCallback: closeCallback,
		                title: '고객 검색',
		                data: data,
		                resizable: true,
		                visible: false
		            }
		   var $dialog = KKPC.modalDialog(options)
		   function closeCallback($dialog) {
	           if ($dialog.data('data') != null) {
	        	   if (typeof selectCallback === 'function') {
	        		   selectCallback($dialog.data('data'))
	        	   }
	           }
	       }
    	}
  }

  this.openProjectSearchPopup = function(data, selectCallback) {
    	// button event 가 중복 호출 될 경우 ajax의 결과값이 return 받기전(modal close 되기전)에
    	// 또 다시 호출되어 중복으로 레이어가 띄어지는 경우 발생
    	// 기존에 존재한다면 팝업을 호출하지 않음.(엔터키를 쭉 누를 경우)
    	if ($('.modal-container').length > 0) {
    		if ($('.modal-container').hasClass('popup')) {
    			console.log('중복 레이어')
    			$('.modal-container').remove()
    		}
    	} else {
	    	var options = {
		                url: '/popup/projectSearchPopup.do',
		                width: 1200,
		                height: 520,
		                minHeight: 300,
		                closeCallback: closeCallback,
		                title: '프로젝트 검색',
		                data: data,
		                resizable: true,
		                visible: false
		            }
		   var $dialog = KKPC.modalDialog(options)
		   function closeCallback($dialog) {
	           if ($dialog.data('data') != null) {
	        	   if (typeof selectCallback === 'function') {
	        		   selectCallback($dialog.data('data'))
	        	   }
	           }
	       }
    	}
  }

  this.openBizOpportunitySearchPopup = function(data, selectCallback) {
    	// button event 가 중복 호출 될 경우 ajax의 결과값이 return 받기전(modal close 되기전)에
    	// 또 다시 호출되어 중복으로 레이어가 띄어지는 경우 발생
    	// 기존에 존재한다면 팝업을 호출하지 않음.(엔터키를 쭉 누를 경우)
    	if ($('.modal-container').length > 0) {
    		if ($('.modal-container').hasClass('popup')) {
    			console.log('중복 레이어')
    			$('.modal-container').remove()
    		}
    	} else {
	    	var options = {

	    			url: '/popup/bizOpportunitySearchPopup.do',
	                width: 1140,
	                height: 560,
	                minHeight: 320,
	                closeCallback: closeCallback,
	                title: '사업기회 검색',
	                data: data,
	                resizable: true,
	                visible: false
	            }
		   var $dialog = KKPC.modalDialog(options)
		   function closeCallback($dialog) {
	    	   if (typeof selectCallback === 'function') {
	    		   if ($dialog.data('data') != null) {
	    			   selectCallback($dialog.data('data'))
	    		   } else {
	    			   selectCallback()
	    		   }
	    	   }
		   }
    	}
  }

  this.openDateSearchPopup = function(data, selectCallback) {
	      var options = {
		                url: '/popup/standardDateSearchPopup.do',
		                width: 480,
		                height: 135,
		                minHeight: 300,
		                closeCallback: closeCallback,
		                title: '이력다운로드',
		                resizable: true,
		                data: data
	      			}
		   var $dialog = KKPC.modalDialog(options)
		   function closeCallback($dialog) {
	           if ($dialog.data('data') != null) {
	        	   if (typeof selectCallback === 'function') {
	        		   selectCallback($dialog.data('data'))
	        	   }
	           }
	       }
  }

  this.openScrnSearchPopup = function(data, selectCallback) {
    	// button event 가 중복 호출 될 경우 ajax의 결과값이 return 받기전(modal close 되기전)에
    	// 또 다시 호출되어 중복으로 레이어가 띄어지는 경우 발생
    	// 기존에 존재한다면 팝업을 호출하지 않음.(엔터키를 쭉 누를 경우)
    	if ($('.modal-container').length > 0) {
    		if ($('.modal-container').hasClass('popup')) {
    			console.log('중복 레이어')
    			$('.modal-container').remove()
    		}
    	} else {
	    	var options = {
		                url: '/popup/scrnSearchPopup.do',
		                width: 900,
		                height: 450,
		                closeCallback: closeCallback,
		                title: '화면검색',
		                data: data,
		                resizable: true,
		                visible: false
		            }
		   var $dialog = KKPC.modalDialog(options)
		   function closeCallback($dialog) {
	           if ($dialog.data('data') != null) {
	        	   if (typeof selectCallback === 'function') {
	        		   selectCallback($dialog.data('data'))
	        	   }
	           }
	       }
    	}
  }

  this.openMenuSearchPopup = function(data, selectCallback) {
    	// button event 가 중복 호출 될 경우 ajax의 결과값이 return 받기전(modal close 되기전)에
    	// 또 다시 호출되어 중복으로 레이어가 띄어지는 경우 발생
    	// 기존에 존재한다면 팝업을 호출하지 않음.(엔터키를 쭉 누를 경우)
    	if ($('.modal-container').length > 0) {
    		if ($('.modal-container').hasClass('popup')) {
    			console.log('중복 레이어')
    			$('.modal-container').remove()
    		}
    	} else {
	    	var options = {
	    			url: '/popup/menuSearchPopup.do',
	                width: 900,
	                height: 450,
	                closeCallback: closeCallback,
	                title: '메뉴검색',
	                data: data,
	                resizable: true,
	                visible: false
	    	}

	    	var $dialog = KKPC.modalDialog(options)

	    	function closeCallback($dialog) {
	            if ($dialog.data('data') != null) {
	         	   if (typeof selectCallback === 'function') {
	         		   selectCallback($dialog.data('data'))
	         	   }
	            }
	        }
    	}
  }

  /*
     * 이슈리스트 검색팝업
     */
  /* this.openIssueListSearchPopup = function(data, selectCallback){
    	var options = {
	                url: '/popup/businessIssuePopup.do',
	                width: 1050,
	                height: 800,
	                minHeight: 300,
	                closeCallback: closeCallback,
	                title: '이슈리스트 검색',
	                data: data,
	                resizable: true
	            };
    	var $dialog = KKPC.modalDialog(options);
    	function closeCallback($dialog) {
           if ($dialog.data('data') != null) {
        	   if(typeof selectCallback == 'function'){
        		   selectCallback($dialog.data('data'));
        	   }
           }
        }
    }; */

  // 제품검색팝업
  this.openGoodsSearchPopup = function(data, selectCallback) {
    	// button event 가 중복 호출 될 경우 ajax의 결과값이 return 받기전(modal close 되기전)에
    	// 또 다시 호출되어 중복으로 레이어가 띄어지는 경우 발생
    	// 기존에 존재한다면 팝업을 호출하지 않음.(엔터키를 쭉 누를 경우)
    	if ($('.modal-container').length > 0) {
    		if ($('.modal-container').hasClass('popup')) {
    			console.log('중복 레이어')
    			$('.modal-container').remove()
    		}
    	} else {
      var options = {
	                url: '/popup/goodsSearchPopup.do',
	                width: 1320,
	                height: 450,
	                closeCallback: closeCallback,
	                title: '제품검색',
	               	data: data,
	                resizable: true,
	                visible: false
	            }
		   var $dialog = KKPC.modalDialog(options)
		   function closeCallback($dialog) {
	           if ($dialog.data('data') != null) {
	        	   if (typeof selectCallback === 'function') {
	        		   selectCallback($dialog.data('data'))
	        	   }
	           }
	       }
    	}
	 }

	 // 상품검색팝업
	 this.openProductSearchPopup = function(data, selectCallback) {
    	// button event 가 중복 호출 될 경우 ajax의 결과값이 return 받기전(modal close 되기전)에
    	// 또 다시 호출되어 중복으로 레이어가 띄어지는 경우 발생
    	// 기존에 존재한다면 팝업을 호출하지 않음.(엔터키를 쭉 누를 경우)
    	if ($('.modal-container').length > 0) {
    		if ($('.modal-container').hasClass('popup')) {
    			console.log('중복 레이어')
    			$('.modal-container').remove()
    		}
    	} else {
      var options = {
	                url: '/popup/productSearchPopup.do',
	                width: 1320,
	                height: 450,
	                closeCallback: closeCallback,
	                title: '상품검색',
	               	data: data,
	                resizable: true,
	                visible: false
	            }
		   var $dialog = KKPC.modalDialog(options)
		   function closeCallback($dialog) {
	           if ($dialog.data('data') != null) {
	        	   if (typeof selectCallback === 'function') {
	        		   selectCallback($dialog.data('data'))
	        	   }
	           }
	       }
	    }
	 }

  // 예상분석서목록 검색팝업
  this.openProfitAnalysisPopup = function(data, selectCallback) {
    	var options = {
    			  	url: '/popup/profitAnalysisSearchPopup.do',
	                width: 1300,
	                height: 625,
	                closeCallback: closeCallback,
	                title: '예상손익분석서 검색',
	               	data: data,
	               	resizable: true,
	                visible: false
	            }
    	var $dialog = KKPC.modalDialog(options)
    	function closeCallback($dialog) {
      if ($dialog.data('data') != null) {
        	   if (typeof selectCallback === 'function') {
        		   selectCallback($dialog.data('data'))
        	   }
      }
    }
  }

  // 예상실적 상세팝업
  this.estiBrslListPopupView = function($selectItem, $searchElement, pageType) {
    var param = $searchElement.getObject()
    	var key = typeof $selectItem.closest('tr').find('[brslDstCd]').attr('brslDstCd') === 'undefined' ? $selectItem.closest('tr').attr('brslDstCd') : $selectItem.closest('tr').find('[brslDstCd]').attr('brslDstCd')
    var deptNm = $selectItem.parent().attr('deptNm')
    var deptId = $selectItem.parent().attr('deptId')
    var empId = $selectItem.parent().attr('empId')
    var empNm = $selectItem.parent().attr('empNm')
    var bsnsClsfCd = $selectItem.parent().attr('bsnsClsfCd')
    var bsnsClsfNm = $selectItem.parent().attr('bsnsClsfNm')
    var prodDstCd = $selectItem.closest('tr').attr('prodDstCd')
    var prodDstNm = $selectItem.closest('tr').attr('prodDstNm')

    if (key == 'A' || key == 'B' || key == 'C') {
      if (typeof $selectItem.attr('stdMonth') !== 'undefined') {
        // 실적관련 화면
        if ($selectItem.attr('stdMonth') == 'yrly') {
          param.critMon = '1'
          param.rsdnEndMon = '12'
        } else if ($selectItem.attr('stdMonth') == 'std') {
          param.critMon = parseInt(param.critMon)
          param.rsdnEndMon = parseInt(param.critMon)
        } else if ($selectItem.attr('stdMonth') == 'acml') {
          param.rsdnEndMon = parseInt(param.critMon)
          param.critMon = '1'
        } else if ($selectItem.attr('stdMonth') == 'rsdn') {
          if ($selectItem.attr('orgTypeCd') == 'TA') {
            // param.critMon = parseInt(param.critMon) + 1;
            param.critMon = parseInt(param.rsdnStartMon)
          } else {
            param.critMon = parseInt('01')
          }
          param.rsdnEndMon = param.rsdnEndMon
        }
      } else {
        // 사업목표관련 화면
        empId = $selectItem.parent().find('td[empId]').attr('empId')
        empNm = $selectItem.parent().find('td[empId]').text()
        if (typeof deptId === 'undefined') {
          if ($selectItem.parent().find('td[deptId]').length > 0) {
            deptId = $selectItem.parent().find('td[deptId]').attr('deptId')
            deptNm = $selectItem.parent().find('td[deptId]').text()
          } else {
            deptId = $selectItem.parent().find('td').attr('data-deptid')
            deptNm = $selectItem.parent().find('td').attr('data-deptnm')
          }
        }
        var month = $selectItem.attr('data-month')
        var dataType = $selectItem.parent().attr('data-type')
        param.critYear = param.year
        // 예상 종류가 unsold/ sold/ sold+unsold > FA로 통일
        if (param.bsnsRslDtlDstCd.substr(1) == 'S' || param.bsnsRslDtlDstCd.substr(1) == 'U') {
          $selectItem.attr('orgTypeCd', 'FA')
        } else {
          $selectItem.attr('orgTypeCd', param.bsnsRslDtlDstCd.substr(1) + 'A')
        }

        if (month == 'year') {
          param.critMon = '01'
          param.rsdnEndMon = '12'
          param.fcstYam = param.year + '01'
          param.fromDate = param.year + '01'
          param.toDate = param.year + '12'
        } else {
          param.critMon = month
          param.rsdnEndMon = month
          param.fcstYam = param.year + month
          param.fromDate = param.year + month
          param.toDate = param.year + month
        }
        if (deptNm == '소계' || deptNm == '합계') {
          deptNm = $selectItem.parent().find('td[deptId]').attr('deptNm')
        }

        if (dataType == 'allSum') {
          deptId = $searchElement.find('[name="slsDeptId"]').val() //
          deptNm = '전체'
          empId = ''
          empNm = '전체'
        } else if ($selectItem.parent().find('[' + dataType + ']').length != 0) {
          deptId = $selectItem.parent().find('[' + dataType + ']').attr(dataType)
          deptNm = $selectItem.parent().find('[' + dataType + ']').attr('data-name')
          if (empNm == '') { empId = ''; empNm = '전체' }
        }
        if (bsnsClsfCd == 'All') {
          bsnsClsfNm = '전체'
          bsnsClsfCd = ''
        }
        if (prodDstCd == 'monthSum') {
          prodDstNm = '전체'
          prodDstCd = ''
        }
      }

      param.fromDate = param.critYear + param.critMon.toString().padLeft(2, '0')
      param.toDate = param.critYear + param.rsdnEndMon.toString().padLeft(2, '0')
      param.brslDstCd = key
      param.deptNm = deptNm
      param.fcstYam = param.critYear + param.critMon.toString().padLeft(2, '0')
      if (typeof empId !== 'undefined') {
        param.empNm = empNm
        if (empId != '') {
          param.slsEmpId = empId
        }
      }
      if (typeof bsnsClsfCd !== 'undefined') {
        param.bsnsClsfCd = bsnsClsfCd
        param.bsnsClsfNm = bsnsClsfNm
      }
      if (typeof prodDstCd !== 'undefined') {
        param.prodDstNm = prodDstNm
        if (prodDstCd != '') {
          param.prodDstCd = prodDstCd
        }
      }

      if (deptId != null && deptId != '') {
        param.slsDeptId = deptId
      } else if (param.deptId != null && param.deptId != '') {
        param.slsDeptId = param.deptId
      } else {
        param.slsDeptId = null
      }
      param.orgTypeCd = $selectItem.attr('orgTypeCd')
      param.pageType = pageType

      if (key == 'A') {
        param.title = 'iBiz 수주 예상/실적 리스트'
      } else if (key == 'B') {
        param.title = 'iBiz 매출 예상/실적 리스트'
      } else {
        param.title = 'iBiz 매입 예상/실적 리스트'
      }
      if (typeof popupOpener === 'undefined' || popupOpener.closed) {
        popupOpener = window.open('http://' + location.host + '/popup/estiBrslListPopup.do?' + encodeURI($(param).convertQueryString().slice(0, -1)), 'salesDeptReuslt', 'location=no , toolbar=no, scrollbars=yes, resizable=yes, width=1280px, height=720px')
      } else {
        popupOpener.open('http://' + location.host + '/popup/estiBrslListPopup.do?' + encodeURI($(param).convertQueryString().slice(0, -1)), 'salesDeptReuslt', 'location=no , toolbar=no, scrollbars=yes, resizable=yes, width=1280px, height=720px')
      }
    }
  }

  this.cmprAnlyListPopupView = function($selectItem, $searchElement, pageType) {
    var param = $searchElement.getObject()
    	var key = typeof $selectItem.closest('tr').find('[brslDstCd]').attr('brslDstCd') === 'undefined' ? $selectItem.closest('tr').attr('brslDstCd') : $selectItem.closest('tr').find('[brslDstCd]').attr('brslDstCd')
    var deptNm = $selectItem.parent().attr('deptNm')
    var deptId = $selectItem.parent().attr('deptId')
    var bsnsClsfCd = $selectItem.parent().attr('bsnsClsfCd')
    var bsnsClsfNm = $selectItem.parent().attr('bsnsClsfNm')
    var prodDstCd = $selectItem.closest('tr').attr('prodDstCd')
    var prodDstNm = $selectItem.closest('tr').attr('prodDstNm')
    var godsClsfCd = $selectItem.closest('tr').attr('godsClsfCd')
    var godsClsfNm = $selectItem.closest('tr').attr('godsClsfNm')

    if (key == 'A' || key == 'B' || key == 'C') {
      if (typeof $selectItem.attr('stdMonth') !== 'undefined') {
        if ($selectItem.attr('data-type') == 'sum') { // 소계 클릭
          param.critMon = '1'
          param.rsdnEndMon = '12'
        } else if (param.acmlYN == 'Y') { // 누적된 기준월
          param.critMon = '1'
          param.rsdnEndMon = parseInt($selectItem.attr('data-month'))
        } else if (param.acmlYN == 'N') { // 기준월
          param.critMon = parseInt($selectItem.attr('data-month'))
          param.rsdnEndMon = parseInt($selectItem.attr('data-month'))
        }
      } else {
        // 사업목표관련 화면
        empId = $selectItem.parent().find('td[empId]').attr('empId')
        empNm = $selectItem.parent().find('td[empId]').text()
        deptId = typeof deptId === 'undefined' ? $searchElement.find('[name=deptId] option:selected').val() : deptId
        deptNm = typeof deptNm === 'undefined' ? $searchElement.find('[name=deptId] option:selected').text() : deptNm
        var month = $selectItem.attr('data-month')
        var dataType = $selectItem.parent().attr('data-type')
        param.critYear = $selectItem.parent().attr('critYear')
        // 예상 종류가 unsold/ sold/ sold+unsold > FA로 통일

        if ($selectItem.attr('bplnClsfCd') == 'S' || $selectItem.attr('bplnClsfCd') == 'U') {
          $selectItem.attr('orgTypeCd', 'FA')
        } else {
          $selectItem.attr('orgTypeCd', $selectItem.attr('bplnClsfCd') + 'A')
        }

        if ($selectItem.attr('data-type') == 'sum') {
          param.critMon = '01'
          param.rsdnEndMon = '12'
          param.fcstYam = param.critYear + '01'
          param.fromDate = param.critYear + '01'
          param.toDate = param.critYear + '12'
        } else if (param.acmlYN == 'Y') { // 누적된 기준월
          param.critMon = '01'
          param.rsdnEndMon = month
          param.fcstYam = param.critYear + '01'
          param.fromDate = param.critYear + '01'
          param.toDate = param.critYear + month
        } else if (param.acmlYN == 'N') { // 기준월
          param.critMon = month
          param.rsdnEndMon = month
          param.fcstYam = param.critYear + month
          param.fromDate = param.critYear + month
          param.toDate = param.critYear + month
        }
        if (deptNm == '소계' || deptNm == '합계') {
          deptNm = $searchElement.find('[name=deptId] option:selected').text()
        }

        if (dataType == 'allSum') {
          deptId = $searchElement.find('[name=deptId] option:selected').val() //
          deptNm = '전체'
          empId = ''
          empNm = '전체'
        } else if ($selectItem.parent().find('[' + dataType + ']').length != 0) {
          deptId = $selectItem.parent().find('[' + dataType + ']').attr(dataType)
          deptNm = $selectItem.parent().find('[' + dataType + ']').attr('data-name')
          if (empNm == '') { empId = ''; empNm = '전체' }
        }
        if (bsnsClsfCd == 'All') {
          bsnsClsfNm = '전체'
          bsnsClsfCd = ''
        }
        if (prodDstCd == 'monthSum') {
          prodDstNm = '전체'
          prodDstCd = ''
        }
      }

      param.fromDate = param.critYear + param.critMon.toString().padLeft(2, '0')
      param.toDate = param.critYear + param.rsdnEndMon.toString().padLeft(2, '0')
      param.brslDstCd = key
      param.deptNm = deptNm
      param.fcstYam = param.critYear + param.critMon.toString().padLeft(2, '0')
      if (typeof empId !== 'undefined') {
        param.empNm = empNm
        if (empId != '') {
          param.slsEmpId = empId
        }
      }
      if (typeof bsnsClsfCd !== 'undefined') {
        param.bsnsClsfCd = bsnsClsfCd
        param.bsnsClsfNm = bsnsClsfNm
      }
      if (typeof prodDstCd !== 'undefined') {
        param.prodDstNm = prodDstNm
        if (prodDstCd != '') {
          param.prodDstCd = prodDstCd
        }
      }
      if (typeof godsClsfCd !== 'undefined') {
        param.godsClsfNm = godsClsfNm
        if (godsClsfCd != '') {
          param.godsClsfCd = godsClsfCd
        }
      }

      if (deptId != null && deptId != '') {
        param.slsDeptId = deptId
      } else if (param.deptId != null && param.deptId != '') {
        param.slsDeptId = param.deptId
      } else {
        param.slsDeptId = null
      }
      param.orgTypeCd = $selectItem.attr('orgTypeCd')
      param.pageType = pageType

      if (key == 'A') {
        param.title = 'iBiz 수주 예상/실적 리스트'
      } else if (key == 'B') {
        param.title = 'iBiz 매출 예상/실적 리스트'
      } else {
        param.title = 'iBiz 매입 예상/실적 리스트'
      }
      if (typeof popupOpener === 'undefined' || popupOpener.closed) {
        popupOpener = window.open('http://' + location.host + '/popup/estiBrslListPopup.do?' + encodeURI($(param).convertQueryString().slice(0, -1)), 'salesDeptReuslt', 'location=no , toolbar=no, scrollbars=yes, resizable=yes, width=1280px, height=720px')
      } else {
        popupOpener.open('http://' + location.host + '/popup/estiBrslListPopup.do?' + encodeURI($(param).convertQueryString().slice(0, -1)), 'salesDeptReuslt', 'location=no , toolbar=no, scrollbars=yes, resizable=yes, width=1280px, height=720px')
      }
    }
  }

  // $options = {
  //	 'class': 'name', // class 명 설정
  //	 'style': 'styles', // style을 직접 적용
  //	 'dataName': 'name', // 바인딩 되어야할 코드명
  //	 'dataValue': 'name', // 바인딩 되어야할 코드값
  //	 'allMessage': 'message',  // '--전체--' , '--선택--' 등 default로  보여줄 메시지명 설정  ( 메시지명을 표현하지 않을 경우에는 옵션값 명시하지않음. )
  //	 'selectedValue': 'selectedValue', // 바인딩 후 default로 선택되어야하는 값 설정
  //	 'change' : function(e){}, // 이벤트
  //	 'attr': [{'dataName':dataName,'dataValue':dataValue},{'dataName':dataName,'dataValue':dataValue}] // 추가 attribute 정보 설정
  //	'filter': [{'name':'name','value':'value','operator':'=='},{'logic':'&&','name':'name','value':'value','operator':'=='}], // 필터조건이 있는 경우 설정
  //   'useYN' : 'N' // 사용여부를 체크해야하는 경우 설정(옵션을 정의하지 않으면 default로 Y로 필터링함)
  //	}
  this.filterComboBox = function($target, params, $options) {
    $target.empty()
    var filterStr = true
    var obj = {
      'class': '',
      'style': ''
    }
    $options = $.extend({}, obj, $options)
    $target.attr('class', $options['class'])
    $target.attr('style', $options['style'] /* + ';text-align-last:center;' */)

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

    // 추가
    if (typeof $options.useYN !== 'undefined' || $options.useYN == 'N') {
      params.useYN = 'N'
    } else {
      params.useYN = 'Y'
    }

    if (typeof $options.url === 'string' && typeof $options.url !== 'undefined' && $options.url != '') {
      return KKPC.callAjax($options.url, 'post', params, true, function (response) {
        if (response.IsSucceed) {
          $target.empty()
          //					console.log(response);
          if (typeof $options.allMessage === 'string' && typeof $options.allMessage !== 'undefined' && $options.allMessage != '') {
            if ($options.allMessage.indexOf('-') > -1) {
              $options.allMessage = $options.allMessage.replace(/-/g, '')
            }
            $target.append('<option value="" class="txt-deep-blue" >' + $options.allMessage + '</option>')
            $target.addClass('txt-deep-blue')
          }
          if (response.Data != null) {
            //						console.log(response.Data)
	    				for (var i = 0; i < response.Data.length; i++) {
	    					var data = response.Data[i]
	    					if (eval(filterStr)) {
	    						// 추가
	    						if (typeof $options.useYN !== 'undefined' || $options.useYN == 'N') {
	    							if (response.Data[i].useYN == 'N') {
	    								$selectOption = $('<option value="' + response.Data[i][$options.dataValue] + '" style="color:black"  disabled>' + response.Data[i][$options.dataName] + '</option>')
	    							} else {
	    								$selectOption = $('<option value="' + response.Data[i][$options.dataValue] + '" style="color:black" >' + response.Data[i][$options.dataName] + '</option>')
	    							}
	    						} else {
	    							$selectOption = $('<option value="' + response.Data[i][$options.dataValue] + '" style="color:black" >' + response.Data[i][$options.dataName] + '</option>')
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
      return KKPC.dummyDeferred()
    }
  }
  /*
     * 세션 정보 업데이트
     * 세션정보를 다시 담기위한 용도
     */
  this.updateSession = function(myInterval) {
    	return KKPC.callAjax('/account/updateSessionAjax.do', 'post', {}, true, function (response) {
    		if (response.IsSucceed) {
    		} else {
    			clearInterval(myInterval)
    		}
    	})
  }

  this.dispatcherMenu = function(param) {
    var $form = $('<form>', { 'action': '/menu/dispatcherMenu.do', 'method': 'post' })
    var $hidden = $('<input>', { 'type': 'hidden', 'value': param.url, 'name': 'requestUrl' })
    var $hidden1 = $('<input>', { 'type': 'hidden', 'value': param.currentSysMenuId, 'name': 'currentSysMenuId' })
    $form.append($hidden)
    $form.append($hidden1)
    $(document.body).append($form)
    $form.submit()
  }

  // location 이동시 form 에 태워서 이동
  // RSMS 내에 모든 페이지이동은 해당 함수를 사용한다.
  this.frmLocationHref = function(url, param) {
    var $form = $('<form>', { 'action': url, 'method': 'post', 'name': 'frmLocationForm' })
    var urlParam = url.queryStringToJSON()

    for (var i = 0; i < Object.keys(param).length; i++) {
      var data = param[Object.keys(param)[i]]
      if (urlParam != null) {
        // url로 파라미터 중복 전달시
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

  // 검색조건유지를 위해 object를 감쌀때 사용.
  // 해당 함수를 쓰기 전에 관련 VO 객체에는 XXXSearchId, dispatchPageName, pageNumber, pageSize 있어야함.
  // ID 검색이 없는 UI인 경우 XXXSearchId는 불필요함..
  this.getObjectForSearch = function($tgtContainer) {
    var targetObj = $tgtContainer.getObject()
    var currentPageName = window.location.pathname.substring(window.location.pathname.lastIndexOf('/'), window.location.pathname.length)
    var tempObj = {
      dispatchPageName: currentPageName
    }

    for (var i = 0; i < Object.keys(targetObj).length; i++) {
      // id로 직접 검색하게 될경우 XXXSearchId 형태의 item을 추가하여 object를 재구성한다.
      if (Object.keys(targetObj)[i].indexOf('Id') > -1) {
        // var searchId = 'search'+ KKPC.capitalize(Object.keys(dataObj)[i]);
        var prefix = Object.keys(targetObj)[i].substring(0, Object.keys(targetObj)[i].indexOf('Id'))
        var suffix = 'Id'
        var searchId = prefix + 'Search' + suffix
        tempObj[searchId] = targetObj[Object.keys(targetObj)[i]]
      }
    }

    return $.extend(targetObj, tempObj)
  }

  // 전달받은 검색조건을 검색조건에 바인딩할때 사용.
  this.bindObjectForSearch = function($tgtContainer, dataObj) {
    if (!dataObj.hasOwnProperty('pageNumber')) {
      dataObj.pageNumber = '1'
    }

    // searchId 에 해당하는 부분 본래 ID로 치환작업
    for (var i = 0; i < Object.keys(dataObj).length; i++) {
      // id를 직접 겁색하지 않은 경우
      if (Object.keys(dataObj)[i].indexOf('Id') > -1) {
        // var searchId = 'search'+ KKPC.capitalize(Object.keys(dataObj)[i]);
        var prefix = Object.keys(dataObj)[i].substring(0, Object.keys(dataObj)[i].indexOf('Id'))
        var suffix = 'Id'
        var searchId = prefix + 'Search' + suffix

        if (dataObj[searchId] == '') {
          dataObj[Object.keys(dataObj)[i]] = ''
        }
      }
      // XXXSearchId 형태의 item을 본래의 id 값으로 치환하여 object를 재구성한다.
      if (Object.keys(dataObj)[i].indexOf('Search') > -1 && dataObj[Object.keys(dataObj)[i]] != '') {
				 // var orinName = Object.keys(dataObj)[i].substring(Object.keys(dataObj)[i].indexOf('Search'),Object.keys(dataObj)[i].length);
        var prefix = Object.keys(dataObj)[i].slice(Object.keys(dataObj)[i].indexOf('Search'))
        var orinName = prefix + 'Id'
        orinName = orinName.charAt(0).toLowerCase() + orinName.slice(1)
        dataObj[orinName] = dataObj[Object.keys(dataObj)[i]]
      }
    }
    KKPC.bindObjectData(dataObj, { $parent: $tgtContainer })
  }

  // 검색조건 중 ID로 검색하는 경우 우선순위가 있어야 하며 포함된 경우
  this.getPriorityOption = function($target, arrayPriority, addArray) {
    var returnObj = $target.getObject()
    var addObj = {}
    var defaultObj = {
      pageNumber: returnObj['pageNumber'],
      pageSize: returnObj['pageSize'],
      dispatchPageName: (typeof returnObj['dispatchPageName'] !== 'undefined' ? returnObj['dispatchPageName'] : '')
    }

    // ID 우선순위를 제외한 기타 검색옵션중 넘겨야할 대상이 있는지 체크 후  obj 에 추가
    if (addArray != null) {
      if (addArray.length > 0) {
        for (var i = 0; i < addArray.length; i++) {
          addObj[addArray[i]] = returnObj[addArray[i]]
        }
      }
    }

    // ID 우선순위 조건검색 순으로 returnObj 재구성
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

  // 새창을 띄울때 사용
  // wink 결재서식을 띄우기 위함
  this.windowWinkOpen = function(param, winkUrl, windowNm) {
    var options = {
      'location': 'no',
      'toolbar': 'no',
      'scrollbars': 'yes',
      'resizable': 'yes',
      'width': '1150px',
      'height': '940px'
    }

    var optionsStringify = JSON.stringify(options).replace(/:/g, '=').replace(/"/g, '').replace('{', '').replace('}', '')
    var paramStringify = JSON.stringify(param).replace(/:/g, '=').replace(/"/g, '').replace('{', '').replace('}', '').replaceAll(',', '&')
    var callUrl = winkUrl + '?' + paramStringify
    console.log(callUrl)
    return window.open(callUrl, 'windowNm', optionsStringify)
  }

  // wink 파라미터 호출시 body영역은 html형태로 보내줘야함.
  this.getHtmlForWink = function(type, $container, obj) {
    var html = ''
    // 인감신청서양식
    if (type.name == 'RSMS' && type.dstCd == 'REQ') {
      // rsReqHtml.getHtmlForWink(obj);
      html = rsReqHtml.getHtmlForWink(obj)
    }
    return html
  }

  // 새창을 띄울때 사용
  // 기본적으로 post방식으로 윈도우 팝업을 호출하는 식
  // 프린트용으로 호출시에는 $target의 data-print 가 formPrint 여야 한다
  this.windowOpen = function($target, param, options) {
    var options = options
    for (var i = 0; i < Object.keys(param).length; i++) {
      var data = param[Object.keys(param)[i]]
      $target.append($('<input>', { 'type': 'hidden', 'value': data, 'name': Object.keys(param)[i] }))
    }
    $target.append($('<input>', { 'type': 'hidden', 'value': 'Y', 'name': 'winPopupCd' }))
    if ($target.attr('data-print') == 'formPrint') {
      $target.append($('<input>', { 'type': 'hidden', 'value': 'Y', 'name': 'winPrintCd' }))
    }
    $(document.body).append($target)

    if (typeof options === 'undefined' || options == '') {
      options = {
        'location': 'no',
        'toolbar': 'no',
        'scrollbars': 'yes',
        'resizable': 'yes',
        'width': '1280px',
        'height': '720px'
      }
    }

    // 팝업별 사이즈 조정
    var url = $target.attr('action')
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

    // 팝업 위치 screen center
    var top = window.outerHeight / 2 + window.screenY - (options.height.replace(/px/, '') / 2)
	    var left = window.outerWidth / 2 + window.screenX - (options.width.replace(/px/, '') / 2)

	    options.top = top
	    options.left = left

    var optionsStringify = JSON.stringify(options).replace(/:/g, '=').replace(/"/g, '').replace('{', '').replace('}', '')

    if (typeof popupOpener === 'undefined' || popupOpener.closed) {
      popupOpener = window.open('', $target.attr('target'), optionsStringify)
    } else {
      if (popupOpener.name != $target.attr('target')) {
        // 동일한 이름의 팝업 호출이 아닌 경우 새롭게 생성
        popupOpener = window.open('', $target.attr('target'), optionsStringify)
      } else {
        // 동일한 이름의 팝업이 있다면 해당 팝업 내용 갱신
        popupOpener.open('', $target.attr('target'), optionsStringify)
      }
    }
    /* $.ajax({
			url: url,
			method: 'post',
			success: function(response){
				if(popupOpener){
					//popupOpener.location.href =
				}
			}
		}); */
    $target.submit()
  }

  // 엑셀 다운로드 post 방식 처리
  this.excelDownloadPost = function(url, param) {
    var $form = $('<form>', { 'action': url, 'method': 'post', 'name': 'excelDownloadForm', 'enctype': 'multipart/form-data' })

    for (var i = 0; i < Object.keys(param).length; i++) {
      var data = param[Object.keys(param)[i]]
      $form.append($('<input>', { 'type': 'hidden', 'value': data, 'name': Object.keys(param)[i] }))
    }

    $(document.body).append($form)
    $form.submit()
  }

  this.uploadSingleFile = function ($selector, formData, acceptFileType, fileSize, callback) {
    KKPC.uploadSingleFile($selector, '/file/uploadAjax.do', formData, acceptFileType, fileSize, callback)
  }
  this.getfileList = function(attcId, appendSelector) {
    if (typeof appendSelector === 'undefined' || appendSelector == null || appendSelector == '') {
      document.fileListTarget = $('#fileList')
    } else {
      document.fileListTarget = $(appendSelector)
    }
    return KKPC.callAjax('/file/getFileListAjax.do', 'post', { fileAttcId: attcId }, false, function(response) {
   	 	    if (response.IsSucceed) {
   	 	       var files = new Array()
   	 	       document.fileListTarget.empty()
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
            		var CheckDelete = document.fileListTarget.attr('data-delete')
            		if (CheckDelete == 'false') {
            			$div.append($deleteFilebtn)
            		}
            		$div.append($hiddenField)

            		document.fileListTarget.append($div)
        }
      }
   	 	})
  }
  /*
     * 페이지의 사용자그룹리스트 조회
     * 해당 함수를 호출하기 위해서는 페이지단에서 아래와 같이 받아서 파라미터로 넘겨야함.
     * var pageUserGrpList = JSON.parse('${pageUserGrpList}');
     * 반환값은 페이지에 해당하는 사용자그룹리스트가 반환된다.
     */
  this.pageUserGrpList = function(pageRoleList) {
    var pageRoleIds = ''
    if (pageRoleList.length > 0) {
      for (var i = 0; i < pageRoleList.length; i++) {
        pageRoleIds += pageRoleList[i].roleId + ','
      }
      pageRoleIds = pageRoleIds.substring(0, pageRoleIds.length - 1)
    }
    return pageRoleIds
  }

  /*
     * 권한체크 용도
     * 해당 함수를 호출하기 위해서는 페이지단에서 아래와 같이 받아서 파라미터로 넘겨야함.
     * var pageRoleIds = RSMS.pageUserGrpList(pageUserGrpList);
		var param ={
				'userGrpCds' : RSMS.pageUserGrpList(pageUserGrpList),  // 페이지별 권한체크가 아닌경우 필요한 사용자그룹코드를 적어도 됨.
				'deptIds':  response.Data.slsDeptId,				// 부서체크시 해당 데이터에 값 넣음.
				'empIds': null										// 권한이 있는 부서 소속인지 확인이 필요한 경우 값 넣음.
		};
     * 반환값은 boolean
     * RSMS.isAuthCheck(param).done(function(response){
		  var isModifyAuth = response.Data;
		});
     */
  this.isAuthCheck = function(param) {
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
      /* // GN (일반사용자)일 경우  all pass
			if(param.userGrpCds.indexOf("GN") > -1){
				var deferred = $.Deferred();
				var response ={data:true};
				return  deferred.resolve(response);
			} */
    }
    // 부서와 사람을 동시 체크시..
    if (checkType == 'A') {
      return KKPC.callAjax('/account/isAuthCheckDeptAjax.do', 'post', param, false, function(response) {
        if (response.IsSucceed) {
          // 부서체크시 false 이면 임직원 체크
          if (response.Data != true) {
            KKPC.callAjax('/account/isAuthCheckDeptAjax.do', 'post', param, false, function(response) {
              if (response.IsSucceed) {
              }
            })
          }
        }
      })
    } else {
      return KKPC.callAjax(url, 'post', param, false, function(response) {
        if (response.IsSucceed) {
        }
      })
    }
  }

  /*
     * 금액 한글로 변환
     * 해당 함수에 금액 넣어주면 한글로 변환된다
     */
  this.amtKor = function() {
	    var args = arguments
	    var arrDigit1 = Array('', '일', '이', '삼', '사', '오', '육', '칠', '팔', '구')
	    var arrDigit3 = Array('', '십', '백', '천')
	    var arrDigit4 = Array('', '만', '억', '조', '경', '해', '자', '양', '구', '간', '정', '재', '극')
	    var digitIdx = 0 // 자릿수
	    var digit4Idx = 0 // arrDigit4의 index
	    var digit4Rest = 0 // 4로 나눈 나머지
	    var digit4Used = false // arrDigit4 사용여부

	    var rslt = '' // 결과

	    amt = args[0]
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

  // 자리수 처리
  this.integerRound = function(num, roundNum) {
    var tempNum = num * Math.pow(10, roundNum)
    // 가공된 숫자를 반올림
    var roundTempNum = Math.round(tempNum)
    // 역순으로 다시 가공
    var result = roundTempNum / Math.pow(10, roundNum)
    return result
  }

  // input 데이터화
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

  // 데이터 어트리뷰트 삭제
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

  // 데이터 입력
  this.setDataValue = function($target, value, options) {
    var key = ''
    if (typeof $target === 'undefined') {
      return
    }
    // if(typeof option == 'undefined'){
    // if(typeof option.key == 'undefined'){
    if ($target.attr('name') != 'undefined') {
      if (typeof $target.attr('name') !== 'undefined') {
        key = $target.attr('name').toLowerCase()
      }
    }
    // }
    // }else{
    //	debugger;
    // }
    $target.attr('data-' + key, value)
    if (value == 0 && typeof key !== 'undefined') {
      /* if(key.toLowerCase().indexOf("rt") > -1){
				var nvlOption = $target.attr('data-nvl');
				if(nvlOption != 'undefined' && nvlOption =='false' ){
					value = '';
				}else{
					value = 0;
				}
			}else if(value == 0){
				value = '';
			} */
      value = ''
    } else if (value == 0) {
      value = ''
    }
    if ($target.is('span, td')) {
      var unitCode = $target.attr('data-unitcode')

      if (unitCode == 'amt') {
        var valueView = null
        if (typeof $target.attr('data-round') !== 'undefined') {
          valueView = this.integerRound(value, $target.attr('data-round'))
        }

        if (valueView != null && $target.attr('data-nvl') != 'false') {
          $target.text(isNaN(valueView) ? 0 : KKPC.numberWithComma(valueView))
        } else {
          $target.text(isNaN(value) ? 0 : KKPC.numberWithComma(value))
        }
      } else {
        if (typeof unitCode === 'undefined') {
          unitCode = ''
        }
        if ($.isNumeric(value)) {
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

    //  값이 마이너스면 txt-red 클래스 추가( default )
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

  // 데이터 반환
  // if( 0 == "")은 true임으로 .toString() 처리 해둠
  this.returnDataValue = function($target, key) {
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

  // 합계 처리 함수
  this.tableSumCalc = function($target, namingGroup, metaDataSum) {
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
      var $target = $($elements[i])
      if ($target.is('tr')) {
        $target = $($elements[i]).find('[name="' + namingGroup + '"]')
      }
      if ($target.is('span, td')) {
        if ($target.text() != '') {
          if (metaDataSum == 'Y') {
            var data = Number($target.attr('data-' + dataName))
          } else {
            var viewData = $target.text()
            var data = Number((viewData.replace(/,/g, '').replace('%', '')))
          }

          if (!isNaN(data)) {
            resultData += data
          }
        }
      } else if ($target.is('input')) {
        if ($target.val() != '') {
          if (metaDataSum == 'Y') {
            resultData += Number($target.attr('data-' + dataName))
          } else {
            var viewData = $target.val()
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

  // 나누기 연산자함수
  // default 값 정의
  // 1)첫번째 피연산자 == 0    빈값 (but 영업할인율과 같이 다른 수식으로 계산을 하는 경우 100% 해야하기 때문에 조건절 추가)
  // 2)두번째 피연산자 == 0 || 두 피연산자의 부호가 다를 경우  n/a
  // 3)둘다 0이면 빈값
  this.dividePercentCalc = function($firstOperand, $secondOperand, roundNum, diffCalc) {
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
    } else if (secondOperandValue == 0 || (KKPC.mathSign(firstOperandValue) != 0 && KKPC.mathSign(secondOperandValue) != 0)) {
      if ((KKPC.mathSign(firstOperandValue) != KKPC.mathSign(secondOperandValue))) {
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

  // 퍼센트값 가공
  // 소수점을 100% 기준으로 산정
  this.convertToPercent = function(value, roundNum) {
    var returnValue = 0
	    if (value <= 1) {
	    	returnValue = value * 100
 			// float 타입이 아닐경우 소수점 적용
      if (!(value && value % 1 !== 0)) {
        returnValue = returnValue.toFixed(roundNum)
      }
 		}
	    return returnValue
  }

  // 날짜 표현식 함수(작성자 포함)
  // ":"(콜론) 사용은 아래가 기본
  // 명칭 + 스페이스 + 콜론 + 스페이스
  // ex) 등록자 : 홍길동 (yyyy-MM-dd HH:mm:ss)
  this.viewDateFormat = function(viewerNm, date, type) {
    var resultFormatDate = ''
    var result = ''
    if (typeof type === 'undefined') {
      type = 's'
    }
    if (viewerNm == null) {
      viewerNm = ''
    }
    if (type == 'd') {
	        // '홍길동 (yyyy-MM-dd)'
      resultFormatDate = date.convertToDate().toString('d')
    } else if (type == 't') {
      // '홍길동 (HH:mm)'
      resultFormatDate = date.convertToDate().toString('t')
    } else if (type == 'g') {
      // '홍길동 (yyyy-MM-dd HH:mm)'
      resultFormatDate = date.convertToDate().toString('g')
    } else if (type == 's') {
      // '홍길동 (yyyy-MM-dd HH:mm:ss)'
      resultFormatDate = date.convertToDate().toString('s')
    } else if (type == 'm') {
      // '홍길동 (yyyy-MM)'
      resultFormatDate = date.convertToDate().toString('m')
    }

    if (resultFormatDate.length > 0) {
      result = viewerNm + ' (' + resultFormatDate + ')'
    } else {
      result = viewerNm
    }

    return result
  }

  // 특정 object key의  default값 지정
  this.objectDefaultData = function(data, key, defaultValue) {
    for (var k = 0; k < Object.keys(data).length; k++) {
      if (Object.keys(data)[k].indexOf(key) > -1) {
        if (data[Object.keys(data)[k]] == 0) {
					 data[Object.keys(data)[k]] = defaultValue
        }
      }
    }
  }

  // 전결규정 체크 및 적용 ( 결재라인 변경 시 호출함수 )
  this.processComposeReglApprovalLine = function() {
    var isCheck = true
    // MA
    if (typeof profitAnalysisMaCreate !== 'undefined' || typeof profitAnalysisMaDetail !== 'undefined') {
      var isSmplDcarLine = false // 전결규정 간소화 변수
      // 계약옵션 확인
      if ($('[name=divProfitAnalysisMaDetail]').find('[name=contractOptions]').find('input').length > 0) {
        isSmplDcarLine = true
        isCheck = false			// 연장계약인 경우 최소결재자 유효성을 체크하지 않는다.
      }
      // 공헌이익률확인
      var sellVersusContributionMarginRt = isNaN($('[name=divProfitAnalysisMaDetail]').find('[name="sellVersusContributionMarginRt"]').attr('data-sellversuscontributionmarginrt')) ? 0 : $('[name=divProfitAnalysisMaDetail]').find('[name="sellVersusContributionMarginRt"]').attr('data-sellversuscontributionmarginrt')
      if (sellVersusContributionMarginRt < 10) {
        isSmplDcarLine = false		// 공헌이익률이 10% 미만인 경우 간소화하지않는다.
      }
      if (!INCLApprovalLine.getAprnLineListValid(isCheck)) {
        return
      }
	    	return MA.createDcarReglLine(isSmplDcarLine).then(function() {
        // 기존 전결규정의 Y를 제거한 결재라인
        var filterApprovalLine = INCLApprovalLine.exceptMdtrYApprovalLine(INCLApprovalLine.getAprnLineList())
	    		return MA.applyComposeReglApprovalLine(filterApprovalLine)
	    	}).catch(() => {})
    } else if (typeof profitAnalysisPnsCreate !== 'undefined' || typeof profitAnalysisPnsDetail !== 'undefined') {
      var isSmplDcarLine = false // 전결규정 간소화 변수
      // 간소화 대상여부 체크
      // 손익변경인 경우 간소화대상인지 확인필요
      if ($container.find('[name=divBeforeProfitAnalysis]').find('[name=befFcstPalId]').val() != '') {
        return compareBeforeProfitAnalysisRslList($container.find('[name=divBeforeProfitAnalysis]').find('[name=befFcstPalId]').val(), bsnsRslSmryList).then(function() {
          isSmplDcarLine = fnProcessComposeReglApprovalLine.isSimpleReglApprovalLine()
          isCheck = false			// 연장계약인 경우 최소결재자 유효성을 체크하지 않는다.
          // PnS
          if (!INCLApprovalLine.getAprnLineListValid(isCheck)) {
            return
          }
          return fnProcessComposeReglApprovalLine.createDcarReglLine(isSmplDcarLine).then(function() {
            // 기존 전결규정의 Y를 제거한 결재라인
            var filterApprovalLine = INCLApprovalLine.exceptMdtrYApprovalLine(INCLApprovalLine.getAprnLineList())
			    		return fnProcessComposeReglApprovalLine.applyComposeReglApprovalLine(filterApprovalLine)
			    	})
        }).catch(() => {})
      } else {
        // PnS
        if (!INCLApprovalLine.getAprnLineListValid(true)) {
          return
        }
        return fnProcessComposeReglApprovalLine.createDcarReglLine().then(function() {
          // 기존 전결규정의 Y를 제거한 결재라인
          var filterApprovalLine = INCLApprovalLine.exceptMdtrYApprovalLine(INCLApprovalLine.getAprnLineList())
		    		return fnProcessComposeReglApprovalLine.applyComposeReglApprovalLine(filterApprovalLine)
		    	}).catch(() => {})
      }
    } else {
      if (!INCLApprovalLine.getAprnLineListValid(true)) {
        return
      }
      RSMS.isCheckDcarRegl = true
      return KKPC.dummyDeferred()
    }
  }

  // 대표자 정보
  this.selectCEOInfo = function() {
    return KKPC.callAjax('/approval/selectCeoEmpInfoAjax.do', 'post', {}, true, function(response) {
      if (response.Data != null) {
        $this.ceoEmpId = response.Data.aprnEmpId
      }
    })
  }

  // object Array index 확인
  this.objectFindIndex = function(arr, name, value) {
    for (var i = 0; i < arr.length; i++) {
		    if (arr[i][name] == value) {
		        return i
		    }
    }
    return -1
  }

  // object Array index 다중값 확인
  // RSMS.objectFindArrIndex(bsnsRslSmryPartList, [{'prodTypeCd': 'SD','godsClsfCd' : 'GT'}]);
  this.objectFindArrIndex = function(arr, compareObj) {
    for (var i = 0; i < arr.length; i++) {
      var booleanArray = []
      // 비교대상의 object data 비교
      for (var k = 0; k < Object.keys(compareObj).length; k++) {
        var key = Object.keys(compareObj)[k]// 비교 key
        var data = compareObj[Object.keys(compareObj)[k]] // 비교값

        if (arr[i][key] == data) {
          booleanArray.push(true)
        }
      }
      // 비교한 결과 and 조건 체크
      if (Object.keys(compareObj).length == booleanArray.length) {
        return i
      }
    }
    return -1
  }

  // 오류페이지로 리다이렉트(오류코드 포함)
  this.returnErrorPage = function(errorType) {
    var errorParameter = ''
    switch (errorType) {
      case 'NP': // HasNotPermission
        errorParameter = 'errorCode=RSMSEC_100'
        break
      case 'NV': // NotValidData
        errorParameter = 'errorCode=RSMSEC_200'
        break
    }
    location.href = '/errors/internalSysError.do?' + errorParameter + '&mode=F'
  }

  // Byte 수 체크 제한
  this.checkByte = function ($container, maxByte) {
	    var str = $container.val()
	    var str_len = str.length

	    var rbyte = 0
	    var rlen = 0
	    var one_char = ''
	    var str2 = ''

	    for (var i = 0; i < str_len; i++) {
	        one_char = str.charAt(i)
	        if (escape(one_char).length > 4) {
	            rbyte += 2 // 한글2Byte
	        } else {
	            rbyte++ // 영문 등 나머지 1Byte
	        }

	        if (rbyte <= maxByte) {
	            rlen = i + 1 // return할 문자열 갯수
	        }
	     }
	     if (rbyte > maxByte) {
			  alert('한글 ' + (maxByte / 2) + '자 / 영문 ' + maxByte + '자를 초과 입력할 수 없습니다.')
			  // alert("메세지는 최대 " + maxByte + "byte를 초과할 수 없습니다.")
			  str2 = str.substr(0, rlen) // 문자열 자르기
			  $container.val(str2)
			  this.checkByte($container, maxByte)
	     } else {
	    	 $container.innerText = rbyte
	     }
  }

  // 다단 화면 설정 함수
  // 다단일때 resizable 시 css 속성 설정 (기본 jquery에서 제공하는 클래스명과 동일하다보니 css가 안먹는 오류가 발생하여 별도 생성)
  this.setMultiContainer = function($divLeftArea, $contentScroll) {
    $divLeftArea.addClass('multiple-container')

    $divLeftArea.resizable({
        	handles: 'e',
        	resize: function(event, ui) {
        		if (typeof $contentScroll !== 'undefined') {
            		// 넓이를 변경할 때마다 내부에 정의된 스크롤의 크기도 함께 변경
    	        	$contentScroll.niceScroll().resize()
        		}
        	}
    })
  }
}
this.RSMS = new CommonClass()

KKPC.setup({
  errorViewType: 'alert', // 'tooltip' 혹은 'alert'
  useClientEncrypt: false, // 클라이언트 암호화를 사용 할 것인가?
  useServerEncrypt: false,
  tooltipTimer: 3000
})

$(function () {
  RSMS.addEventHandler()

  // 현재 페이지 체크박스 처리
  $('body').on('change', ':checkbox', function () {
    if ($(this)[0].checked && $(this).val() == 'N') {
      $(this).val('Y')
    } else if (!$(this)[0].checked && $(this).val() == 'Y') {
      $(this).val('N')
    }
  })

  // 뒤로가기 방지 스크립트
  if (location.href.toLowerCase().indexOf('/default.aspx') > 0) {
    if (history.length > 0) {
      history.pushState(null, null, location.href)
      window.onpopstate = function (event) {
        history.go(1)
      }
    }
  }
  $('body').on('focusin', '.ipt-glass', function() {
    if ($(this).next().attr('type') == 'button' && $(this).next().attr('class').indexOf('btn-glass') > -1 && typeof $(this).attr('data-nonclass') === 'undefined') {
      $(this).next().find('span').css('border-color', '#ff6d76')
      $(this).next().find('span').css('background', 'url(/images/icon/ico_search_focus.png) 50% #fff no-repeat')
    }
  })

  $('tbody').on('focusout', '.ipt-glass', function() {
    	if ($(this).parent().siblings('div').find('.btn-glass').length == 1 && $('.modalContent').length == 0) {
      if ($(this).val() != '' && $(this).closest('td').find('input:hidden').val() == '') {
            	$(this).parent().siblings('div').find('.btn-glass').trigger('click')
      }
    }
  })

  $('body').on('focusout', '.ipt-glass', function() {
    if ($(this).next().attr('type') == 'button' && $(this).next().attr('class').indexOf('btn-glass') > -1) {
      $(this).next().find('span').css('border-color', '#ccc')
      $(this).next().find('span').css('background', 'url(/images/icon/ico_search.png) 50% #fff no-repeat')
      if ($(this).val() != '' && $(this).closest('td').find('input:hidden').val() == '' && $('.modalContent').length == 0) {
            	$(this).next().trigger('click')
      }
    }
  })

  $(this).on('focusin', '.ipt-datepicker', function() {
    if ($(this).next().attr('type') == 'button' && $(this).next().attr('class').indexOf('btn-datepicker') > -1) {
      $(this).next().find('span').css('border-color', '#ff6d76')
      $(this).next().find('span').css('background', 'url(/images/icon/ico_calender_focus.svg) 50% #fff no-repeat')
      $(this).next().find('span').css('background-size', '17px')
    }
  })

  $(this).on('focusout', '.ipt-datepicker', function() {
    if ($(this).next().attr('type') == 'button' && $(this).next().attr('class').indexOf('btn-datepicker') > -1) {
      $(this).next().find('span').css('border-color', '#ccc')
      $(this).next().find('span').css('background', 'url(/images/icon/ico_calendar.svg) 50% #fff no-repeat')
      $(this).next().find('span').css('background-size', '17px')
    }
  })

  $(this).on('focusin', '.ipt-monthpicker', function() {
    if ($(this).next().attr('type') == 'button' && $(this).next().attr('class').indexOf('btn-monthpicker') > -1) {
      $(this).next().find('span').css('border-color', '#ff6d76')
      $(this).next().find('span').css('background', 'url(/images/icon/ico_calender_focus.svg) 50% #fff no-repeat')
      $(this).next().find('span').css('background-size', '17px')
    }
  })

  $(this).on('focusout', '.ipt-monthpicker', function() {
    if ($(this).next().attr('type') == 'button' && $(this).next().attr('class').indexOf('btn-monthpicker') > -1) {
      $(this).next().find('span').css('border-color', '#ccc')
      $(this).next().find('span').css('background', 'url(/images/icon/ico_calendar.svg) 50% #fff no-repeat')
      $(this).next().find('span').css('background-size', '17px')
    }
  })

  $('body').on('change', 'select', function() {
    var currentVal = $(this).val()
	       if (currentVal != '') {
	    	   $(this).removeClass('txt-deep-blue')
	    	   $(this).css('color', 'black')
	       } else {
	    	   $(this).addClass('txt-deep-blue')
	       }
  })

  /*
      // table 형식의 arrow key 입력시 포커싱
      $('tbody').on('keydown','input[type="text"]:not(.ipt-glass)',function(e){
    	 if(e.keyCode == 37 || e.keyCode == 38 || e.keyCode == 39 || e.keyCode == 40 ){ //up / down
    		 var $targetTr = $(this).closest('tr');
    		 var attrNm = $(this).attr('name');
    		 var currIdx = $(this).closest('td').index();

    		 if(e.keyCode == 37){ //left

    		 }else if(e.keyCode == 38){ //up
    			 if($targetTr.prev('tr').length ==1){
    				 //if($targetTr.prev('tr').find('td').eq(currIdx).length == 1 ){
    				 //	 $targetTr.prev('tr').find('td').eq(currIdx).find('input[type="text"]').eq(0).focus();
        			 //}
    				 if($targetTr.prev('tr').find('td').find('[name='+attrNm+']').length == 1 ){
    					 $targetTr.prev('tr').find('td').find('[name='+attrNm+']').focus();
        			 }
        		}
    		 }else if(e.keyCode == 39){ //right

        	 }else if(e.keyCode == 40){ //down
        		if($targetTr.next('tr').length ==1){
	   				//if($targetTr.next('tr').find('td').eq(currIdx).length == 1 ){
	   				//	 $targetTr.next('tr').find('td').eq(currIdx).find('input[type="text"]').eq(0).focus();
	       			//}
	   				if($targetTr.next('tr').find('td').find('[name='+attrNm+']').length == 1 ){
	   					 $targetTr.next('tr').find('td').find('[name='+attrNm+']').focus();
	       			 }
        		}
        	 }
    	 }
      });
      */
});

// hghSelect 구현
// options = {
// 'inputMask' : '9999',
// 'class' : 'AddClass',
// 'listData' : '[{
//			'param1':'11',
//			'param2':'22'
//			},{
//			'param1':'33',
//			'param2':'44'
//			}]',
// 'click' : 'function(target,value){}',
// 'dataName' : 'param1',
// 'dataValue' : 'param2'
// }
// 추가
// $('.box1').hghSelect('add',{'index':0,data :{'name':1988,'value':1988}});
// 삭제
// $('.box1').hghSelect('delete',{'index':0});
(function ($) {
  $.fn.hghSelect = function(options, param) {
    var $this
    function hghSelect(element, options) {
      $this = $(element)
      // 옵션 정립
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
      // 마스크 존재 여부
      if (typeof $.fn.inputmask !== 'function') {
        console.error('inputmask가 필요합니다')
        return
      }
      $this.attr('data-hghselectinput', options.index)
      $input = $('<input>', { 'type': 'text', 'name': options.inputName, 'class': 'hgh-selectInputText' })
      $input.attr('autocomplete', 'off')

      $button = $('<button>', { 'data-hghselectinput': options.index, 'type': 'button', 'class': 'hgh-selectButton', 'html': '<img src="/images/KKPCCommon/select/selectbox_1_icon.png">' })
      // TODO list 옵션을 Class화 할것인가 ? [필]
      $list = $('<div>', { 'data-hghselectinput': options.index, 'class': 'hgh-selectList' })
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

      $button.bind('click', this._listopen)

      if (options.index == 0) {
        $(window).bind('click', this._listClose)
        $(window).bind('resize', this._listClose)
        $(window).bind('mousewheel', this._listClose)
      }
    }

    hghSelect.prototype._add = function(options) {
      if (typeof options.data !== 'undefined') {
        var $list = $this.find('.hgh-selectList')
        $hghSelect = $this.data('hghSelect').options
        var name = options.data[$hghSelect.dataName]
        var value = options.data[$hghSelect.dataValue]
        $div = $('<div>', { 'class': 'hgh-option', 'text': name, 'data-value': value })
        if (typeof options.index !== 'undefined') {
          $div.insertBefore($list.find('.hgh-option').get(options.index))
          $hghSelect.listData.splice(options.index, 0, options.data)
		    	} else {
          $list.append($div)
          $hghSelect.listData.push(options.data)
        }
      }
    }
    hghSelect.prototype._delete = function(options) {
      if (typeof options.index !== 'undefined') {
        var $list = $this.find('.hgh-selectList')
        $hghSelect = $this.data('hghSelect').options
        $($list.find('.hgh-option').get(options.index)).remove()
        $hghSelect.listData.splice(options.index, 1)
      }
    }
    hghSelect.prototype._databind = function(options) {
      if (typeof options['listData'] !== 'undefined') {
        var $list = $this.find('.hgh-selectList')
        $list.empty()
        for (var i = 0; i < options.listData.length; i++) {
          var name = options.listData[i][options.dataName]
          var value = options.listData[i][options.dataValue]
          $div = $('<div>', { 'class': 'hgh-option', 'text': name, 'data-value': value })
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

      $temp.find('.hgh-option').bind('click', function() {
        $hghSelect = $this
        $hghSelectData = $this.data('hghSelect')
        var dataValue = $(this).attr('data-value')
        $hghSelect.find('input').val(dataValue)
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
        $(window).unbind('click', $this.data('hghSelect')._listClose)
      }
      $this.removeData('hghSelect')
    }

    return this.each(function() {
      // 생성
      if (!$.data(this, 'hghSelect')) {
        $.data(this, 'hghSelect', new hghSelect(this, options))
      } else {
        // 이벤트 바인딩
        $hghSelect = $.data(this, 'hghSelect')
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
})(jQuery, window, document)
$.fn.hghSelect.index = 0
