import day from 'dayjs'

// eslint-disable-next-line
Date.prototype.stdTimezoneOffset = function() {
  var jan = new Date(this.getFullYear(), 0, 1)
  var jul = new Date(this.getFullYear(), 6, 1)
  return Math.max(jan.getTimezoneOffset(), jul.getTimezoneOffset())
}

let jglibObj = {
  temp: {
    pdf: ''
  },
  makeObject(str) {
    if (!str) str = ''
    let units = str.split(';')
    let resObj = {}
    units.forEach(unit => {
      let t = unit.split('=')
      if (t.length !== 2) return
      resObj[t[0]] = t[1]
    })
    return resObj
  },
  makeString(obj) {
    if (!obj) obj = {}
    let keys = Object.keys(obj)
    let keyNValues = keys.map(key => {
      return `${key}=${obj[key] ? obj[key] : ''}`
    })
    return keyNValues.join(';')
  },
  makeKeyNValueArray(str) {
    if (!str) str = ''
    let units = str.split(';')
    let resObj = []
    units.forEach(unit => {
      let t = unit.split('=')
      if (t.length !== 2) return
      resObj.push({
        key: t[0],
        value: t[1]
      })
    })
    return resObj
  },
  makeKeyNValueString(arr) {
    if (!arr || !Array.isArray(arr)) arr = []
    let keyNValues = arr.map(kv => {
      return `${kv.key}=${kv.value}`
    })
    return keyNValues.join(';')
  },
  getPopupPositionLeft(popupWidth) {
    return (document.body.clientWidth - popupWidth) / 2
  },
  /**
   * Fullscreen 버튼 선택 시, content 영역을 확장한다.
   */
  openFullscreen(target) {
    if (target.requestFullscreen) {
      target.requestFullscreen()
    } else if (target.mozRequestFullScreen) {
      /* Firefox */
      target.mozRequestFullScreen()
    } else if (target.webkitRequestFullscreen) {
      /* Chrome, Safari & Opera */
      target.webkitRequestFullscreen()
    } else if (target.msRequestFullscreen) {
      /* IE/Edge */
      target.msRequestFullscreen()
    }
  },
  /**
   * 화면 사이즈를 조정하는 강제 이벤트 발생
   */
  callResizeEvent() {
    var event
    if (typeof Event === 'function') {
      event = new Event('resize')
    } else {
      event = document.createEvent('Event')
      event.initEvent('resize', true, true)
    }
    window.dispatchEvent(event)
  },

  /**
   * Script를 Lazy 로드 할 수 있게 Promise Pattern으로 구성
   */
  scriptLoader(url, key) {
    return new Promise((resolve, reject) => {
      // const existing = document.querySelector('script#someUniqueId')
      const existing = document.querySelector('script#' + key)
      if (existing) existing.remove()
      const script = document.createElement('script')
      script.onload = () => {
        resolve()
      }
      script.onerror = e => {
        reject(e)
      }
      script.id = key
      script.async = true
      script.defer = true
      script.src = url
      document.head.appendChild(script)
    })
  },
  printElement(elementRef) {
    let app = document.getElementById('app')
    const printContents = elementRef.innerHTML
    let printDiv = document.createElement('DIV')

    document.body.appendChild(printDiv)
    printDiv.innerHTML = printContents
    app.style.display = 'none'
    window.print()

    app.style.display = 'block'
    printDiv.style.display = 'none'
    printDiv.innerHTML = ''
  },
  getUrlParams() {
    let params = {}
    window.location.hash.replace(/[?&]+([^=&]+)=([^&]*)/gi, function(str, key, value) {
      params[key] = value
    })
    return params
  },
  // UUID 말고 유니크한 키값을 만들때 사용
  getUniqueKey() {
    let prefix = day().format('YYMMDDHHmmssSSS')
    let randomStr = Math.random()
      .toString(36)
      .substr(2, 9)
    return prefix + randomStr
  },
  convertDataFormat(dataList, targetColumnNames, format) {
    if (!format) format = 'YYYYMMDD'
    if (!targetColumnNames || !dataList) return dataList
    if (!Array.isArray(dataList)) dataList = [dataList]
    if (!Array.isArray(targetColumnNames)) {
      targetColumnNames = [targetColumnNames]
    }
    dataList.forEach(data => {
      targetColumnNames.forEach(col => {
        data[col] = data[col] ? day(data[col]).format(format) : ''
      })
    })
    return dataList
  },
  // dest 키 기준으로 src의 값이 있는 것만 dest로 병합
  setWith(dest, src, force) {
    if (!dest) return {}
    if (!src) return dest
    Object.keys(dest).forEach(key => {
      if (src[key] || !force) dest[key] = src[key]
    })

    return dest
  },
  // src 키 기준으로 src의 값이 있는 것만 dest로 병합
  applyWith(dest, src, force) {
    if (!dest) return {}
    if (!src) return dest
    Object.keys(src).forEach(key => {
      if (src[key] || force) {
        dest[key] = src[key]
      }
    })

    return dest
  },
  openApprovalPopup(url, name, isCallback = false) {
    if (!url) return ''
    if (!name) {
      name = ''
    }
    let width = 1200
    let left = ((window.screen.width | 0) - width) / 2
    let height = (window.screen.availHeight | 0) - 60
    let popup = window.open(
      url,
      name,
      `width=${width}, height=${height}, left=${left}, top=0, toolbar=0, location=0, directories=0, status=0, menubar=0, scrollbars=0, resizable=1`
    )

    if (!isCallback) {
      return popup
    } else {
      return new Promise((resolve, reject) => {
        if (!popup) {
          resolve()
          return
        }

        let counter = 0
        let timer = setInterval(() => {
          try {
            if (popup.closed) {
              clearTimeout(timer)
              resolve()
            }
          } catch (e) {
            counter++
            if (counter === 10000) {
              clearTimeout(timer)
            }
          }
        }, 500)
      })
    }
  },
  downloadLocalURI(url) {
    let downloader = document.getElementById('downloader')
    downloader.src = ''
    setTimeout(() => {
      downloader.src = url
    }, 100)
  },
  downloadURI(uri, name) {
    let link = document.createElement('a')
    link.download = name
    link.href = uri
    link.target = '_blank'
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
    link = null
  },
  timeout(ms) {
    return new Promise(resolve => setTimeout(resolve, ms))
  },
  day() {
    return day
  }
}

export default jglibObj
