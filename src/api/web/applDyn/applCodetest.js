import request from '@/utils/request'

function normalizeListResponse(response) {
  if (Array.isArray(response)) return response
  if (response && Array.isArray(response.list)) return response.list
  return []
}

export function getApplCodetestList(params = {}) {
  return request({
    url: '/api/web/applDyn/appl_codetest',
    method: 'get',
    params
  }).then((res) => normalizeListResponse(res))
}

export function saveApplCodetestList(list = []) {
  return request({
    url: '/api/web/applDyn/appl_codetest',
    method: 'post',
    data: {
      list: Array.isArray(list) ? list : []
    }
  })
}

export function deleteAllApplCodetest(params = {}) {
  return request({
    url: '/api/web/applDyn/appl_codetest/deleteAll',
    method: 'post',
    data: params
  })
}
