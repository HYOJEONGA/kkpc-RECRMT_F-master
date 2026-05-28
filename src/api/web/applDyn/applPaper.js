import request from '@/utils/request'

function normalizeListResponse(response) {
  if (Array.isArray(response)) return response
  if (response && Array.isArray(response.list)) return response.list
  return []
}

export function getApplPaperList(params = {}) {
  return request({
    url: '/api/web/applDyn/appl_paper',
    method: 'get',
    params
  }).then((res) => normalizeListResponse(res))
}

export function saveApplPaperList(list = []) {
  return request({
    url: '/api/web/applDyn/appl_paper',
    method: 'post',
    data: {
      list: Array.isArray(list) ? list : []
    }
  })
}

export function deleteAllApplPaper(params = {}) {
  return request({
    url: '/api/web/applDyn/appl_paper/deleteAll',
    method: 'post',
    data: params
  })
}
