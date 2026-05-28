import request from '@/utils/request'

function normalizeListResponse(response) {
  if (Array.isArray(response)) return response
  if (response && Array.isArray(response.list)) return response.list
  return []
}

export function getApplUnivList(params = {}) {
  return request({
    url: '/api/web/applStatic/appl_univ',
    method: 'get',
    params
  }).then((res) => normalizeListResponse(res))
}

export function saveApplUnivList(list = []) {
  return request({
    url: '/api/web/applStatic/appl_univ',
    method: 'post',
    data: {
      list: Array.isArray(list) ? list : []
    }
  })
}

export function deleteAllApplUniv(params = {}) {
  return request({
    url: '/api/web/applStatic/appl_univ/deleteAll',
    method: 'post',
    data: params
  })
}
