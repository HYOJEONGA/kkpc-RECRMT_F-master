import request from '@/utils/request'

function normalizeListResponse(response) {
  if (Array.isArray(response)) return response
  if (response && Array.isArray(response.list)) return response.list
  return []
}

export function getApplAptitudeList(params = {}) {
  return request({
    url: '/api/web/applDyn/appl_aptitude',
    method: 'get',
    params
  }).then((res) => normalizeListResponse(res))
}

export function saveApplAptitudeList(list = []) {
  return request({
    url: '/api/web/applDyn/appl_aptitude',
    method: 'post',
    data: {
      list: Array.isArray(list) ? list : []
    }
  })
}

export function deleteAllApplAptitude(params = {}) {
  return request({
    url: '/api/web/applDyn/appl_aptitude/deleteAll',
    method: 'post',
    data: params
  })
}
