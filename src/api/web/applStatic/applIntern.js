import request from '@/utils/request'

function normalizeListResponse(response) {
  if (Array.isArray(response)) return response
  if (response && Array.isArray(response.list)) return response.list
  return []
}

export function getApplInternList(params = {}) {
  return request({
    url: '/api/web/applStatic/appl_intern',
    method: 'get',
    params
  }).then((res) => normalizeListResponse(res))
}

export function saveApplInternList(list = []) {
  return request({
    url: '/api/web/applStatic/appl_intern',
    method: 'post',
    data: {
      list: Array.isArray(list) ? list : []
    }
  })
}

export function deleteAllApplIntern(params = {}) {
  return request({
    url: '/api/web/applStatic/appl_intern/deleteAll',
    method: 'post',
    data: params
  })
}
