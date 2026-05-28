import request from '@/utils/request'

function normalizeListResponse(response) {
  if (Array.isArray(response)) return response
  if (response && Array.isArray(response.list)) return response.list
  return []
}

export function getApplLicenceList(params = {}) {
  return request({
    url: '/api/web/applStatic/appl_licence',
    method: 'get',
    params
  }).then((res) => normalizeListResponse(res))
}

export function saveApplLicenceList(list = []) {
  return request({
    url: '/api/web/applStatic/appl_licence',
    method: 'post',
    data: {
      list: Array.isArray(list) ? list : []
    }
  })
}

export function deleteAllApplLicence(params = {}) {
  return request({
    url: '/api/web/applStatic/appl_licence/deleteAll',
    method: 'post',
    data: params
  })
}
