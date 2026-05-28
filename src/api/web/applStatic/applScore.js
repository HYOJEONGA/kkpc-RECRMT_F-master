import request from '@/utils/request'

function normalizeListResponse(response) {
  if (Array.isArray(response)) return response
  if (response && Array.isArray(response.list)) return response.list
  return []
}

export function getApplScoreList(params = {}) {
  return request({
    url: '/api/web/applStatic/appl_score',
    method: 'get',
    params
  }).then((res) => normalizeListResponse(res))
}

export function saveApplScoreList(list = []) {
  return request({
    url: '/api/web/applStatic/appl_score',
    method: 'post',
    data: {
      list: Array.isArray(list) ? list : []
    }
  })
}

export function deleteAllApplScore(params = {}) {
  return request({
    url: '/api/web/applStatic/appl_score/deleteAll',
    method: 'post',
    data: params
  })
}
