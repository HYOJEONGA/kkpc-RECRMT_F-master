import request from '@/utils/request'

function normalizeListResponse(response) {
  if (Array.isArray(response)) return response
  if (response && Array.isArray(response.list)) return response.list
  return []
}

export function getApplMajorList(params = {}) {
  return request({
    url: '/api/web/applStatic/appl_major',
    method: 'get',
    params
  }).then((res) => normalizeListResponse(res))
}

export function saveApplMajorList(list = []) {
  return request({
    url: '/api/web/applStatic/appl_major',
    method: 'post',
    data: {
      list: Array.isArray(list) ? list : []
    }
  })
}

export function deleteAllApplMajor(params = {}) {
  return request({
    url: '/api/web/applStatic/appl_major/deleteAll',
    method: 'post',
    data: params
  })
}
