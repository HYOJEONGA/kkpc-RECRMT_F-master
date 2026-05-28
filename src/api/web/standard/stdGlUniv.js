import request from '@/utils/request'

/** 백엔드가 배열 또는 { list: [] } 형태로 줄 때 그리드용 배열로 통일 */
function normalizeListResponse(response) {
  if (Array.isArray(response)) return response
  if (response && Array.isArray(response.list)) return response.list
  return []
}

export function getStdGlUnivList(params = {}) {
  return request({
    url: '/api/web/standard/stdGlUniv',
    method: 'get',
    params
  }).then((res) => normalizeListResponse(res))
}

export function saveStdGlUnivList(list = []) {
  return request({
    url: '/api/web/standard/stdGlUniv',
    method: 'post',
    data: {
      list: Array.isArray(list) ? list : []
    }
  })
}

export function importStdGlUnivPrevYear(stdYear) {
  return request({
    url: '/api/web/standard/stdGlUniv/importPrevYear',
    method: 'post',
    data: {
      stdYear
    }
  })
}
