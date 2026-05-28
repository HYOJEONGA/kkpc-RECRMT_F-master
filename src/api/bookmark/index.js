import request from '@/utils/request'

// 즐겨 찾기 정보를 불러온다.
export function getBookmarks() {
  return request({
    url: '/api/bookmark',
    method: 'get',
    meta: {
      useErrorMessage: false,
      useErrorConfirm: false
    }
  }).then((res) => {
    if (Array.isArray(res)) return res
    if (res && Array.isArray(res.list)) return res.list
    return []
  })
}

export function updateBookmarks(reqList, isSingle) {
  const data = reqList.map(menu => {
    const my = {
      cmenu: '',
      mlevel: '',
      ntype: '',
      pmenu: '',
      pname: '',
      ptext: ''
    }
    Object.keys(my).forEach(key => {
      my[key] = menu[key.toUpperCase()]
    })
    return my
  })
  return request({
    url: '/api/bookmark',
    method: 'post',
    data,
    meta: {
      useSuccessMessage: !isSingle
    }
  })
}
