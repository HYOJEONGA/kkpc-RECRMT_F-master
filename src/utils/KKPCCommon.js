var KKPC = {};

//  Extend 함수
(function ($) {
  'use strict'
  $.extend({
    // queryString을 키값쌍인 hash로 변환합니다.
    getUrlVars: function () {
      var vars = []; var hash
      if (window.location.href.indexOf('=') < 0) {
        return vars
      }
      var queryString = window.location.href.slice(window.location.href.indexOf('?') + 1)
      if (KKPC.setup().useClientEncrypt) {
        var key = CryptoJS.enc.Utf8.parse($.cookie('AES_KEY'))
        var iv = CryptoJS.enc.Utf8.parse($.cookie('AES_IV'))
        if (queryString.toLowerCase().indexOf('encryptedrequest=') >= 0) {
          queryString = CryptoJS.AES.decrypt(queryString.slice(queryString.indexOf('=') + 1), key, { iv: iv, padding: CryptoJS.pad.Pkcs7 })
        }
      }
      var hashes = queryString.split('&')
      for (var i = 0; i < hashes.length; i++) {
        hash = hashes[i].split('=')
        hash[0] = hash[0].toLowerCase()
        var hasKey = false
        for (var j = 0; j < vars.length; j++) {
          if (vars[j] == hash[0]) {
            hasKey = true
            break
          }
        }
        if (!hasKey) {
          vars.push(hash[0])
          vars[hash[0]] = hash[1]
        } else {
          var arr = []
          var k
          if (typeof (vars[hash[0]]) === 'string') {
            arr.push(vars[hash[0]])
          } else {
            for (k = 0; k < vars[hash[0]].length; k++) {
              arr.push(vars[hash[0]][k])
            }
          }
          vars[hash[0]] = []
          for (k = 0; k < arr.length; k++) {
            vars[hash[0]].push(arr[k])
          }
          var hasData = false
          for (k = 0; k < vars[hash[0]].length; k++) {
            if (vars[hash[0]][k].toLowerCase() == hash[1].toLowerCase()) {
              hasData = true
              break
            }
          }
          if (!hasData) {
            vars[hash[0]].push(hash[1])
          }
        }
      }
      return vars
    },

    // queryString에서 키값으로 값을 찾습니다.
    getUrlVar: function (name) {
      return $.getUrlVars()[name.toLowerCase()]
    }
  })

  $.extend($.fn, {
    // object를 queryString으로 변환합니다.
    // { name :'christina' } => name=christina
    convertQueryString: function () {
      var queryString = ''
      $.each($(this)[0], function (name, value) {
        // queryString += name + "=" + $.trim(escape(value)) + "&";
        // SpringMVC 에서 escape 를 하게 되면 한글 data 에 대해서 Controller 에서 받지
        // 못한다.
        queryString += name + '=' + $.trim(value) + '&'
      })
      return queryString.substring(queryString - 1)
    },
    // 선택된 selector 내부의 element들을 조회 하여 초기화 합니다.
    // $('form').clear();
    // 매개변수 includeHidden이 true 이면 hidden도 초기화 한다.
    clear: function (includeHidden) {
      var re = /^(?:color|date|datetime|email|month|number|password|range|search|tel|text|time|url|week)$/i // 'hidden' is not in this list
      $(this).find('input:not(:disabled),textarea,select,:hidden[name=ModelType],:hidden[name=UniqueKey],:hidden[name^=DoubleSubmit_]').each(function () {
        var t = this.type; var tag = this.tagName.toLowerCase()
        if (re.test(t) || tag == 'textarea') {
          this.value = ''
        } else if (t == 'checkbox' || t == 'radio') {
          this.checked = false
        } else if (tag == 'select') {
          if (this.length > 0 && this[0].value == '') {
            this.selectedIndex = 0
          } else {
            this.selectedIndex = -1
          }
        } else if (t == 'file') {
          if (KKPC.browser.ie) {
            $(this).replaceWith($(this).clone(true))
          } else {
            $(this).val('')
          }
        } else if (includeHidden) {
          if ((includeHidden === true && /hidden/.test(t)) ||
                        (typeof includeHidden === 'string' && $(this).is(includeHidden))) { this.value = '' }
        }
        $(this).trigger('change')
      })
    },
    // 주어진 요소의 내부의 element들의 값들을 object로 만들어서 반환한다.
    getObject: function (option) {
      var obj = {}
      if (typeof option !== 'undefined' && option.coverDisabled == true) {
        // if(typeof option != 'undefined' && option == true){
             	$(this).find('input,textarea,select,span').each(function () {
            		var ele = this
            		var tag = this.tagName.toLowerCase()
            		var name = $(ele).attr('name')
            		if (name != '' && name != null) {
            			if (tag == 'span') {
            				// obj[name] = $(this).html();
            				// 2019-10-01 추가
            				if ($(this).data('unitcode') == 'amt') {
            					obj[name] = KKPC.htmlDecode($(this).html()).replace(/,/g, '')
            				} else {
            					obj[name] = KKPC.htmlDecode($(this).html())
            				}
            				//	obj[name] = KKPC.htmlDecode($(this).html());
            			} else {
            				if (ele.type == 'radio') {
            					if (ele.checked) {
            						obj[name] = $(this).val()
            					}
            				} else if (ele.type == 'text' && $(ele).data('datepicker') != 'undefined') {
            					obj[name] = $(this).val().replace(/(\d{4})-(\d{2})-(\d{2})/g, '$1$2$3')
            				} else {
            					obj[name] = $(this).val()
            				}
            			}
            		}
            	})
            	return obj
      } else {
            	$(this).find('input,textarea,select,span').each(function () {
            		var ele = this
            		var tag = this.tagName.toLowerCase()
            		var name = $(ele).attr('name')

            		if (name != '' && name != null) {
            			if (tag == 'span') {
            				// obj[name] = $(this).html();
            				// 2019-10-01 추가
            				if ($(this).data('unitcode') == 'amt') {
            					obj[name] = KKPC.htmlDecode($(this).html()).replace(/,/g, '')
            				} else {
            					obj[name] = KKPC.htmlDecode($(this).html())
            				}
            				//	obj[name] = KKPC.htmlDecode($(this).html());
            			} else if (tag == 'select') {
        					// 2019-10-14 추가
        					if ($(this).val() == '') {
            					obj[name] = null
        					} else {
        						if ($(this).val() == null) {
        							obj[name] = $(this).data(name.toLowerCase())
        						} else {
        							obj[name] = $(this).val()
        						}
        					}
        				} else {
            				if (ele.type == 'radio') {
            					if (ele.checked) {
            						obj[name] = $(this).val()
            					}
            				} else if (ele.type == 'text' && $(ele).data('datepicker') != 'undefined') {
            					// 2019-04-22 김영신 수정
            					if ($(this).val() == '') {
                					obj[name] = null
            					} else {
            						obj[name] = $(this).val().replace(/(\d{4})-(\d{2})-(\d{2})/g, '$1$2$3')
            					}
            					// obj[name] = $(this).val().replace(/(\d{4})-(\d{2})-(\d{2})/g, '$1$2$3');
            				} else {
            					// 2019-04-22 김영신 수정
            					if ($(this).val() == '') {
                					obj[name] = null
            					} else {
                					obj[name] = $(this).val()
            					}
            					// obj[name] = $(this).val();
            				}
            			}
            		}
            	})
            	return obj
      }
    },
    changeObjectValue: function (obj, callback) {
      /*
            아래 처럼 사용함 MVVM 흉내내기
            $("#CustomerClerkListTbody tr").each(function () {
                var $tr = $(this);
                $tr.changeObjectValue($tr.data('customerclerkrowdata'), function (obj) {
                    customerModel = obj
                    $tr.data('customerclerkrowdata', customerModel);
                });
            });
            */
      if (obj == null) {
        obj = {}
      }

      $(this).find('input:not(:disabled),textarea,select').each(function () {
        var ele = this
        if (ele.name != '') {
          $(ele).unbind('change').change(function () {
            obj[ele.name] = $(this).val()
            if (callback != null) {
              callback(obj)
            }
          })
        }
      })
    }
  })

  Date.prototype.addHours = function (h) {
    this.setHours(this.getHours() + h)
    return this
  }

  //  Date 형식 prototype
  // 날짜에 주어진 일자를 더합니다.
  // new Date().addDay(7);  => 7일 후
  Date.prototype.addDay = function (val) {
    var date = this
    var targetDate = new Date(date.toString('d'))
    return new Date(targetDate.setDate(targetDate.getDate() + val))
  }

  // 날짜에 주어진 주를 더합니다.
  Date.prototype.addWeek = function (val) {
    var date = this
    var targetDate = new Date(date.toString('d'))
    return new Date(targetDate.setDate(targetDate.getDate() + val * 7))
  }

  // 날짜에 주어진 개월을 더합니다.
  Date.prototype.addMonth = function (val) {
    var date = this
    var targetDate = new Date(date.toString('d'))
    return new Date(targetDate.setMonth(targetDate.getMonth() + val))
  }

  // 날짜에 주어진 년을 더합니다.
  Date.prototype.addYear = function (val) {
    var date = this
    var targetDate = new Date(date.toString('d'))
    return new Date(targetDate.setFullYear(targetDate.getFullYear() + val))
  }

  // 날짜에 주어진 일자를 뺍니다.
  // new Date().minusDay(7);  => 7일 전
  Date.prototype.minusDay = function (val) {
    var date = this
    var targetDate = new Date(date.toString('d'))
    return new Date(targetDate.setDate(targetDate.getDate() - val))
  }

  // 날짜에 주어진 주를 뺍니다.
  Date.prototype.minusWeek = function (val) {
    var date = this
    var targetDate = new Date(date.toString('d'))
    return new Date(targetDate.setDate(targetDate.getDate() - val * 7))
  }

  // 날짜에 주어진 개월을 뺍니다.
  Date.prototype.minusMonth = function (val) {
    var date = this
    var targetDate = new Date(date.toString('d'))
    return new Date(targetDate.setMonth(targetDate.getMonth() - val))
  }

  // 날짜에 주어진 년을 뺍니다.
  Date.prototype.minusYear = function (val) {
    var date = this
    var targetDate = new Date(date.toString('d'))
    return new Date(targetDate.setFullYear(targetDate.getFullYear() - val))
  }

  // Date개체를 해당 포맷의 문자열로 변환합니다.
  Date.prototype.toString = function (format) {
    if (format == null) {
      return $.customFormat.date(this, KKPC.messages.dateFormat_s)
    } else if (format.length > 1) {
      return $.customFormat.date(this, format)
    } else {
      switch (format.toLowerCase()) {
        case 'd': {
          return $.customFormat.date(this, KKPC.messages.dateFormat_d)
        }
        case 't': {
          return $.customFormat.date(this, KKPC.messages.dateFormat_t)
        }
        case 'g': {
          return $.customFormat.date(this, KKPC.messages.dateFormat_g)
        }
        case 's': {
          return $.customFormat.date(this, KKPC.messages.dateFormat_s)
        }
        case 'm': {
          return $.customFormat.date(this, KKPC.messages.dateFormat_m)
        }
        default: {
          $this.modal(format + '은 인식 할 수 없는 Date 포맷입니다.', 'error')
        }
      }
    }
  }
  //

  //   String 형식 prototype
  // 문자열을 Date 개체로 변환 합니다.
  String.prototype.convertToDate = function () {
    return KKPC.convertToDate(this.toString())
  }

  // 'ㅁㅁㅁㅁ'.padLeft(5)  => " ㅁㅁㅁㅁ"
  String.prototype.padLeft = function (totalWidth, paddingChar) {
    return Array(totalWidth - this.length + 1).join(paddingChar || ' ') + this
  }

  // 'ㅁㅁㅁㅁ'.padRight(5)  => "ㅁㅁㅁㅁ "
  String.prototype.padRight = function (totalWidth, paddingChar) {
    return this + Array(totalWidth - this.length + 1).join(paddingChar || ' ')
  }

  // 긴 문자열을 ... 으로..
  String.prototype.trimToLength = function (m) {
    if (this.length > m) {
      return jQuery.trim(this).substring(0, m) + '...'
    } else {
      return this
    }
  }

  // queryString을 json 형식의 object로 변환합니다.
  // name=hong&id=abc => {name :'hong', id:'abc'}
  String.prototype.queryStringToJSON = function () {
    var href = this
    var qStr = href.replace(/(.*?\?)/, '')
    var qArr = decodeURI(qStr).split('&')
    var stack = {}
    for (var i in qArr) {
      var a = qArr[i].split('=')
      var name = a[0]; var value = $.isNumeric(a[1]) ? parseFloat(a[1]) : (a[1] == null ? '' : a[1])
      if (name.match(/(.*?)\[(.*?)]/)) {
        name = RegExp.$1
        var name2 = RegExp.$2
        if (name2) {
          if (!(name in stack)) {
            stack[name] = {}
          }
          stack[name][name2] = value
        } else {
          if (!(name in stack)) {
            stack[name] = []
          }
          stack[name].push(value)
        }
      } else {
        stack[name] = value
      }
    }
    return stack
  }

  //
}(jQuery))

//

if (!Number.isNaN) {
  Number.isNaN = function (n) {
    return (typeof n === 'number' && window.isNaN(n))
  }
}

// Production steps of ECMA-262, Edition 6, 22.1.2.1
// Reference: https://people.mozilla.org/~jorendorff/es6-draft.html#sec-array.from
if (!Array.from) {
  Array.from = (function () {
    var toStr = Object.prototype.toString
    var isCallable = function (fn) {
      return typeof fn === 'function' || toStr.call(fn) === '[object Function]'
    }
    var toInteger = function (value) {
      var number = Number(value)
      if (isNaN(number)) { return 0 }
      if (number === 0 || !isFinite(number)) { return number }
      return (number > 0 ? 1 : -1) * Math.floor(Math.abs(number))
    }
    var maxSafeInteger = Math.pow(2, 53) - 1
    var toLength = function (value) {
      var len = toInteger(value)
      return Math.min(Math.max(len, 0), maxSafeInteger)
    }

    // The length property of the from method is 1.
    return function from(arrayLike/*, mapFn, thisArg */) {
      // 1. Let C be the this value.
      var C = this

      // 2. Let items be ToObject(arrayLike).
      var items = Object(arrayLike)

      // 3. ReturnIfAbrupt(items).
      if (arrayLike == null) {
        throw new TypeError('Array.from requires an array-like object - not null or undefined')
      }

      // 4. If mapfn is undefined, then let mapping be false.
      var mapFn = arguments.length > 1 ? arguments[1] : void undefined
      var T
      if (typeof mapFn !== 'undefined') {
        // 5. else
        // 5. a If IsCallable(mapfn) is false, throw a TypeError exception.
        if (!isCallable(mapFn)) {
          throw new TypeError('Array.from: when provided, the second argument must be a function')
        }

        // 5. b. If thisArg was supplied, let T be thisArg; else let T be undefined.
        if (arguments.length > 2) {
          T = arguments[2]
        }
      }

      // 10. Let lenValue be Get(items, "length").
      // 11. Let len be ToLength(lenValue).
      var len = toLength(items.length)

      // 13. If IsConstructor(C) is true, then
      // 13. a. Let A be the result of calling the [[Construct]] internal method of C with an argument list containing the single item len.
      // 14. a. Else, Let A be ArrayCreate(len).
      var A = isCallable(C) ? Object(new C(len)) : new Array(len)

      // 16. Let k be 0.
      var k = 0
      // 17. Repeat, while k < len… (also steps a - h)
      var kValue
      while (k < len) {
        kValue = items[k]
        if (mapFn) {
          A[k] = typeof T === 'undefined' ? mapFn(kValue, k) : mapFn.call(T, kValue, k)
        } else {
          A[k] = kValue
        }
        k += 1
      }
      // 18. Let putStatus be Put(A, "length", len, true).
      A.length = len
      // 20. Return A.
      return A
    }
  }())
}

function KKPCCommonClass() {
  'use strict'
  var $this = this
  var doubleSubmitData = [] // double submit 체크용 array
  var doubleSubmitFlag = false // double submit flag 변수

  var defaultSetup = {
    errorViewType: 'tooltip', // 'tooltip' 혹은 'alert'
    modalType: 'layer', // 'layer' 혹은  'alert'
    tooltipTimer: 2000,
    useClientEncrypt: false, // 클라이언트 에서 서버로 보낼때 암호화를 사용 할 것인가?
    defaultTooltipPosition: 'right',
    useServerEncrypt: false // 서버에서 클라이언트로 받을때 암호화를 사용 할 것인가?
  }

  this.messages = {}

  //  callback
  this.callbackListenerList = []

  this.browser = (function () {
    var obj = {
      ie: false,
      edge: false,
      chrome: false,
      firefox: false,
      safari: false,
      opera: false
    }
    if ((window.opr && opr.addons) || window.opera || (navigator.userAgent.indexOf(' OPR/') >= 0)) { obj.opera = true }
    if (typeof InstallTrigger !== 'undefined') { obj.firefox = true }
    if (Object.prototype.toString.call(window.HTMLElement).indexOf('Constructor') > 0) { obj.safari = true }
    if ((/* @cc_on!@ */false) || (document.documentMode)) { obj.ie = true }
    if (!(document.documentMode) && window.StyleMedia) { obj.edge = true }
    if (window.chrome && window.chrome.webstore) { obj.chrome = true }

    return obj
  })()

  /*
     * 페이지에서 script 개체를 등록 하고 어떤 액션 이후에 콜백을 받도록 설정한다.
     *  사용법
     * 페이지에서
     * var demo = (function () {
     *     var callback = function (key, value) {
     *          switch (key) {
     *             case 'keyname' :
     *              //do something...
     *              break;
     *          }
     *      }
     *      return {
     *          callback : function (key, value) {
     *              return callback(key, value);
     *          }
     *      }
     *  }
     *  //demo 개체를 등록한다.
     *  KKPC.callbackListenerList.push(demo);
     *
     *  // some action 에서....
     *  KKPC.globalCallback('keyname',{});
     */
  this.globalCallback = function (key, obj) {
    var promises = []
    for (var i = 0; i < $this.callbackListenerList.length; i++) {
      if ($this.callbackListenerList[i].callback != null) {
        var promise = $this.callbackListenerList[i].callback(key, obj)
        if (promise != null) {
          promises.push(promise)
        }
      }
    }
    if (promises.length == 0) {
      return $this.dummyDeferred()
    } else {
        	if (promises.length == 1) {
        		return Q(promises[0])
        	} else {
        		return Q.all(promises)
        	}
    }
  }
  //

  //  Internal Function
  function getParent(win) {
    if (win.location === win.parent.location) {
      return win
    } else {
      return getParent(win.parent)
    }
  }

  function decryptedResponseData(data) {
    if (data == null || data == '') {
      return data
    }
    if (defaultSetup.useServerEncrypt) {
      if (window['CryptoJS'] != null && $.cookie('AES_KEY') != null) {
        var key = CryptoJS.enc.Utf8.parse($.cookie('AES_KEY'))
        var iv = CryptoJS.enc.Utf8.parse($.cookie('AES_IV'))
        var decrypted = CryptoJS.AES.decrypt(data, key, { iv: iv, padding: CryptoJS.pad.Pkcs7 })
        return JSON.parse(decrypted.toString(CryptoJS.enc.Utf8))
      } else {
        return data
      }
    } else {
      return data
    }
  }

  function preProccessSubmit(responseText, $form) {
    var hasError = false
    if (typeof (responseText) === 'string') {
      try {
        responseText = JSON.parse(responseText)
      } catch (e) {
        hasError = true
        $this.modal($this.messages.common_server_error, $this.messages.common_error_title)
      }
    }
    // decrypt...
    responseText.Data = decryptedResponseData(responseText.Data)
    if (typeof (responseText.IsSucceed) === 'string') {
      if (responseText.IsSucceed.toLowerCase() == 'true') {
        responseText.IsSucceed = true
      } else {
        responseText.IsSucceed = false
      }
    }
    if (responseText.Title == null || responseText.Title == '') {
      if (responseText.IsSucceed) {
        responseText.Title = $this.messages.common_info_title
      } else {
        responseText.Title = $this.messages.common_error_title
      }
    } else if (responseText.Title == 'Validator-Error') {
      // validator 오류
      var errorList = responseText.Data
      if (errorList != null && errorList.length > 0) {
        if (defaultSetup.errorViewType == 'tooltip') {
          for (var i = 0; i < errorList.length; i++) {
            try {
              var $element = null
              if ($form != null) {
                $element = $form.find('[name="' + errorList[i].Name + '"]')
              } else {
                $element = $('[name="' + errorList[i].Name + '"]')
              }
              if ($element.length > 0) {
                if ($element.is($(':hidden'))) {
                  $this.modal($this.getMessage($this.messages.common_validator_hidden_element, errorList[i].Name), $this.messages.common_error_title)
                } else {
                                	if (i == 0) {
                                		$element.focus()
                                		$this.showTooltip($element, errorList[i].Message, 'bottom')
                                	}
                }
              } else {
                $this.modal($this.getMessage($this.messages.common_validator_notfound_element, errorList[i].Name), $this.messages.common_error_title)
              }
            } catch (e) {
            }
          }
        } else if (defaultSetup.errorViewType == 'alert') {
                	if (errorList[0].InfoLayoutMessage != undefined) {
	                	$this.modal(errorList[0].InfoLayoutMessage, $this.messages.common_error_title)
                	} else if (errorList[0].Message) {
                		$this.modal(errorList[0].Message, $this.messages.common_error_title)
                	}
        } else {
          $this.modal('알수 없는 errorViewType 입니다.', $this.messages.common_error_title)
        }
      }
      hasError = true
    }

    if (responseText.DoubleSubmitData != null) {
      $.each(responseText.DoubleSubmitData, function (name, value) {
        $(':hidden[name=' + name + ']').val(value)
      })
      if (responseText.InvalidDoubleSubmit) {
        $this.modal($this.messages.common_invalid_request, responseText.Title)
        hasError = true
      }
    }
    if (!hasError) {
        	if (responseText.ForcedRedirectUrl) {
        getParent(window).location.href = responseText.ForcedRedirectUrl
      } else if (responseText.RedirectUrl && responseText.InfoLayoutMessage) {
            	$this.modal(responseText.InfoLayoutMessage, responseText.Title, function () {
          getParent(window).location.href = responseText.RedirectUrl
        })
      } else if (responseText.RedirectUrl && responseText.ErrorMessage) {
            	if (responseText.ErrorCause) { responseText.Title = responseText.ErrorCause }
        //        		 $this.modal(( responseText.ErrorMessage + '<br />오류번호 : ' + responseText.ErrorNumber ), responseText.Title, function () {
        //                     getParent(window).location.href = responseText.RedirectUrl;
        //                 });
          		 $this.modal((responseText.ErrorMessage), responseText.Title, function () {
          			 getParent(window).location.href = responseText.RedirectUrl
        })
      } else if (responseText.InfoLayoutMessage) {
            	$this.modal(responseText.InfoLayoutMessage, responseText.Title)
      } else if (responseText.ErrorMessage) {
            	if (responseText.ErrorCause) { responseText.Title = responseText.ErrorCause }
        		// $this.modal( ( responseText.ErrorMessage + '<br />오류번호 : ' + responseText.ErrorNumber ), responseText.Title);
            	$this.modal((responseText.ErrorMessage), responseText.Title)
      } else if (responseText.Notification) {
            	$this.callFunction('showNotification', responseText.Notification)
      } else if (responseText.RedirectUrl) {
        getParent(window).location.href = responseText.RedirectUrl
      } else {
        if (responseText.Data != null) {
          var str = JSON.stringify(responseText.Data)
          responseText.Data = JSON.parse(str.replace(/\\n/g, '\\n').replace(/\\'/g, "\\'").replace(/\\"/g, '\\"').replace(/\\&/g, '\\&').replace(/\\r/g, '\\r').replace(/\\t/g, '\\t').replace(/\\b/g, '\\b').replace(/\\f/g, '\\f'))
        }
      }
    }
  }

  function triggerCloseModal($container) {
    $('.validator_t_wrap').each(function (index) {
      if ($(this).data('containerId') == $container.attr('id')) {
        $(this).remove()
      }
    })
  }

  function getOffsetSum(elem) {
    var top = 0; var left = 0
    while (elem) {
      top = top + parseInt(elem.offsetTop)
      left = left + parseInt(elem.offsetLeft)
      elem = elem.offsetParent
    }

    return {
      top: top,
      left: left
    }
  }

  function getOffsetRect(elem) {
    var box = elem.getBoundingClientRect()
    var body = document.body
    var docElem = document.documentElement
    var scrollTop = window.pageYOffset || docElem.scrollTop || body.scrollTop
    var scrollLeft = window.pageXOffset || docElem.scrollLeft || body.scrollLeft
    var clientTop = docElem.clientTop || body.clientTop || 0
    var clientLeft = docElem.clientLeft || body.clientLeft || 0
    var top = box.top + scrollTop - clientTop
    var left = box.left + scrollLeft - clientLeft
    return {
      top: Math.round(top),
      left: Math.round(left)
    }
  }

  this.fileUpload = function($param, callback) {
    var $default = {
      width: 50,
      height: 20,
      isButton: true,
      isDisable: false,
      isHide: false,
      isNewLine: false,
      text: '찾아보기',
      cursor: 'pointer'
    }

    var $option = $.extend({}, $default, $param)

    if ($option.target === undefined) {
      this.modal('target은(는) 필수항목입니다.')
      return
    }
    if ($option.url === undefined) {
      this.modal('url은(는) 필수항목입니다.')
      return
    }

    /*
		 * 부모창 css 설정
		 */
    if ($option.wrapClass !== undefined) { $($option.target).addClass($option.wrapClass) }

    if ($option.isButton !== undefined) { $($option.target).append($option.text) }
    if ($option.isDisable === true || (KKPC.getIEVersion() && KKPC.getIEVersion() < 10)) { $($option.target).addClass('base-disable') }
    $option.isHide === true ? $($option.target).hide() : $($option.target).show()
    $($option.target).css('display', $option.isNewLine === true ? 'block' : 'inline-block')

    $($option.target).css('width', $option.width)
    $($option.target).css('height', $option.height)

    $($option.target).css('cursor', $option.cursor)

    if ($option.color !== undefined) { $($option.target).css('color', $option.color) }
    if ($option.textAlign !== undefined) { $($option.target).css('text-align', $option.textAlign) }
    if ($option.verticalAlign !== undefined) { $($option.target).css('vertical-align', $option.verticalAlign) }

    if ($option.fontFamily !== undefined) { $($option.target).css('font-family', $option.fontFamily) }
    if ($option.fontStyle !== undefined) { $($option.target).css('font-style', $option.fontStyle) }
    if ($option.fontWeight !== undefined) { $($option.target).css('font-weight', $option.fontWeight) }
    if ($option.fontSize !== undefined) { $($option.target).css('font-size', $option.fontSize) }
    if ($option.lineHeight !== undefined) { $($option.target).css('line-height', $option.lineHeight) }
    if ($option.letterSpacing !== undefined) { $($option.target).css('letter-spacing', $option.letterSpacing) }
    if ($option.letterSpacing !== undefined) { $($option.target).css('word-spacing', $option.letterSpacing) }

    if ($option.borderColor !== undefined) { $($option.target).css('border-color', $option.borderColor) }
    if ($option.borderStyle !== undefined) { $($option.target).css('border-style', $option.borderStyle) }
    if ($option.borderWidth !== undefined) { $($option.target).css('border-width', $option.borderWidth) }
    if ($option.backgroundColor !== undefined) { $($option.target).css('background-color', $option.backgroundColor) }
    if ($option.backgroundImage !== undefined) { $($option.target).css('background-image', $option.backgroundImage) }
    if ($option.backgroundPosition !== undefined) { $($option.target).css('background-position', $option.backgroundPosition) }
    if ($option.backgroundRepeat !== undefined) { $($option.target).css('background-repeat', $option.backgroundRepeat) }

    var html = ''
    html += '<input type="file" name="' + $($option.target).attr('id') + '">'
    $($option.target).append(html)

    /*
		 * 자식창인 input[type="file"] 에 대한 정의를 합니다.
		 */
    $($option.target + ' input[type="file"][name="' + $($option.target).attr('id') + '"]').css('width', $option.width)
    $($option.target + ' input[type="file"][name="' + $($option.target).attr('id') + '"]').css('height', $option.height)
    $($option.target + ' input[type="file"][name="' + $($option.target).attr('id') + '"]').css('display', $option.isButton === true ? 'none' : 'block')

    if ($option.isMultiple) { $($option.target + ' input[type="file"][name="' + $($option.target).attr('id') + '"]').attr('multiple', 'multiple') }

    $($option.target + ' input[type="file"][name="' + $($option.target).attr('id') + '"]').fileupload({
      url: $option.url,
      dataType: 'json',
		    beforeSend: function(xhr, data) {
		    	$('.base-loading').show()
		    },
		    always: function(e, data) {
		    	$('.base-loading').hide()
		    },
      done: function (e, data) {
        //				console.log(data);
        callback(data.result)
      }
    })

    /*
		 * 이벤트가 부모창에 전달되지 않도록한다.
		 * 부모아래에 속한 이벤트이고, 클릭을 하면 자식과 부모 모두 눌리기때문에 반드시 넣어야 한다.
		 */
    if ($option.isDisable === false) {
      $($option.target + ' input[type="file"][name="' + $($option.target).attr('id') + '"]').click(function(e) {
        e.stopPropagation()
      })
    }

    /*
		 * 부모를 클릭하였을때, 자식을 호출한다.
		 * 자식창에서 반드시 부모에게 가는 이벤트 전파를 막아야 한다.
		 */
    this.fileUploadTrigger($option)
  }

  this.fileUploadTrigger = function($option) {
    // 유효성 검증
    if ($option.target === undefined) {
      this.modal('target은(는) 필수항목입니다.')
      return
    }
    if ($option.isDisable === undefined) {
      this.modal('isDisable은(는) 필수항목입니다.')
      return
    }

    if ($option.isDisable || (this.getIEVersion() && this.getIEVersion() < 10)) {
      $($option.target).css('opacity', '0.5')
      $($option.target).css('cursor', 'default')

      // 기존 클릭 이벤트 삭제
      $($option.target).off('click')

      // 신규 클릭 이벤트 등록
      $($option.target).on('click', function() {
        if (this.getIEVersion() && this.getIEVersion() < 10) { this.modal('IE 9 이하는 파일업로드를 지원하지 않습니다.') }
      })
    } else {
      $($option.target).css('opacity', '1')
      $($option.target).css('cursor', 'pointer')

      // 기존 클릭 이벤트 삭제
      $($option.target).off('click')

      // 신규 클릭 이벤트 등록
      $($option.target).on('click', function() {
        $($option.target + ' input[type="file"][name="' + $($option.target).attr('id') + '"]').click()
      })
    }
  }

  /**
     * @desc : Internet Explorer 버전 확인
     * @date : 2018.05.14
     * @support :
     * 	IE 8+
     * @param :
     * 		명칭			기본값		필수여부	타입			설명
     *
     * @sample :
     * @required :
     * @optional :
     *
     * @update :
     * 	일시		이름	변경내용
     */
  this.getIEVersion = function() {
    var myNav = navigator.userAgent.toLowerCase()
    return (myNav.indexOf('msie') != -1) ? parseInt(myNav.split('msie')[1]) : false
  }

  this.getIEVersion2 = function() {
		 var word

		 var agent = navigator.userAgent.toLowerCase()

		 // IE old version ( IE 10 or Lower )
		 if (navigator.appName == 'Microsoft Internet Explorer') word = 'msie '

		 // IE 11
		 else if (agent.search('trident') > -1) word = 'trident/.*rv:'

		 // Microsoft Edge
		 else if (agent.search('edge/') > -1) word = 'edge/'

		 // 그외, IE가 아니라면 ( If it's not IE or Edge )
		 else return -1

		 var reg = new RegExp(word + '([0-9]{1,})(\\.{0,}[0-9]{0,1})')

		 if (reg.exec(agent) != null) return parseFloat(RegExp.$1 + RegExp.$2)

		 return -1
  }

  this.imageViewer = function($param) {
    var $default = {
      isDisable: false,
      isHide: false,

      navbar: true,
      zoomable: true,
      movable: true,
      rotatable: true,
      scalable: true,
      transition: true,
      fullscreen: true,
      keyboard: true,
      download: true,

      width: '80px',
      height: '80px',

      cursor: 'pointer',

		    viewed: function () {
		        var context = $(this)
		        $('.viewer-canvas').click(function(e) {
		            if (e.target.className == 'viewer-canvas') {
		                 context.viewer('hide')
		            }
		        })
		    }
    }

    var $option = $.extend({}, $default, $param)
    $($option.target).attr('data-source', JSON.stringify($option))

    if ($option.target === undefined) {
      this.modal('target은(는) 필수항목입니다.')
      return
    }

    if ($option.src === undefined) {
      this.modal('src은(는) 필수항목입니다.')
      return
    }

    if ($option.thumbnail === undefined) {
      $option.thumbnail = $option.src
    }

    var html = ''
    html += '<img class="' + $($option.target).attr('id') + '" data-original="' + $option.src + '" src="' + $option.thumbnail + '">'
    $($option.target).append(html)

    $($option.target + ' img').css('width', $option.width)
    $($option.target + ' img').css('height', $option.height)
    $($option.target + ' img').css('cursor', $option.cursor === undefined ? 'pointer' : $option.cursor)

    if ($option.isDisable === true) {
      $($option.target + ' img').addClass('base-disable')
      $($option.target + ' img').click(function(e) {
        return false
      })
      $($option.target + ' img').css('cursor', 'default')
    }

    if ($option.isHide === true) {
      $($option.target).hide()
    }

    $($option.target).viewer($option)
  }

  this.imageViewerClick = function($param) {
    var $default = {
    }

    var $option = $.extend({}, $default, $param)

    // 유효성 검증
    if ($option.target === undefined) {
      this.modal('target은 필수항목입니다.')
      return
    }

    if ($option.seq === undefined) { $($option.target + ' img:eq(0)').click() } else { $($option.target + ' img:eq(' + $option.seq + ')').click() }
  }

  this.imageViewerInsert = function($param) {
    // 초기화를 해줍니다.
    var $default = JSON.parse($($param.target).attr('data-source'))
    $default.src = null
    $default.sthumbnail = null

    var $option = $.extend({}, $default, $param)

    // 유효성 검증
    if ($option.target === undefined) {
      this.modal('target은(는) 필수항목입니다.')
      return
    }
    if ($option.src === undefined) {
      this.modal('src은(는) 필수항목입니다.')
      return
    }
    if ($option.thumbnail === undefined) {
      $option.thumbnail = $option.src
    }

    // 하단에 img 추가해줌
    var html = ''
    html += '<img class="' + $($option.target).attr('id') + '" data-original="' + $option.src + '" src="' + $option.thumbnail + '">'
    $($option.target).append(html)

    // img의 css 속성 정의
    $($option.target + ' img:eq(' + ($($option.target + ' img').length - 1) + ')').css('width', $option.width)
    $($option.target + ' img:eq(' + ($($option.target + ' img').length - 1) + ')').css('height', $option.height)
    $($option.target + ' img:eq(' + ($($option.target + ' img').length - 1) + ')').css('cursor', $option.cursor === undefined ? 'pointer' : $option.cursor)

    // $.viewer 업데이트
    $($option.target).viewer('update')
  }

  this.imageViewerUpdate = function($param) {
    // 초기화를 해줍니다.
    var $default = JSON.parse($($param.target).attr('data-source'))
    $default.src = null
    $default.sthumbnail = null

    var $option = $.extend({}, $default, $param)

    // 유효성 검증
    if ($option.target === undefined) {
      this.modal('target은(는) 필수항목입니다.')
      return
    }
    if ($option.src === undefined) {
      this.modal('src은(는) 필수항목입니다.')
      return
    }
    if ($option.seq === undefined) {
      this.modal('seq은(는) 필수항목입니다.')
      return
    }
    if ($option.thumbnail === undefined) {
      $option.thumbnail = $option.src
    }

    $($option.target + ' img:eq(' + ($option.seq) + ')').attr('src', $option.thumbnail)
    $($option.target + ' img:eq(' + ($option.seq) + ')').attr('data-original', $option.src)
    $($option.target + ' img:eq(' + ($option.seq) + ')').css('width', $option.width)
    $($option.target + ' img:eq(' + ($option.seq) + ')').css('height', $option.height)
    $($option.target + ' img:eq(' + ($option.seq) + ')').css('cursor', $option.cursor === undefined ? 'pointer' : $option.cursor)

    // $.viewer 업데이트
    $($option.target).viewer('update')
  }

  this.imageViewerDelete = function($param) {
    // 초기화를 해줍니다.
    var $default = JSON.parse($($param.target).attr('data-source'))
    $default.src = null
    $default.sthumbnail = null

    var $option = $.extend({}, $default, $param)

    // 유효성 검증
    if ($option.target === undefined) {
      this.modal('target은(는) 필수항목입니다.')
      return
    }

    if ($option.seq === undefined) {
      $option.seq = ($($option.target + ' img').length - 1)
    }

    if ($option.seq < 0) {
      this.modal('더이상 삭제할 수 없습니다.')
      return
    }

    $($option.target + ' img:eq(' + ($option.seq) + ')').remove()

    // $.viewer 업데이트
    $($option.target).viewer('update')
  }

  //  dummyDeferred
  this.dummyDeferred = function () {
    var def = Q.defer()
    def.resolve()
    return def.promise
  }
  //

  //  setup - 설정값을 가져오거나 설정합니다.
  this.setup = function (opt) {
    if (opt == null) {
      return defaultSetup
    } else {
      $.extend(defaultSetup, opt)
    }
  }
  //

  //  getOffset - 현재 클라이언트에서 element의 offset 값을 찾는다.
  this.getOffset = function (element) {
    if (element.getBoundingClientRect) {
      return getOffsetRect(element)
    } else {
      return getOffsetSum(element)
    }
  }

  // validator - 사용자 정의 유효성 검사기 추가 항목들
  if ($.validator != null) {
    // validator.js의 함수 재정의
    $.validator.format = function (source, params) {
      if (arguments.length === 1) {
        return function () {
          var args = $.makeArray(arguments)
          args.unshift(source)
          return $.validator.format.apply(this, args)
        }
      }
      if (arguments.length > 2 && params.constructor !== Array) {
        params = $.makeArray(arguments).slice(1)
      }
      if (params.constructor !== Array) {
        params = [params]
      }
      $.each(params, function (i, n) {
        source = source.replace(new RegExp('\\{' + i + '\\}', 'g'), function () {
          // 수정 사항
          if (typeof (n) === 'string') {
            if (n.substring(0, 1) == '#') {
              n = $.trim($(n).val())
            }
          }
          return n
        })
      })
      return source
    }
    //

    // required 기능 추가
    $.validator.addMethod('customrequired', function (value, element, param) {
      var obj = param
      if (obj.Message != null && obj.Message != '') {
        $.validator.messages['customrequired'] = obj.Message
      }
      return $.trim(value) != ''
    })
    //

    // afterToday 기능 추가
    // 지정된 날짜가 금일 이후인지 체크하는 유효성 검사기입니다.
    $.validator.addMethod('aftertoday', function (value, element, param) {
      if ($.trim(value) == '') {
        return true
      }
      var obj = param
      if (obj.Message != null && obj.Message != '') {
        $.validator.messages['aftertoday'] = obj.Message
      }
      var startDate = $this.convertToDate(new Date().toString('yyyy-MM-dd'))
      var endDate = $this.convertToDate($.trim(value))
      if (endDate == null) {
        return true
      }
      if (obj.IsAllowedToday) {
        return startDate <= endDate
      } else {
        return startDate < endDate
      }
    })
    //

    // BeforeToday 기능 추가
    // 지정된 날짜가 금일 이후인지 체크하는 유효성 검사기입니다.
    $.validator.addMethod('beforetoday', function (value, element, param) {
      if ($.trim(value) == '') {
        return true
      }
      var obj = param
      if (obj.Message != null && obj.Message != '') {
        $.validator.messages['beforetoday'] = obj.Message
      }
      var startDate = $this.convertToDate(new Date().toString('yyyy-MM-dd'))
      var endDate = $this.convertToDate($.trim(value))
      if (endDate == null) {
        return true
      }
      if (obj.IsAllowedToday) {
        return startDate >= endDate
      } else {
        return startDate > endDate
      }
    })
    //

    // 문자와 숫자로만 이루어 졌는지 체크하는 유효성 검사기입니다.
    $.validator.addMethod('alphanumeric', function (value, element, param) {
      if ($.trim(value) == '') {
        return true
      }
      var obj = param
      if (obj.Message != null && obj.Message != '') {
        $.validator.messages['alphanumeric'] = obj.Message
      }

      if (!obj.IsAllowedFirstDigit && /^\d+$/.test(value)) {
        return false
      }
      var digitCount = 0
      var alphaCount = 0
      for (var i = 0; i < value.length; i++) {
        if (value.charCodeAt(i) >= 48 && value.charCodeAt(i) <= 57) {
          digitCount++
        } else if ((value.charCodeAt(i) >= 65 && value.charCodeAt(i) <= 90) || (value.charCodeAt(i) >= 97 && value.charCodeAt(i) <= 122)) {
          alphaCount++
        } else {
          return false
        }
      }

      if (obj.MinRequiredAlphaCharacters > 0 || obj.MinRequiredNumericCharacters > 0) {
        if (digitCount < obj.MinRequiredNumericCharacters || alphaCount < obj.MinRequiredAlphaCharacters) {
          return false
        }
      }
      return true
    })
    //

    // 데이터의 형식 검증
    $.validator.addMethod('datatype', function (value, element, param) {
      if ($.trim(value) == '') {
        return true
      }
      var obj = param
      if (obj.Message != null && obj.Message != '') {
        $.validator.messages['datatype'] = obj.Message
      }

      if (obj.DataType == 'Number') {
        return /^-?(?:\d+|\d{1,3}(?:,\d{3})+)?(?:\.\d+)?$/.test($.trim(value))
      } else if (obj.DataType == 'Digits') {
        return /^\d+$/.test($.trim(value))
      } else if (obj.DataType == 'Integer') {
        return /^-?(\d+|\d{1,3}(?:,\d{3})+)?(?:\.\d+)?$/.test($.trim(value))
      } else if (obj.DataType == 'Date10') {
        var date = $this.convertToDate($.trim(value))
        return date != null && date != ''
      } else if (obj.DataType == 'Date7') {
        var date = null
        if ($.trim(value).length == 7) {
          date = $this.convertToDate($.trim(value) + '-01')
        } else if ($.trim(value).length == 6) {
          value = $.trim(value).substring(0, 4) + '-' + $.trim(value).substring(4, 6)
          date = $this.convertToDate(value + '-01')
        }
        if (Object.prototype.toString.call(date) === '[object Date]') {
          if (isNaN(date.getTime())) {
            return false
          } else {
            return true
          }
        } else {
          return false
        }
      } else if (obj.DataType == 'Email') {
               	 return /^[0-9a-zA-Z]([-_.]?[0-9a-zA-Z])*@[0-9a-zA-Z]([-_.]?[0-9a-zA-Z])*.[a-zA-Z]{2,3}$/i.test($.trim(value))
      } else if (obj.DataType == 'TelNumber1') {
        if (value.indexOf('-') > 0) {
          return /^(0\d{1,3}-|)\d{3,4}-\d{4}$/.test($.trim(value))
        } else {
          return /^(0\d{1,3}|)\d{3,4}\d{4}$/.test($.trim(value.replace(/-/ig, '')))
        }
      } else if (obj.DataType == 'Url') {
        return /^(https?|s?ftp):\/\/(((([a-z]|\d|-|\.|_|~|[\u00A0-\uD7FF\uF900-\uFDCF\uFDF0-\uFFEF])|(%[\da-f]{2})|[!\$&'\(\)\*\+,;=]|:)*@)?(((\d|[1-9]\d|1\d\d|2[0-4]\d|25[0-5])\.(\d|[1-9]\d|1\d\d|2[0-4]\d|25[0-5])\.(\d|[1-9]\d|1\d\d|2[0-4]\d|25[0-5])\.(\d|[1-9]\d|1\d\d|2[0-4]\d|25[0-5]))|((([a-z]|\d|[\u00A0-\uD7FF\uF900-\uFDCF\uFDF0-\uFFEF])|(([a-z]|\d|[\u00A0-\uD7FF\uF900-\uFDCF\uFDF0-\uFFEF])([a-z]|\d|-|\.|_|~|[\u00A0-\uD7FF\uF900-\uFDCF\uFDF0-\uFFEF])*([a-z]|\d|[\u00A0-\uD7FF\uF900-\uFDCF\uFDF0-\uFFEF])))\.)+(([a-z]|[\u00A0-\uD7FF\uF900-\uFDCF\uFDF0-\uFFEF])|(([a-z]|[\u00A0-\uD7FF\uF900-\uFDCF\uFDF0-\uFFEF])([a-z]|\d|-|\.|_|~|[\u00A0-\uD7FF\uF900-\uFDCF\uFDF0-\uFFEF])*([a-z]|[\u00A0-\uD7FF\uF900-\uFDCF\uFDF0-\uFFEF])))\.?)(:\d*)?)(\/((([a-z]|\d|-|\.|_|~|[\u00A0-\uD7FF\uF900-\uFDCF\uFDF0-\uFFEF])|(%[\da-f]{2})|[!\$&'\(\)\*\+,;=]|:|@)+(\/(([a-z]|\d|-|\.|_|~|[\u00A0-\uD7FF\uF900-\uFDCF\uFDF0-\uFFEF])|(%[\da-f]{2})|[!\$&'\(\)\*\+,;=]|:|@)*)*)?)?(\?((([a-z]|\d|-|\.|_|~|[\u00A0-\uD7FF\uF900-\uFDCF\uFDF0-\uFFEF])|(%[\da-f]{2})|[!\$&'\(\)\*\+,;=]|:|@)|[\uE000-\uF8FF]|\/|\?)*)?(#((([a-z]|\d|-|\.|_|~|[\u00A0-\uD7FF\uF900-\uFDCF\uFDF0-\uFFEF])|(%[\da-f]{2})|[!\$&'\(\)\*\+,;=]|:|@)|\/|\?)*)?$/i.test($.trim(value))
      } else if (obj.DataType == 'Jumin') {
        if ((($.trim(value).length == 13) && /^\d{13}[0-9]*$/.test($.trim(value))) || (($.trim(value).length == 14) && value.substring(6, 7) == '-')) {
          // 14자리일 경우 inputvalue를 13자리 형식으로 변경
          if (($.trim(value).length == 14)) {
            var valueSplit = value.split('-')

            if (valueSplit[0].length == 6 && valueSplit[1].length == 7) {
              value = valueSplit[0] + valueSplit[1]
            } else {
              return false
            }
          }
          var firstYear = '19'
          if (($.trim(value).substring(6, 7) == '3') || ($.trim(value).substring(6, 71) == '4') || ($.trim(value).substring(6, 7) == '7') || ($.trim(value).substring(6, 7) == '8')) { // 2000년대생
            firstYear = '20'
          } else if (($.trim(value).substring(6, 7) == '0') || ($.trim(value).substring(6, 7) == '9')) { // 1800년대생
            firstYear = '18'
          }
          // 숫자여부 체크
          if (/^\d{13}[0-9]*$/.test($.trim(value))) {
            // date형식 체크
            var dateType = firstYear + $.trim(value).substring(0, 6)
            var date = $this.convertToDate(dateType)
            if (date != null) {
              var count = 2
              var sum = 0
              var compareNum = 0

              for (var i = 0; i < $.trim(value).length - 1; i++) {
                sum += $.trim(value).substring(i, i + 1) * count
                count++
                if (count > 9) {
                  count = 2
                }
              }
              compareNum = 11 - (sum % 11)
              if (compareNum >= 10) {
                compareNum = compareNum % 10
              }
              // 오류검증코드와 비교
              if (compareNum == parseInt($.trim(value).substring(12, 13))) {
                return true
              }
            }
          }
        }
        return false
      } else if (obj.DataType == 'BusinessNumber') {
        var inputValue = value.replace(/-/g, '')

        if (inputValue.length != 10) // '-'를 제외한 나머지가 10자리 인지 판단.
        {
          return false
        }
        if (isNaN(inputValue)) // '-'를 제외한 나머지가 숫자인지 판단.
        {
          return false
        }

        var step1, step2, step3, step4, step5, step6, step7
        var checkNo = '137137135'

        step1 = 0

        for (var i = 0; i < 7; i++) {
          step1 = step1 + (inputValue.substring(i, +i + 1) * checkNo.substring(i, i + 1))
        }

        step2 = step1 % 10
        step3 = (inputValue.substring(7, 8) * checkNo.substring(7, 8)) % 10
        step4 = inputValue.substring(8, 9) * checkNo.substring(8, 9)
        step5 = Math.round(step4 / 10 - 0.5)
        step6 = step4 - (step5 * 10)
        step7 = (10 - ((step2 + step3 + step5 + step6) % 10)) % 10

        if (inputValue.substring(9, 10) != step7) {
          return false
        } else {
          return true
        }
      } else if (obj.DataType == 'CorporateNumber') {
        var inputValue = value.replace(/-/g, '')

        if (inputValue.length != 13) // '-'를 제외한 나머지가 13자리 인지 판단.
        {
          return false
        }
        if (isNaN(inputValue)) // '-'를 제외한 나머지가 숫자인지 판단.
        {
          return false
        }
        var checkNo = '121212121212'

        var sumRegno = 0
        var checkValue = 0

        for (i = 0; i < 12; i++) {
                	sumRegno += (checkNo.substring(i, i + 1)) * (inputValue.substring(i, i + 1))
        }

        checkValue = 10 - (sumRegno % 10)
        checkValue = checkValue % 10

        if (checkValue != inputValue.substring(12, 13)) {
          return false
        }
        return true
      }
    })
    //

    // datecompare 기능 추가
    $.validator.addMethod('datecompare', function (value, element, param) {
      var obj = param
      var $form = $(element).closest('form')
      var $startDate = $form.find('[name=' + obj.StartPropertyName + ']')
      var $endDate = $form.find('[name=' + obj.EndPropertyName + ']')

      if ($.trim($startDate.val()) == '' || $.trim($endDate.val()) == '') {
        return true
      }
      if (obj.Message != null && obj.Message != '') {
        $.validator.messages['datecompare'] = obj.Message
      }
      var startDate = $this.convertToDate($.trim($startDate.val()))
      var endDate = $this.convertToDate($.trim($endDate.val()))
      if (startDate == null || endDate == null) {
        return true
      }
      if (obj.IsAllowedEqual) {
        if (endDate >= startDate) {
          return true
        } else {
          return false
        }
      } else {
        if (endDate > startDate) {
          return true
        } else {
          return false
        }
      }
    })
    //

    // restrictdate
    $.validator.addMethod('restrictdate', function (value, element, param) {
      var obj = param
      var $form = $(element).closest('form')
      var $startDate = $form.find('[name=' + obj.StartDatePropertyName + ']')
      var $endDate = $form.find('[name=' + obj.EndDatePropertyName + ']')

      if ($.trim($startDate.val()) == '' || $.trim($endDate.val()) == '') {
        return true
      }
      if (obj.Message != null && obj.Message != '') {
        $.validator.messages['restrictdate'] = obj.Message
      }
      var startDate = $this.convertToDate($.trim($startDate.val()))
      var endDate = $this.convertToDate($.trim($endDate.val()))
      if (startDate == null || endDate == null) {
        return true
      }

      switch (obj.RestrictionType) {
        case 'Day': {
          endDate = startDate.addDay(obj.Number)
          break
        }
        case 'Week': {
          endDate = startDate.addWeek(obj.Number)
          break
        }
        case 'Month': {
          endDate = startDate.addMonth(obj.Number)
          break
        }
        case 'Year': {
          endDate = startDate.addYear(obj.Number)
          break
        }
      }

      if (obj.IsAllowedToday) {
        if (startDate >= endDate) {
          return true
        } else {
          return false
        }
      } else {
        if (startDate > endDate) {
          return true
        } else {
          return false
        }
      }
    })
    //

    // customfixedlength 기능 추가
    $.validator.addMethod('customfixedlength', function (value, element, param) {
      if ($.trim(value) == '') {
        return true
      }
      var obj = param
      if (obj.Message != null && obj.Message != '') {
        $.validator.messages['customfixedlength'] = obj.Message
      }

      return $.trim(value).length == obj.Length
    })
    //

    // custommaxlength 기능 추가
    $.validator.addMethod('custommaxlength', function (value, element, param) {
      if ($.trim(value) == '') {
        return true
      }
      var obj = param
      if (obj.Message != null && obj.Message != '') {
        $.validator.messages['custommaxlength'] = obj.Message
      }

      return $.trim(value).length <= obj.Max
    })
    //

    // customminlength 기능 추가
    $.validator.addMethod('customminlength', function (value, element, param) {
      if ($.trim(value) == '') {
        return true
      }
      var obj = param
      if (obj.Message != null && obj.Message != '') {
        $.validator.messages['customminlength'] = obj.Message
      }

      return $.trim(value).length >= obj.Min
    })
    //

    // customrangelength 기능 추가
    $.validator.addMethod('customrangelength', function (value, element, param) {
      if ($.trim(value) == '') {
        return true
      }
      var obj = param
      if (obj.Message != null && obj.Message != '') {
        $.validator.messages['customrangelength'] = obj.Message
      }

      return $.trim(value).length >= obj.Min && $.trim(value).length <= obj.Max
    })
    //

    // maxnumber 기능 추가
    $.validator.addMethod('maxnumber', function (value, element, param) {
      if ($.trim(value) == '') {
        return true
      }
      var obj = param
      if (obj.Message != null && obj.Message != '') {
        $.validator.messages['maxnumber'] = obj.Message
      }

      return $.trim(value) <= obj.Max
    })
    //

    // minnumber 기능 추가
    $.validator.addMethod('minnumber', function (value, element, param) {
      if ($.trim(value) == '') {
        return true
      }
      var obj = param
      if (obj.Message != null && obj.Message != '') {
        $.validator.messages['minnumber'] = obj.Message
      }

      return $.trim(value) >= obj.Min
    })
    //

    // rangenumberic 기능 추가
    $.validator.addMethod('rangenumberic', function (value, element, param) {
      if ($.trim(value) == '') {
        return true
      }
      var obj = param
      if (obj.Message != null && obj.Message != '') {
        $.validator.messages['rangenumberic'] = obj.Message
      }

      return $.trim(value) >= obj.Min && $.trim(value) <= obj.Max
    })
    //

    // stringcompare 기능 추가
    $.validator.addMethod('stringcompare', function (value, element, param) {
      var obj = param
      var $form = $(element).closest('form')
      var $firstString = $form.find('[name=' + obj.FirstPropertyName + ']')
      var $secondString = $form.find('[name=' + obj.SecondPropertyName + ']')

      if ($.trim($firstString.val()) == '' || $.trim($secondString.val()) == '') {
        return true
      }
      if (obj.Message != null && obj.Message != '') {
        $.validator.messages['stringcompare'] = obj.Message
      }

      return $.trim($secondString.val()) == $.trim($firstString.val())
    })
    //

    // password 기능 추가
    $.validator.addMethod('password', function (value, element, param) {
      if ($.trim(value) == '') {
        return true
      }

      var obj = param
      if (obj.Message != null && obj.Message != '') {
        $.validator.messages['password'] = obj.Message
      }

      var regLowLetter = /[a-z]/
      var regUpperLetter = /[A-Z]/
      var regDigit = /[0-9]/
      var regSymbol = /[!,@,#,$,%,^,&,*,?,_,~]/

      var isLowLetter = regLowLetter.test($.trim(value))
      var isUpperLetter = regUpperLetter.test($.trim(value))
      var isDigit = regDigit.test($.trim(value))
      var isSymbol = regSymbol.test($.trim(value))

      if (obj.ModeType == 'TwoWays') {
        if ($.trim(value).length >= 10) {
          if ((isLowLetter && isUpperLetter) || (isLowLetter && isDigit) || (isLowLetter && isSymbol) || (isUpperLetter && isDigit) || (isUpperLetter && isSymbol) || (isDigit && isSymbol)) {
            return true
          }
        }
      } else if (obj.ModeType == 'ThreeWays') {
        if ($.trim(value).length >= 8 && $.trim(value).length < 17) {
          if ((isLowLetter && isUpperLetter && isDigit) || (isLowLetter && isUpperLetter && isSymbol) || (isLowLetter && isDigit && isSymbol) || (isUpperLetter && isDigit && isSymbol)) {
            return true
          }
        }
      } else {
        return true
      }

      return false
    })
    //
  };
  //

  // validate - 폼의 유효성 검사.
  // 사용법 : <input id="userId" name="userId" type="text" validate="required:true;dateISO:true;direction:top;" />
  // validate 어트리뷰트에 세미콜론(;)을 구분자로 하여 문자열로 입력함,
  // 배열의 경우range:[1,5] 처럼..입력함
  // script 내에서 KKPC.validate($('form'), function(response){}); 호출함
  // 주의 : required attribute가 없는데 계속 유효성 체크를 할 경우
  // jquery.validate.js 의 attributeRules 함수(851행 쯤..)에서
  // $element[0].getAttribute(method); 를 $element.attr(method); 로 변경
  this.validate = function ($form, callbackSuccess, callbackBeforeSubmit, callbackFailure, callbackUploadProgress) {
    var validator = $form.validate({
      ignore: null,
      focusCleanup: true,
      highlight: function (error, element) {
        if (typeof (element) === 'string') {
          // validate.js에서 defaultShowErrors() 함수의
          // this.settings.highlight.call(this, error, error.element,
          // this.settings.errorClass, this.settings.validClass); 처럼
          // 변경하여야 함.
          throw 'validate.js 가 재정의 되지 않았습니다.'
        }
        if (defaultSetup.errorViewType == 'tooltip') {
          if ($(element).data('elementname') != null) {
            var $displayEl = $(element).closest('form').find('[name="' + $(element).data('elementname') + '"]')
            $this.showTooltip($displayEl, error.message, $(element).data('validator-direction'))
          } else {
            $this.showTooltip($(element), error.message, $(element).data('validator-direction'))
          }
        }
      },
      unhighlight: function (element) {
        var $element = $(element)
        if ($element.data('elementname') != null) {
          $element = $element.closest('form').find('[name="' + $element.data('elementname') + '"]')
        }
        $element.removeClass('validator_error')
        if ($element.data('validator-tooltip') != null) {
          $element.data('validator-tooltip').hide()
        }
      },
      submitHandler: function (form) {
        return $this.submit($(form), callbackSuccess, callbackBeforeSubmit, callbackUploadProgress, callbackFailure)
      },
      invalidHandler: function (form, validator) {
        var errorCount = validator.numberOfInvalids()
        if (errorCount && errorCount > 0) {
          if (defaultSetup.errorViewType == 'tooltip') {
            for (var i = 0; i < errorCount; i++) {
              var msg = validator.errorList[i].message
              var $el = $(validator.errorList[i].element)
              var $displayEl = null
              if (validator.errorList[i].elementName != null) {
                $displayEl = $el.closest('form').find('[name="' + validator.errorList[i].elementName + '"]')
                if ($displayEl.length > 0) {
                  $el.data('elementname', validator.errorList[i].elementName)
                  $this.showTooltip($displayEl, msg, $el.data('validator-direction'))
                } else {
                  $this.showTooltip($el, msg, $el.data('validator-direction'))
                }
              } else {
                $this.showTooltip($el, msg, $el.data('validator-direction'))
              }
            }
          } else if (defaultSetup.errorViewType == 'alert') {
            $this.modal(validator.errorList[0].message, $this.messages.common_error_title)
          }
        }
        return false
      }
    })
    var $elements = $form.find('input, select, textarea').not(':submit, :reset, :image, [disabled]')
    $elements.each(function () {
      var $el = $(this)
      var str = $(this).attr('data-validate')
      try {
        if (str != null && str.length > 0) {
          var rules = str.split(';')
          for (var i = 0; i < rules.length; i++) {
            var name = $.trim(rules[i].split(':')[0])
            var value = rules[i].substring(rules[i].split(':')[0].length + 1) // 2014-12-04 변경
            var args = {}
            if (name == 'direction') { // 툴팁의 방향 top or bottom
              $el.data('validator-direction', value)
              continue
            } else if (name == '') {
              continue
            }
            if (value == 'true') {
              value = true
            } else if (value == 'false') {
              value = false
            } else if (value.substring(0, 1) == '[') { // 배열
              value = JSON.parse(value)
            } else if (value.substring(0, 1) == '{') { // Object
              // '를 "로 변경한다.
              value = JSON.parse(value.replace(/\'/g, '"'))
            }
            args[name] = value
            $el.rules('add', args)
          }
        }
      } catch (e) {
        $this.modal(e.message, $this.messages.common_error_title)
      }
    })
    return validator
  }
  //  showTooltip - tooltip
  // 사용법 : KKPC.showTooltip($el, msg, 'bottom');
  this.showTooltip = function ($element, message, direction) {
    var offset = $this.getOffset($element[0])
    var $tooltip = {}
    if ($element.data('validator-tooltip') == null) {
      if (direction == 'top') {
        // $tooltip = $('<div class="validator_t_wrap"><div class="validator_tooltips"><div class="validator_tt_ttbl"><table class="validator_tt_tbl" style="border-collapse:collapse;border:none"><tr><td class="validator_tt_tl"></td><td colspan="2" class="validator_tt_ct"></td><td class="validator_tt_tr"></td></tr><tr><td class="validator_tt_ml"></td><td class="validator_tt_mc"><!-- 내용 --><div class="validator_tt_cnt">' + message + '</div></td><td class="validator_tt_mc"><!-- 닫기 버튼 --><div class="validator_tt_btn"><span class="validator_btn_ttclose"><span>close</span></span></div></td><td class="validator_tt_mr"></td></tr><tr><td class="validator_tt_bl"></td><td colspan="2" class="validator_tt_cb"></td><td class="validator_tt_br"></td></tr></table></div><div class="validator_tt_btm"></div></div></div>');
        $tooltip = $('<div class="validator_t_wrap"><div class="validator_tooltips"><div class="validator_tt_ttbl"><table class="validator_tt_tbl" style="border-collapse:collapse;border:none"><tr><td class="validator_tt_mc"><!-- 내용 --><div class="validator_tt_cnt">' + message + '</div></td><td class="validator_tt_mc"><!-- 닫기 버튼 --><div class="validator_tt_btn"><span class="validator_btn_ttclose"><span>x</span></span></div></td></tr></table></div></div></div>')
        // $tooltip.css('left', offset.left + 10);
        // $tooltip.css('top', offset.top - 40 + 5);
        $tooltip.css('left', offset.left + 13)
        $tooltip.css('top', offset.top - 40 + 20)
        $(document.body).append($tooltip)
      } else {
        // $tooltip = $('<div class="validator_t_wrap"><div class="validator_tooltips_b"><div class="validator_tt_top"></div><div class="validator_tt_btbl"><table class="validator_tt_tbl" style="border-collapse:collapse;border:none"><tr><td class="validator_tt_tl"></td><td colspan="2" class="validator_tt_ct"></td><td class="validator_tt_tr"></td></tr><tr><td class="validator_tt_ml"></td><td class="validator_tt_mc"><!-- 내용 --><div class="validator_tt_cnt">' + message + '</div></td><td class="validator_tt_mc"><!-- 닫기 버튼 --><div class="validator_tt_btn"><span class="validator_btn_ttclose"><span>close</span></span></div></td><td class="validator_tt_mr"></td></tr><tr><td class="validator_tt_bl"></td><td colspan="2" class="validator_tt_cb"></td><td class="validator_tt_br"></td></tr></table></div></div></div>');
        $tooltip = $('<div class="validator_t_wrap"><div class="validator_tooltips_b"><div class="validator_tt_btbl"><table class="validator_tt_tbl" style="border-collapse:collapse;border:none"><tr><td class="validator_tt_mc"><!-- 내용 --><div class="validator_tt_cnt">' + message + '</div></td><td class="validator_tt_mc"><!-- 닫기 버튼 --><div class="validator_tt_btn"><span class="validator_btn_ttclose"><span>x</span></span></div></td></tr></table></div></div></div>')
        // $tooltip.css('left', offset.left + 10);
        // $tooltip.css('top', offset.top + $element.height() - 5);
        $tooltip.css('left', offset.left + 10)
        $tooltip.css('top', offset.top + $element.height())
        $(document.body).append($tooltip)
      }
      $tooltip.data('message', message)
      $element.data('validator-tooltip', $tooltip)
      $('.validator_btn_ttclose', $tooltip).on('click', function () {
        $tooltip.remove()
      })

      var timer = setTimeout(function () {
        clearTimeout(timer)
        $tooltip.remove()
      }, defaultSetup.tooltipTimer)
      $(window).bind('mousewheel', function() {
            	clearTimeout(timer)
        $tooltip.remove()
      })
    } else {
      $tooltip = $element.data('validator-tooltip')
      if ($element.data('validator-tooltip').data('message') == message) {
            	$element.focus()
            	 var offset = $this.getOffset($element[0])
            	 $tooltip = $element.data('validator-tooltip')
            	 if (direction == 'top') {
            		 // $tooltip.css('left', offset.left + 10);
            		 // $tooltip.css('top', offset.top - 40 + 5);
            		 $tooltip.css('left', offset.left + 13)
                 	 $tooltip.css('top', offset.top - 40 + 20)
            	 } else {
            		 // $tooltip.css('left', offset.left + 10);
            		 // $tooltip.css('top', offset.top + $element.height() - 5);
            		 $tooltip.css('left', offset.left + 10)
          $tooltip.css('top', offset.top + $element.height())
            	 }
        $tooltip.show()
      } else {
        $element.data('validator-tooltip').remove()
        $element.data('validator-tooltip', null)
        $this.showTooltip($element, message, direction)
      }
    }
    if ($element.closest('.modal-container').length > 0) {
      $tooltip.data('containerId', $element.closest('.modal-container').attr('id'))
    }
    return $tooltip
  }
  //  callAjax - ajax 호출 함수
  // 사용법 : callAjax('Services/GetFirstAddress.do', 'POST', {}, true, function
  // (responseText) { do something..});
  // 2018.07.06 김영신 수정
  // ajax로 보낼때 ContentType을 명시하지 않으면 디폴트로 아래처럼 ContentType이 넘어감.
  // application/x-www-form-urlencoded; charset=UTF-8
  // @RequestBody로 데이터를 넘길 경우 ContentType이 디폴트로 갈 경우 정보를 찾을 수 없음.
  // 따라서 callAjax 호출시 확인여부필요 >>> data 뒤에 isJsonType 파라미터추가, data를 JSON.stringify()로 감싸서 요청해야함.
  this.callAjax = function (url, type, data, isJsonType, callbackSuccess, callbackFailure) {
    	var tempData = data
    var deferred = $.Deferred()
    var timeData = {
      Time: new Date().toString('yyyy-MM-dd HH:mm:ss')
    }
    data = $.extend({}, timeData, data)

    // --------- 추가 2018.07.05 김영신 ---------
    var reqContentType = 'application/x-www-form-urlencoded; charset=UTF-8'

    if (isJsonType) {
        	// form submit (for double submit)
        	if (typeof data.UniqueKey !== 'undefined') {
        		tempData.Time = null
        	}
        	data = JSON.stringify(data)
        	reqContentType = 'application/json'
    }
    // for double submit check
    /* if(url.toLocaleLowerCase().indexOf('insert') > 0 || url.toLocaleLowerCase().indexOf('update') > 0){
        	if(doubleSubmitData.length > 0){
        		if(JSON.stringify(doubleSubmitData[0]) == JSON.stringify(tempData)){
        			doubleSubmitData = [];
            		doubleSubmitFlag = false;
        		}else{
        			doubleSubmitFlag = true;
        		}
        	}else{
    			doubleSubmitFlag = true;
        		doubleSubmitData.push(tempData);
        	}
        }else{
        	doubleSubmitFlag = true;
        }
        if(!doubleSubmitFlag) {
        	return deferred.promise();
        } */

    $.ajax({
      url: url,
      type: type,
      data: data,
      dataType: 'json',
      contentType: reqContentType,
      beforeSend: function (xhr, options) {
        if (options.type.toUpperCase() == 'GET') {
          if (window['CryptoJS'] != null && defaultSetup.useClientEncrypt && $.cookie('AES_KEY') != null) {
            var arr = (options.url).split('?')
            if (arr.length > 1) {
              var key = CryptoJS.enc.Utf8.parse($.cookie('AES_KEY'))
              var iv = CryptoJS.enc.Utf8.parse($.cookie('AES_IV'))
              var encrypted = CryptoJS.AES.encrypt(arr[1], key, { iv: iv, padding: CryptoJS.pad.Pkcs7 })
              options.url = arr[0] + '?EncryptedRequest=' + encrypted.ciphertext.toString()
            }
          }
          options.data = null // data is null for 'get'
        } else {
          if (options.data != null && window['CryptoJS'] != null && defaultSetup.useClientEncrypt && $.cookie('AES_KEY') != null) {
            var key = CryptoJS.enc.Utf8.parse($.cookie('AES_KEY'))
            var iv = CryptoJS.enc.Utf8.parse($.cookie('AES_IV'))
            var arr = (options.url).split('?')
            var data = (options.data)
            if (arr.length > 1) {
              options.data = arr[1] + '&' + data
              options.url = arr[0]
              data = options.data
            }
            var encrypted = CryptoJS.AES.encrypt(data, key, { iv: iv, padding: CryptoJS.pad.Pkcs7 })
            var encryptedObj = {
                        		'EncryptedRequest': encrypted.ciphertext.toString()
            }
            options.data = 'EncryptedRequest=' + encrypted.ciphertext.toString()
            // options.data = JSON.stringify(encryptedObj);
            debugger
          }
        }
        // console.log('AES_KEY : ' + $.cookie('AES_IV'));
        // console.log('AES_IV : ' + $.cookie('AES_IV'));
      },
      success: function (response, status, xhr) {
        preProccessSubmit(response)
        // console.log(response);
        if (callbackSuccess != null) {
          callbackSuccess(response, status, xhr)
        }
            	xhr.setRequestHeader('Content-Type', 'application/x-www-form-urlencoded')
        if (response.IsSucceed) {
          deferred.resolve(response)
        } else {
          deferred.reject(response)
        }
      },
      error: function (xhr, status, errorThrown) {
        if (callbackFailure != null) {
          callbackFailure(xhr, status, errorThrown)
        } else {
                	// 서버에러 중복 띄우는거 방지
                	// ex) updateSession 을 주기적으로 호출하면서 modal을 여러개 띄우는 경우 발생
                	if ($('.modal-container').length > 0) {
                		if ($('.modal-container').hasClass('alert') && $('.modal-container').find('.ui-dialog-content').html().indexOf($this.messages.common_server_error) == -1) {
                			$this.modal($this.messages.common_server_error, $this.messages.common_error_title)
                		}
                	} else {
                		$this.modal($this.messages.common_server_error, $this.messages.common_error_title)
                	}
        }
            	xhr.setRequestHeader('Content-Type', 'application/x-www-form-urlencoded')
        deferred.reject()
      }
    })

    // --------- 추가 2018.07.06 김영신 ---------

    return deferred.promise()
  }
  //

  //  callSjax - 동기 호출 함수
  // 2018.07.06 김영신 수정
  // sjax로 보낼때 ContentType을 명시하지 않으면 디폴트로 아래처럼 ContentType이 넘어감.
  // application/x-www-form-urlencoded; charset=UTF-8
  // @RequestBody로 데이터를 넘길 경우 ContentType이 디폴트로 갈 경우 정보를 찾을 수 없음.
  // 따라서 callSjax 호출시 확인여부필요 >>> data 뒤에 isJsonType 파라미터추가, data를 JSON.stringify()로 감싸서 요청해야함.
  this.callSjax = function (url, type, data, isJsonType, callbackSuccess, callbackFailure) {
    var deferred = $.Deferred()

    // --------- 추가 2018.07.06 김영신 ---------
    var reqContentType = 'application/x-www-form-urlencoded; charset=UTF-8'

    if (isJsonType) {
        	data = JSON.stringify(data)
        	reqContentType = 'application/json'
    }

    $.ajax({
      url: url,
      type: type,
      data: data,
      async: false,
      dataType: 'json',
      contentType: reqContentType,
      beforeSend: function (xhr, options) {
        if (options.type.toUpperCase() == 'GET') {
          if (window['CryptoJS'] != null && defaultSetup.useClientEncrypt && $.cookie('AES_KEY') != null) {
            var arr = (options.url).split('?')
            if (arr.length > 1) {
              var key = CryptoJS.enc.Utf8.parse($.cookie('AES_KEY'))
              var iv = CryptoJS.enc.Utf8.parse($.cookie('AES_IV'))
              var encrypted = CryptoJS.AES.encrypt(arr[1], key, { iv: iv, padding: CryptoJS.pad.Pkcs7 })
              options.url = arr[0] + '?EncryptedRequest=' + encrypted.ciphertext.toString()
            }
          }
          options.data = null // data is null for 'get'
        } else {
          if (options.data != null && window['CryptoJS'] != null && defaultSetup.useClientEncrypt && $.cookie('AES_KEY') != null) {
            var key = CryptoJS.enc.Utf8.parse($.cookie('AES_KEY'))
            var iv = CryptoJS.enc.Utf8.parse($.cookie('AES_IV'))
            var arr = (options.url).split('?')
            var data = (options.data)
            if (arr.length > 1) {
              options.data = arr[1] + '&' + data
              options.url = arr[0]
              data = options.data
            }
            var encrypted = CryptoJS.AES.encrypt(options.data, key, { iv: iv, padding: CryptoJS.pad.Pkcs7 })
            options.data = 'EncryptedRequest=' + encrypted.ciphertext.toString()
          }
        }
      },
      success: function (response, status, xhr) {
        preProccessSubmit(response)
        if (callbackSuccess != null) {
          callbackSuccess(response, status, xhr)
        }
            	xhr.setRequestHeader('Content-Type', 'application/x-www-form-urlencoded')
        if (response.IsSucceed) {
          deferred.resolve(response)
        } else {
          deferred.reject(response)
        }
      },
      error: function (xhr, status, errorThrown) {
        if (callbackFailure != null) {
          callbackFailure(xhr, status, errorThrown)
        } else {
          $this.modal($this.messages.common_server_error, $this.messages.common_error_title)
        }
            	xhr.setRequestHeader('Content-Type', 'application/x-www-form-urlencoded')
        deferred.reject()
      }
    })
    // --------- 추가 2018.07.05 김영신 ---------
  }
  //

  //  submit - 폼의 서밋
  // 2018.07.31 김영신 수정
  // submit 할때 ContentType을 명시하지 않으면 디폴트로 아래처럼 ContentType이 넘어감.
  // application/x-www-form-urlencoded; charset=UTF-8
  // @RequestBody로 데이터를 넘길 경우 ContentType이 디폴트로 갈 경우 정보를 찾을 수 없음.
  // 따라서 submit 호출시 확인여부필요 >>> data 뒤에 isJsonType 파라미터추가, data를 JSON.stringify()로 감싸서 요청하는 부분은 jquery.form.js .
  this.submit = function ($form, isJsonType, callbackSuccess, callbackBeforeSubmit, callbackUploadProgress, callbackFailure) {
    var deferred = $.Deferred()

    // --------- 추가 2018.07.31 김영신 ---------
    var reqContentType = 'application/x-www-form-urlencoded; charset=UTF-8'

    if (isJsonType) {
        	data = JSON.stringify(data)
        	reqContentType = 'application/json'
    }

    $form.ajaxSubmit({
      dataType: 'json',
      type: 'POST',
      contentType: reqContentType,
      success: function (response, statusText, xhr) {
        preProccessSubmit(response, $form)
        if (callbackSuccess != null) {
          callbackSuccess(response, status, xhr)
        }
                	xhr.setRequestHeader('Content-Type', 'application/x-www-form-urlencoded')
        if (response.IsSucceed) {
          deferred.resolve(response)
        } else {
          deferred.reject(response)
        }
      },
      encrypt: function (sourceData) {
        if (sourceData != null && window['CryptoJS'] != null && defaultSetup.useClientEncrypt && $.cookie('AES_KEY') != null) {
          var key = CryptoJS.enc.Utf8.parse($.cookie('AES_KEY'))
          var iv = CryptoJS.enc.Utf8.parse($.cookie('AES_IV'))
          var encrypted = CryptoJS.AES.encrypt(sourceData, key, { iv: iv, padding: CryptoJS.pad.Pkcs7 })
          return 'EncryptedRequest=' + encrypted.ciphertext.toString()
        } else {
          return sourceData
        }
      },
      beforeSerialize: function($form, options) {
      },
      beforeSubmit: function (arr, $form, options) {
        for (var i = 0; i < arr.length; i++) {
          if (arr[i].type == 'file') { continue }
          arr[i].value = $.trim(arr[i].value)
        }
        if (callbackBeforeSubmit != null) {
          callbackBeforeSubmit(arr, $form, options)
        }
      },
      uploadProgress: function (event, position, total, percentComplete) {
        if (callbackUploadProgress != null) {
          callbackUploadProgress(event, position, total, percentComplete)
        }
      },
      error: function (xhr, status, errorThrown) {
        if (callbackFailure != null) {
          callbackFailure(xhr, status, errorThrown)
        } else {
          $this.modal($this.messages.common_server_error, $this.messages.common_error_title)
        }
                	xhr.setRequestHeader('Content-Type', 'application/x-www-form-urlencoded')
        deferred.reject()
      }
    })
    // --------- 추가 2018.07.31 김영신 ---------

    return deferred.promise()
  }
  //

  //  afterSubmitProccess - KKPCCommon.js 가 아닌 외부의 submit으로 json 결과를 받은 후 preProccessSubmit 함수를 태우고자 할경우에만 쓴다.
  this.afterSubmitProccess = function (responseText, $form) {
    preProccessSubmit(responseText, $form)
  }
  //

  //  modal - 모달 다이얼로그
  this.modal = function (text, title, callbackClose) {
    if (title == null | title == '') {
      title = $this.messages.common_info_title
    }
    if (defaultSetup.modalType == 'alert') {
      alert(text)
      if (callbackClose != null) {
        callbackClose()
      }
    } else {
      var parent = getParent(window)
      var $content = parent.$('<div><a href="#"></a></div>')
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
          if (callbackClose != null) {
            callbackClose(event, ui)
          }
          // back 단에서 오류가 발생한 경우 hide 해줌.
          RSMS.hideLoading()
        },
        buttons: {
          '확인': function () {
            $content.dialog('close')
            $content.closest('.modal-container').remove()
          }
        }
      })
      var max_zIndex = 99999
      $('.modal-container').each(function () {
        var zIndex = parseInt($(this).css('z-index'))
        max_zIndex = Math.max(max_zIndex, zIndex)
      })
      $content.parent().addClass('modal-container').addClass('alert').css('z-index', max_zIndex + 2)
      $content.parent().next().css('z-index', max_zIndex + 1)
      $content.parent().find('button:last').focus()
      return $content
    }
  }
  //

  //  confirmUI - 컨펌 다이얼로그
  this.confirmUI = function (text, title, callbackOkClose, callbackCancelClose) {
    if (title == null | title == '') {
      title = $this.messages.common_info_title
    }
    if (defaultSetup.modalType == 'alert') {
      if (confirm(text)) {
        if (callbackOkClose != null) {
          callbackOkClose()
        }
      } else {
        if (callbackCancelClose != null) {
          callbackCancelClose()
        }
      }
    } else {
      var parent = getParent(window)
      var $content = parent.$('<div><a href="#"></a></div>')
      $content.append(text)

      $content.dialog({
        autoOpen: true,
        title: title,
        resizable: false,
        closeOnEscape: false,
        modal: true,
        buttons: {
          '확인': function () {
            $content.dialog('close')
            $content.closest('.modal-container').remove()

            if (callbackOkClose != null) {
              callbackOkClose()
            }
            // back 단에서 오류가 발생한 경우 hide 해줌.
            RSMS.hideLoading()
          },
          '취소': function () {
            $content.dialog('close')
            $content.closest('.modal-container').remove()
            if (callbackCancelClose != null) {
              callbackCancelClose()
            }
            // back 단에서 오류가 발생한 경우 hide 해줌.
            RSMS.hideLoading()
          }
        }
      })
      var max_zIndex = 99999
      $('.modal-container').each(function () {
        var zIndex = parseInt($(this).css('z-index'))
        max_zIndex = Math.max(max_zIndex, zIndex)
      })

      if (title == '경고') {
            	// $content.parent().find('.ui-dialog-titlebar').addClass('alert-titlebar');
            	$content.parent().find('.ui-dialog-content').addClass('alert-content')
        $content.parent().css('width', 'auto')
      }

      $content.parent().addClass('modal-container').addClass('confirm').css('z-index', max_zIndex + 2)
      $content.parent().next().css('z-index', max_zIndex + 1)
      $content.parent().find('button:last').focus()
      return $content
    }
  }
  //

  //  modalDialog - 팝업을 띄웁니다.
  // 1. 모달 호출
  // $('#btn').click(function () {
  // var options = {
  //    url: '',
  //    width: 576,
  //    height: 670,
  //    closeCallback: null,
  //    openCallback: null, //selector
  //    title: '',
  //    data: {},
  //    visible : true,
  //    modal: true
  // };
  //    var $dialog = KKPC.modalDialog(options);
  //    function okCallback($dialog) {
  //        if ($dialog.data('data') != null) {
  //           something....
  //        }
  //    }
  // });
  // 2. parent 로 값 전달
  //  모달에서 부모페이지로 데이터를 전달 하는 방법은..
  //  $(this).closest('.modal-container').data('data', somedata);
  // 3. 프로그램적으로 모달을 닫기 위해서는 KKPC.modalDialogCloseClick(containerId); 함수를 호출한다.
  // 4. modalDialog 함수의 매개변수로 입력된 options 개체에 접근하는 방법은
  // iframe 을 사용하지 않을경우
  // var $container = $('#fileupload').closest('div[id^=container_]');
  // iframe 을 사용할 경우
  // var $container = window.top.$('#' + $.getUrlVar('containerId'));
  // $container.data('optinos');
  // ***** 2018-08-16 김영신 추가 options에 visible이 false로 되어있을 경우에만 display none을 하며 그럴 경우 1개이상의 데이터반환시 show()를 해주어야 정상작동함.
  this.modalDialog = function (options) {
    var defaults = {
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

    var dt = new Date().getTime()
    var opts = $.extend({}, defaults, options)
    if (opts.width > opts.maxWidth) {
      opts.maxWidth = opts.width
    }
    if (opts.height > opts.maxHeight) {
      opts.maxHeight = opts.height
    }
    if (opts.width < opts.minWidth) {
      opts.minWidth = opts.width
    }
    if (opts.height < opts.minHeight) {
      opts.minHeight = opts.height
    }
    opts.data.containerId = 'container_' + dt.toString()
    opts.url = opts.url + '?containerId=' + opts.data.containerId + '&width=' + opts.width + '&height=' + opts.height

    var parent = getParent(window)
    var $container = null
    var $content = null
    var $dialog = null
    if (opts.iframe) {
      var $iframe = $('<iframe frameborder="0" width="100%" marginheight="0" marginwidth="0" scrolling="no" src=""/>')
      $iframe.attr('height', opts.height - 60)
      $content = $('<div id="content_' + dt.toString() + '" class="modalContent scrollbar" style="overflow-x:none; overflow-y:auto;width:100%; padding:0 0 0 0;" />')
      $dialog = $content.dialog({
        autoOpen: true,
        title: opts.title,
        resizable: opts.resizable,
        minHeight: opts.minHeight,
        maxHeight: opts.maxHeight,
        minWidth: opts.minWidth,
        maxWidth: opts.maxWidth,
        modal: opts.modal,
        width: opts.width,
        height: convertHeightToIntFromPercent(opts.height),
        closeOnEscape: false
      }).dialogExtend({
        'closable': true,
        'maximizable': opts.maximizable,
        'minimizable': opts.minimizable,
        'collapsable': opts.collapsable,
        'dblclick': opts.dblclick,
        'titlebar': false,
        'minimizeLocation': 'left',
        'minimizeTitleWidth': opts.minimizeTitleWidth,
        'icons': {
          'close': 'ui-icon-closethick',
          'maximize': 'ui-icon-arrow-4-diag',
          'minimize': 'ui-icon-minus',
          'collapse': 'ui-icon-triangle-1-s',
          'restore': 'ui-icon-newwin'
        },
        'maximize': function (evt, dlg) {
          $(evt.target).trigger('dialogresizestop', {
            size:
                        {
                          width: $(evt.target).width(),
                          height: $(evt.target).height()
                        }
          })
        },
        'restore': function (evt, dlg) {
          $(evt.target).trigger('dialogresizestop', {
            size:
                        {
                          width: $(evt.target).width(),
                          height: $(evt.target).height()
                        }
          })
        }
      })

      $container = $content.parent('div')
      $container.attr('id', 'container_' + dt.toString())
      $container.addClass('modal-container').addClass('popup')
      $container.data('options', opts)
      $content.append($iframe)
      $iframe.attr('src', opts.url)

      $content.prev().find('button').click(function (e) {
        e.preventDefault()
        if (opts.closeCallback) {
          opts.closeCallback($container)
        }
        $content.dialog('close')
        triggerCloseModal($container)
        var refreshIntervalId = setInterval(function () {
          $container.remove()
          $('input').focus()
          clearInterval(refreshIntervalId)
        }, 1000)
      })

      $container.bind('dialogdragstart', function () {
        $('.validator_t_wrap').each(function (index) {
          if ($(this).data('containerId') == $container.attr('id')) {
            $(this).remove()
          }
        })
      })
      $content.find('input, textarea, select').not(':disabled,:hidden').first().focus()
      if (opts.openCallback) {
        opts.openCallback($container)
      }
    } else {
      $content = $('<div id="content_' + dt.toString() + '" class="modalContent scrollbar" style="overflow-x:none; overflow-y:auto; width:100%; padding:0 0 0 0;" >')
      $.ajax({
        url: opts.url,
        beforeSend: function () {
        },
        dataType: 'html',
        success: function (data) {
          /*
                    부모페이지에서 넘겨준 데이타를 팝업페이지에서 넘겨주기 전에 append 하기 때문에 팝업페이지에서 데이타를 못 보여줍니다.
                    */
          $dialog = $content.dialog({
            autoOpen: true,
            title: opts.title,
            resizable: opts.resizable,
            minHeight: opts.minHeight,
            maxHeight: opts.maxHeight,
            minWidth: opts.minWidth,
            maxWidth: opts.maxWidth,
            modal: opts.modal,
            width: opts.width,
            height: convertHeightToIntFromPercent(opts.height),
            closeOnEscape: false
          }).dialogExtend({
            'closable': true,
            'maximizable': opts.maximizable,
            'minimizable': opts.minimizable,
            'collapsable': opts.collapsable,
            'dblclick': opts.dblclick,
            'titlebar': false,
            'minimizeLocation': 'left',
            'minimizeTitleWidth': opts.minimizeTitleWidth,
            'icons': {
              'close': 'ui-icon-closethick',
              'maximize': 'ui-icon-arrow-4-diag',
              'minimize': 'ui-icon-minus',
              'collapse': 'ui-icon-triangle-1-s',
              'restore': 'ui-icon-newwin'
            },
            'maximize': function (evt, dlg) {
              $(evt.target).trigger('dialogresizestop', {
                size:
                                {
                                  width: $(evt.target).width(),
                                  height: $(evt.target).height()
                                }
              })
            },
            'restore': function (evt, dlg) {
              $(evt.target).trigger('dialogresizestop', {
                size:
                                {
                                  width: $(evt.target).width(),
                                  height: $(evt.target).height()
                                }
              })
            }
          })

          $container = $content.parent('div')
          $container.attr('id', 'container_' + dt.toString())
          // 2018-08-16 김영신 visible 옵션 추가
          if (options.visible != null && !options.visible) {
                    	$container.attr('style', $container.attr('style').split('block').join('none'))
          }
                	// ----------------------------------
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
          $container.bind('dialogdragstart', function () {
            $('.validator_t_wrap').each(function (index) {
              if ($(this).data('containerId') == $container.attr('id')) {
                $(this).remove()
              }
            })
          })
          $(window).scroll(function (event) {
            $('.validator_t_wrap').each(function (index) {
              if ($(this).data('containerId') == $container.attr('id')) {
                $(this).remove()
              }
            })
          })
          $content.find('input, textarea, select').not(':disabled,:hidden').first().focus()
          if (opts.openCallback) {
            opts.openCallback($container)
          }
        }
      })
    };

    function convertHeightToIntFromPercent(percent) {
      if (!Number(percent) && percent.substring(percent.length - 1) == '%') {
        return $('body').height() * 0.01 * parseInt(percent.substring(0, percent.length - 1))
      } else {
        return percent
      }
    }
    return $content
  }
  //

  //  modalDialogCloseClick - 모달을 닫기 위해서는 이 함수를 호출 한다.
  this.modalDialogCloseClick = function (containerId) {
    if ($.getUrlVar('containerId') != '' && $.getUrlVar('containerId') != null) { // iframe
      var $container = $(parent.document).find('#' + containerId)
      $container.children().first().find('button').trigger('click')
      triggerCloseModal($container)
    } else { // inline
      if (!containerId) {
        $this.modal('containerId를 입력하십시오.', $this.messages.common_error_title)
      } else {
        var $container = $(parent.document).find('#' + containerId)
        triggerCloseModal($container)
        $container.children().first().find('button').trigger('click')
        $container.remove()
      }
    }
  }
  //

  //  getMessage - {0}{1} 형식의 포맷화된 문자열을 값을 채워 반환합니다.
  this.getMessage = function (text, params) {
    function format(source, params) {
      if (arguments.length === 1) {
        return function () {
          var args = $.makeArray(arguments)
          args.unshift(source)
          return format.apply(this, args)
        }
      }
      if (arguments.length > 2 && params.constructor !== Array) {
        params = $.makeArray(arguments).slice(1)
      }
      if (params.constructor !== Array) {
        params = [params]
      }
      $.each(params, function (i, n) {
        source = source.replace(new RegExp('\\{' + i + '\\}', 'g'), function () {
          return n
        })
      })
      return source
    };

    var theregex = /\$?\{(\d+)\}/g
    text = format(text.replace(theregex, '{$1}'), params)
    return text
  }
  //

  //  bindListData - list 데이터를 그리드 형태로 바인딩합니다
  this.bindListData = function (listData, options) {
    var defaults = {
      prefix: '',
      $parent: '',
      $templete: null, // 필수 입력 사항입니다. 일반적인 table의 경우 tbody내부의 tr 한개...
      $container: null // 필수 입력 사항입니다. 일반적인 table의 경우 tbody
    }
    var opts = $.extend({}, defaults, options)
    if (opts.$templete == null || opts.$templete.length == 0) {
      $this.modal('템플릿의 기준이 될 selector를 입력 하십시오.', $this.messages.common_error_title)
      return false
    }
    if (opts.$container == null || opts.$container.length == 0) {
      $this.modal('데이터를 바인딩 할 container selector를 입력 하십시오.', $this.messages.common_error_title)
      return false
    }

    var $item = $(opts.$templete[0].outerHTML) // 기준 템플릿을 하나 복사한다.
    opts.$container.empty()

    for (var i = 0; i < listData.length; i++) {
      var $clone = $item.clone()
      $this.bindObjectData(listData[i], {
        prefix: opts.prefix,
        $parent: $clone
      })
      opts.$container.append($clone[0].outerHTML)
    }
  }
  //

  //  bindObjectData - object 형식의 데이터를 html 컨트롤에 바인딩합니다. 특정 요소의 자식컨트롤에 바인딩 하기 위해서는 $parent 에 값을 넣으세요
  this.bindObjectData = function (data, options) {
    var opts = {}
    if (options) {
      var defaults = {
        prefix: '',
        $parent: $('body')
      }
      opts = $.extend({}, defaults, options)
    } else {
      opts = {
        prefix: '',
        $parent: $('body')
      }
    }
    $.each(data, function (name, value) {
      var $obj = null
      if (Array.isArray(value)) {
        for (var i = 0; i < value.length; i++) {
          var subOpts = {
            prefix: name + '[' + i + '].',
            $parent: opts.$parent
          }
          $this.bindObjectData(value[i], subOpts)
        }
      }
      if (opts.$parent == '') {
        $obj = $('[name="' + (opts.prefix != '' ? opts.prefix : '') + name + '"]')
      } else {
        $obj = opts.$parent.find('[name="' + (opts.prefix != '' ? opts.prefix : '') + name + '"]')
      }
      if ($obj.length == 0) {
        if (opts.$parent == '') {
          $obj = $('#' + (opts.prefix != '' ? opts.prefix : '') + name)
        } else {
          $obj = opts.$parent.find('#' + (opts.prefix != '' ? opts.prefix : '') + name)
        }
      }
      if ($obj.length > 0) {
        $obj.each(function () {
          if ($(this).is(':radio')) {
            $(this).each(function () {
                        	if (value != null) {
	                            if ($(this).val() == value || value.toLowerCase() == 'true') {
	                                $(':radio[name="' + $(this).attr('name') + '"]').each(function () {
	                                    $(this).data('checked', false)
	                                })
	                                $(this)[0].checked = true
	                                $(this).data('checked', true)
	                                $(this).trigger('change')
	                            }
                        	}
            })
          }
          if ($(this).is(':checkbox')) {
            if ($(this).length) {
              if (value != null) {
                var arr = value.split(',')
                $(this).each(function () {
                  for (var i = 0; i < arr.length; i++) {
                    if (arr[i].toLowerCase() == 'n') {
                      $(this)[0].checked = false
                      $(this).val('N')
                    } else if (arr[i].toLowerCase() == 'y') {
                      $(this)[0].checked = true
                      $(this).val('Y')
                    } else if ($(this).val() == arr[i] || arr[i].toLowerCase() == 'true') {
                      $(this)[0].checked = true
                    }
                    $(this).trigger('change')
                  }
                })
              }
            }
          }
          if ($(this).is(':password')) {
            $(this).val('')
          }
          if ($(this).is('input, select, textarea') && !$(this).is(':radio') && !$(this).is(':checkbox')) {
                   	 	if ($(this).attr('data-unitcode') == 'amt') {
                        	if (typeof $(this).attr('data-pownum') !== 'undefined') {
                            	var operandValue = Math.pow(10, $(this).attr('data-pownum'))
                            	$(this).val($this.htmlDecode(Math.round(value / operandValue)))
                        	} else {
                            	$(this).val($this.htmlDecode(value))
                        	}
            } else {
                        	$(this).val($this.htmlDecode(value))
            }

                    	// 2019-04-24 김영신 수정
                    	// $(this).val( $.trim($this.htmlDecode(value)));
                    	// 2019-05-31 추가
                    	$(this).trigger('change')
            $(this).attr('data-' + name.toLowerCase(), value)
          }
          if ($(this).is('img')) {
            $(this).attr('src', '/uploadFiles' + value)
          }
          if ($(this).is('span,label')) {
            // $(this).html($this.changeBr(value));
            // 2019-04-24 김영신 수정
            // $(this).html($.trim($this.changeBr(value)));
                    	// 2019-05-31 추가 2020-04-23 갱신
            if ($(this).attr('data-unitcode') == 'amt') {
                        	if (typeof $(this).attr('data-pownum') !== 'undefined') {
                            	var operandValue = Math.pow(10, $(this).attr('data-pownum'))
                        		$(this).html(KKPC.changeBr(KKPC.numberWithComma(Math.round(value / operandValue))))
                        	} else {
                        		$(this).html(KKPC.changeBr(KKPC.numberWithComma(value)))
                        	}
            } else if ($(this).attr('data-unitcode') == 'date') {
                        	var dateFormat = 'yyyy-MM-dd'
                        	if ($(this).attr('data-dateformat') == 'd') {
                        		dateFormat = 'yyyy-MM-dd'
                        	} else if ($(this).attr('data-dateformat') == 'M') {
                        		dateFormat = 'yyyy-MM'
                        		if (value != null) {
                            		if (value.length < 8) {
                            			value = value + '01'
                            		}
                        		}
                        	}
                        	$(this).html($this.convertToDate(value).toString(dateFormat))
            } else {
                        	// 2019-12-10 pnsBindObject 취합
                        	if ($.isNumeric(value)) {
                 			   var roundValue = 1 // default는 소수점 아래 1자리 > data-round 속성에서 필요에 따라 변경가능함
            				   if (typeof $(this).attr('data-round') !== 'undefined') {
            					   roundValue = $(this).attr('data-round')
            				   }
	                    		 if (value % 1 === 0) {
	                    			// float
				                        if (typeof $(this).attr('data-mnthcode') !== 'undefined' || typeof $(this).attr('data-rtcode') !== 'undefined') {
				                        	if ($(this).attr('data-unitcode') == '%') {
					                        	$(this).html(KKPC.changeBr(parseFloat(value).toFixed(roundValue)) + '%')
				                        	} else {
					                        	 $(this).html(KKPC.changeBr(parseFloat(value).toFixed(roundValue)))
				                        	}
				                        } else {
				                            // int
				                        	if ($(this).attr('data-unitcode') == '%') {
				                        		$(this).html(KKPC.changeBr(value) + '%')
				                        	} else {
			                        			$(this).html(KKPC.changeBr(value))
				                        	}
				                        }
	                    		   } else {
	                    		       // float
	                    			   if ($(this).attr('data-unitcode') == '%') {
	                    				   $(this).html(KKPC.changeBr(parseFloat(value).toFixed(roundValue)) + '%')
	                    			   } else {
	                    				   $(this).html(KKPC.changeBr(parseFloat(value).toFixed(roundValue)))
	                    			   }
	                    		   }
                        	} else {
                        		$(this).html(KKPC.changeBr(value))
                        	}
            }
            $(this).attr('data-' + name.toLowerCase(), value)
          }
          if ($(this).is('pre')) {
            $(this).html(value)
            // 2019-04-24 김영신 수정
                    	// $(this).html($.trim(value));
          }
        })
        // 추가
        if (typeof options.minusDataStyle !== 'undefined') {
                	if (value < 0) {
        				if (!$obj.hasClass(options.minusDataStyle.class)) {
        	            	$obj.addClass(options.minusDataStyle.class)
        				}
        			} else if (value > 0 || value != '') {
        				if ($obj.hasClass(options.minusDataStyle.class)) {
        					$obj.removeClass(options.minusDataStyle.class)
        				}
        			}
        }
      }
    })
  }
  //

  //  changeBr - 캐리지 리턴 대신 br 태크를 삽입한다
  this.changeBr = function (str) {
    if (typeof str === 'string') {
      if (str == null || str == '') { return '' }
      return str.replace(/\n/g, '<br/>')
    } else if (typeof str === 'boolean') {
      return str.toString()
    } else {
      return str
    }
  }
  //

  //  htmlDecode - Script 단에서 인코딩된 html을 decoding 합니다.
  this.htmlDecode = function (str) {
    if (typeof str !== 'string' || str == null) return str
    // 순서 매우 중요함...
    return str.replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&').replace(/&quot;/g, "'")
  }
  //

  //  bindSelect -  select 에다가 바인딩 합니다.
  //   containsZeroIndex 가 true 이면 $target의 0 index의 아이템은 제거하지 않습니다.
  this.bindSelect = function ($target, url, method, data, containsZeroIndex, key, value, callback) {
    $this.callAjax(url, method, data, function (response) {
      if (response.IsSucceed) {
        if (containsZeroIndex) {
          $target.find('option:not(:eq(0))').remove()
        } else {
          $target.find('option').remove()
        }
        var data = response.Data
        if (data.length > 0) {
          for (var i = 0; i < data.length; i++) {
            $target.append('<option value="' + data[i][key] + '">' + data[i][value] + '</option>')
          }
        }

        if (callback != null) {
          callback(response)
        }
      }
    })
  }
  //

  //  bindSelectDummy - select 에다가 빈 값을 바인딩 합니다.
  this.bindSelectDummy = function ($target, message) {
    $target.find('option').remove()
    $target.append('<option value="">' + message + '</option>')
  }
  //

  //  convertToDate - 문자열을 Date 형식으로 바꿉니다. 입력 매개변수의 포맷은 yyyyMMdd 또는 yyyy-MM-dd 또는 yyyy-MM-dd HH:mm:ss
  this.convertToDate = function (data) {
    var date = ''
    var y = null
    var m = null
    var d = null
    var hh = null
    var mm = null
    var ss = null
    var arrDate
    if (typeof (data) === 'string') {
      try {
        if (data.length == 10) {
          if (data.indexOf('-') > 0) {
            arrDate = data.split('-')
            y = arrDate[0]
            m = parseInt(arrDate[1]) - 1
            d = arrDate[2]
          } else if (data.indexOf('/') > 0) {
            arrDate = data.split('/')
            y = arrDate[2]
            m = parseInt(arrDate[0]) - 1
            d = arrDate[1]
          } else {
            return ''
          }
          // if (parseInt(y) < 1000) {
          //    alert('년도의 값은 1000 이상이어야 합니다.');
          //    return '';
          // }
          // return new Date(y, m, d, 0, 0, 0).toString('yyyy-MM-dd HH:mm:ss');
          return new Date(y, m, d, 0, 0, 0)
        } else if (data.length >= 10) {
          if (data.indexOf('-') > 0) {
            arrDate = data.split('-')
            y = arrDate[0]
            m = parseInt(arrDate[1]) - 1

            var arrDateTime = arrDate[2].split(':')
            d = arrDate[2].split(' ')[0]
            hh = arrDate[2].split(' ')[1].split(':')[0]
            mm = arrDateTime[1]
            ss = arrDateTime[2].split('.')[0]
          } else if (data.indexOf('/') > 0) {
            arrDate = data.split('/')
            y = arrDate[2]
            m = parseInt(arrDate[0]) - 1
            d = arrDate[1]
          } else if (data.indexOf('-') < 0 && data.indexOf('/') < 0) {
                    	y = data.substr(0, 4)
            m = parseInt(data.substr(4, 2)) - 1

            d = data.substr(6, 2)
            hh = data.substr(8, 2)
            mm = data.substr(10, 2)
            ss = data.substr(12, 2)
          } else {
            return ''
          }
          // if (parseInt(y) < 1000) {
          //    alert('년도의 값은 1000 이상이어야 합니다.');
          //    return '';
          // }
          // return new Date(y, m, d, hh, mm, ss).toString('yyyy-MM-dd HH:mm:ss');
          return new Date(y, m, d, hh, mm, ss)
        } else if (data.indexOf('오전') > 0 || data.indexOf('오후') > 0) {
          if (data.indexOf('오전') > 0) {
            return $this.convertToDate(data.replace('오전 ', ''))
          } else {
            return $this.convertToDate(data.replace('오후 ', '')).addHours(12)
          }
        }
      } catch (e) {
      }
      var isTrue = false
      date = new Date(data)
      if (Object.prototype.toString.call(date) === '[object Date]') {
        if (isNaN(date.getTime())) {
          isTrue = false
        } else {
          isTrue = true
        }
      } else {
        isTrue = false
      }
      if (isTrue) {
        // return new Date(date.getFullYear(), date.getMonth(), date.getDate(), date.getHours(), date.getMinutes(), date.getSeconds()).toString('yyyy-MM-dd HH:mm:ss');
        return new Date(date.getFullYear(), date.getMonth(), date.getDate(), date.getHours(), date.getMinutes(), date.getSeconds())
      }
      try {
        if (data.length == 8) {
          y = data.substring(0, 4)
          m = parseInt(data.substring(4, 6)) - 1
          d = data.substring(6)
          date = new Date(y, m, d, 0, 0, 0)
        } else if (data.length == 19 || data.length == 18) {
          arrDate = data.split('-')
          y = arrDate[0]
          m = parseInt(arrDate[1]) - 1
          d = arrDate[2].substring(0, 2)
          var arrTime = arrDate[2].substring(3).split(':')
          date = new Date(arrDate[0], arrDate[1] - 1, arrDate[2].substring(0, 2), arrTime[0], arrTime[1], arrTime[2]).toString('yyyy-MM-dd HH:mm:ss')
        }
        if (y == date.getFullYear() && m == date.getMonth() && d == date.getDate()) {
          return date
        }
      } catch (e) {
        return ''
      }
    }
    return ''
  }

  // 숫자형식을 #,###
  this.numberWithComma = function(data) {
    	if (typeof (data) === 'string') {
      return data.replace(/\B(?=(\d{3})+(?!\d))/g, ',')
    	} else if (typeof (data) === 'number') {
    		return data.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ',')
    	} else {
    		if (data == null) {
    			return ''
    		} else {
        		throw 'Invalid data'
    		}
    	}
  }

  this.capitalize = function(data) {
    	if (typeof data === 'string') {
        	return data.charAt(0).toUpperCase() + data.slice(1)
    	} else {
    		throw 'Invalid data'
    	}
  }

  //  convertDateFromCSharpDate - c#의 날자 형식을 Date 형식으로 바꿉니다. 입력 매개변수의 포맷은 /Date(1323010800000)/
  this.convertDateFromCSharpDate = function (data) {
    if (data.length != 21) {
      throw 'Invalid data'
    }
    return new Date(parseInt(data.substring(6, data.length - 2)))
  }
  //

  //  formatFileSize - 파일크기를 포맷화 한다.
  this.formatFileSize = function (bytes) {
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
  //

  //  showImage - 이미지 뷰어 jquery.blockUI.js jquery.imageView.js 필요 http://4coder.info/en/
  this.showImage = function (imageFilePath, imageWidth, imageHeight) {
    var dt = new Date().getTime().toString()
    var $div = $('<div id="divImage_' + dt + '" style="display:none"></div>')
    $div.append('<img data-original="' + imageFilePath + '" src="/" />')
    $('body').prepend($div)
    new Viewer($('#divImage_' + dt)[0], {
      url: 'data-original',
      navbar: false
    }).show()
  }

  /*
    첫번째 인자에 img 태그들을 담고 있는 컨테이너 개체를 넣는다.
    이미지가 hidden 상태라면 명시적으로 show() 함수를 호출한다.
    */
  this.showImageList = function ($container) {
    if ($container[0]['viewer']) {
      return $container[0]['viewer']
    } else {
      return new Viewer($container[0], {
        url: 'data-original',
        navbar: false
      })
    }
  }
  //

  //  getTodayDate - 언어별 Today
  this.getTodayDate = function () {
    if (!$this.messages.common_language || $this.messages.common_language == 'ko') {
      return new Date().toString('yyyy-MM-dd')
    } else {
      return new Date().toString('MM/dd/yyyy')
    }
  }
  //

  //  convertParameter - 주어진 url 에서 주어진 매개변수가 있으면 value를 교체하고 없으면 추가한다.
  this.convertParameter = function (url, param, value) {
    if ($.trim(url) == '') {
      return ''
    }
    var onlyUrl = ''
    var arr1 = url.split('?')
    var queryString = ''
    if (arr1.length = 2) {
      onlyUrl = arr1[0] + '?'
      queryString = arr1[1]
    } else {
      queryString = url
    }
    var arr = queryString.split('&')
    var obj = {}
    var contains = false
    for (var i = 0; i < arr.length; i++) {
      var kvArray = arr[i].split('=')
      if (kvArray[0] == param) {
        obj[kvArray[0]] = value
        contains = true
      } else {
        obj[kvArray[0]] = kvArray[1]
      }
    }
    if (!contains) {
      obj[param] = value
    }

    return onlyUrl + $(obj).convertQueryString()
  }
  //

  //  callFunction - 동적으로 function을 호출 합니다.
  this.callFunction = function (functionName, param1, param2, param3, param4, param5, param6, param7, param8) {
    var func = window[functionName]
    if (func != null) {
      return func.call(this, param1, param2, param3, param4, param5, param6, param7, param8)
    }
    var deferred = $.Deferred()
    deferred.resolve()
    return deferred.promise()
  }
  //

  //  convertCollectionFromArray - javascript의 array 개체를 서밋하면 서버의 컬렉션으로 받을 수 있다.
  this.convertCollectionFromArray = function (collectionName, array, source) {
    var returnData = {}
    if (source != null) {
      $.extend(returnData, source)
    }
    for (var i = 0; i < array.length; i++) {
      $.each(array[i], function (name, value) {
        returnData[collectionName + '[' + i + '].' + name] = value
      })
    }
    return returnData
  }
  //

  //  convertMemberObjectFromObject - javascript의 object 개체를 서밋하면 서버의 MemberObject로 받을 수 있다.
  this.convertMemberObjectFromObject = function (memberName, object, source) {
    var returnData = {}
    if (source != null) {
      $.extend(returnData, source)
    }
    $.each(object, function (name, value) {
      returnData[memberName + '.' + name] = value
    })
    return returnData
  }
  //

  //  wait - totalTimeout 시간안에 timeout 시간동안 func을 실행해서 true이면 resolve를 실행하고 시간이 초과되면 reject를 실행한다.
  this.wait = function (deferred, timeout, totalTimeout, func) {
    if (totalTimeout <= 0) {
      deferred.reject()
    } else {
      setTimeout(function () {
        if (func()) {
          deferred.resolve()
        } else {
          $this.wait(deferred, timeout, totalTimeout - timeout, func)
        }
      }, timeout)
    }
  }
  //

  //  uploadSingleFile - 단일 파일 업로드
  /*    KKPC.uploadSingleFile(
        $파일컨트롤,
        '/Services/Common/UploadFiles.do?ModelType=Models.FileInfoModel',
        {
            Category: 'ProductImage',
            UserPid: 10
        },
            /(\.|\/)(png|jpe?g|gif)$/i,
            5000000,
        function (data, $selector) {
        }); */
  this.uploadSingleFile = function ($selector, url, formData, acceptFileType, fileSize, callback) {
    if ($selector.length > 0) {
      for (var i = 0; i < $selector.length; i++) {
        $selector.eq(i).fileupload({
          url: url,
          dropZone: null,
          formData: formData,
          uploadTemplateId: null,
          downloadTemplateId: null,
          add: function (e, data) {
            var uploadErrors = []
            if (acceptFileType != null && acceptFileType != '') {
              if (data.originalFiles[0]['type'] != null && data.originalFiles[0]['type'].length && !acceptFileType.test(data.originalFiles[0]['type'])) {
                uploadErrors.push($this.messages.file_denied)
              } else if (data.originalFiles[0]['type'] == '' && !acceptFileType.test(data.originalFiles[0]['name'].split('.')[1])) {
                uploadErrors.push($this.messages.file_denied)
              }
            }
            if (data.originalFiles[0]['size'] != null && data.originalFiles[0]['size'] && data.originalFiles[0]['size'] > fileSize) {
              uploadErrors.push($this.messages.file_toobig)
            }
            if (uploadErrors.length > 0) {
              $this.modal(uploadErrors.join('\n'))
            } else {
              data.submit()
            }
          },
          dataType: 'json',
          autoUpload: true,
          done: function (e, data) {
            var response = data.result
            if (response.IsSucceed) {
              var data = decryptedResponseData(response.Data)
              callback(data[0], $(e.target))
            } else {
              $this.modal(response.Message)
            }
          }
        })
      }
    }
  }
  //

  //  getRandomString - 임의의 문자열 생성
  this.getRandomString = function () {
    if (window.crypto && window.crypto.getRandomValues && navigator.userAgent.indexOf('Safari') === -1) {
      var a = window.crypto.getRandomValues(new Uint32Array(3))
      var token = ''
      for (var i = 0, l = a.length; i < l; i++) {
        token += a[i].toString(36)
      }
      return token
    } else {
      return (Math.random() * new Date().getTime()).toString(36).replace(/\./g, '')
    }
  }
  //

  //  calculateAge - 나이 계산
  this.calculateAge = function(text) {
    var birthday = $this.convertToDate(text)
    if (birthday == '') {
      return -1
    }
    var today = new Date()
    var years = today.getFullYear() - birthday.getFullYear()
    birthday.setFullYear(today.getFullYear())

    if (today < birthday) {
      years--
    }

    return years
  }

  this.convertToNvl = function(str, defaultVal) {
    var defaultValue = ''

    if (typeof defaultVal !== 'undefined') {
      defaultValue = defaultVal
    }
    if (typeof str === 'undefined' || str == null || str == '' || str == 'undefined' || (isNaN(str) && typeof str === 'number')) {
      return defaultValue
    }

    return str
  }
  //
  //

  // textarea auto height 이벤트
  this.textareaResize = function(obj) {
    if (this.scrollHeight == undefined) {
      if (obj.scrollHeight > (obj.style.minHeight).replace('px', '')) {
        obj.style.height = '1px'
        obj.style.height = (obj.scrollHeight + 3) + 'px'
      } else {
        obj.style.height = obj.style.minHeight
      }
    } else {
      if (this.scrollHeight > (this.style.minHeight).replace('px', '')) {
        this.style.height = '1px'
		    	this.style.height = (this.scrollHeight + 3) + 'px'
      } else {
        this.style.height = this.style.minHeight
      }

		    $(this).closest('.tbodyScroll').getNiceScroll().resize()
    }
  }

  // 음수양수 판별함수
  // IE에서는 Math.sign(#) 을 지원하지 않기 때문에 따로 만듬..
  // return 은 기존 Math.sigh($) 함수와 같이 -1,0,1 return
  this.mathSign = function(checkVal) {
    var returnVal = 0
    if (typeof checkVal !== 'number') {
      returnVal = Number(checkVal) // NaN return
    } else {
      if (checkVal > 0) {
        returnVal = 1
      } else if (checkVal < 0) {
        returnVal = -1
      } else {
        returnVal = 0
      }
    }

    return returnVal
  }
};

this.KKPC = new KKPCCommonClass()

$(function () {
  $.ajaxSetup({
    cache: false
  })

  // 라디오 버튼 언체크
  $('body').on('click', ':radio', function () {
    var $this = $(this)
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

  //  키보드 입력 이벤트 함수
  // 점도 가능
  $('.float').css('ime-mode', 'disabled')
  $('body').on('keydown', '.float', function (event) {
    if (event.shiftKey || event.ctrlKey || event.altKey) {
      event.preventDefault()
    }
    // 숫자, 점, BS, Left, Right, Del, Tab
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

  // 숫자만 입력 가능하다..
  $('.uint').css('ime-mode', 'disabled')
  $('body').on('keydown', '.uint', function (event) {
    if (event.shiftKey || event.ctrlKey || event.altKey) {
      event.preventDefault()
    }
    // 숫자, BS, Left, Right, Del, Tab
    if (event.keyCode && (event.keyCode < 48 || event.keyCode > 57) && (event.keyCode < 96 || event.keyCode > 105) &&
            event.keyCode != 8 &&
            event.keyCode != 37 &&
            event.keyCode != 39 &&
            event.keyCode != 46 &&
            event.keyCode != 9) {
      event.preventDefault()
    }
  })

  // 음수 가능
  $('.int').css('ime-mode', 'disabled')
  $('body').on('keydown', '.int', function (event) {
    if (event.shiftKey || event.ctrlKey || event.altKey) {
      event.preventDefault()
    }
    // 숫자, -, BS, Left, Right, Del, Tab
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

  // 영문 및 숫자만 입력 가능하다..
  $('.engnum').css('ime-mode', 'disabled')
  $('body').on('keydown', '.engnum', function (event) {
    if (event.shiftKey || event.ctrlKey || event.altKey) {
      event.preventDefault()
    }
    // 숫자, 영문, BS, Left, Right, Del, Tab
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
})
$(window).on('beforeunload', function (e) {
  console.log('move')
})
/* $(window).on('load', function (e) {
	preventDuplicateTab(e);
	console.log('move');

}); */
/* preventDuplicateTab();
function preventDuplicateTab() {
	  if (sessionStorage.createTS) {
	    // Chrome at least has a blank window.name and we can use this
	    // signal this is a duplicated tab.
	    console.log("Existing sessionStorage "+sessionStorage.createTS+"w.name="+window.name);
	    if (!window.name) {
	      window.name = "*ukn*";
	      sessionStorage.createTS = Date.now(); // treat as new
	      alert("check");
	      //window.location = "/res/Frame.htm?page=start.htm"; // force to signon screen
	    }
	  } else {
	      alert("confirm");
	    sessionStorage.createTS = Date.now();
	    console.log("Create sessionStorage "+sessionStorage.createTS+"w.name="+window.name);
	  }
	} */
