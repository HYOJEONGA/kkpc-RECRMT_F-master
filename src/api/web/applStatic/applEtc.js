import request from '@/utils/request'

function normalizeListResponse(response) {
  if (Array.isArray(response)) return response
  if (response && Array.isArray(response.list)) return response.list
  return []
}

export function getApplEtcList(params = {}) {
  return request({
    url: '/api/web/applStatic/appl_etc',
    method: 'get',
    params
  }).then((res) => normalizeListResponse(res))
}

export function saveApplEtcList(list = []) {
  return request({
    url: '/api/web/applStatic/appl_etc',
    method: 'post',
    data: {
      list: Array.isArray(list) ? list : []
    }
  })
}

export function deleteAllApplEtc(params = {}) {
  return request({
    url: '/api/web/applStatic/appl_etc/deleteAll',
    method: 'post',
    data: params
  })
}
