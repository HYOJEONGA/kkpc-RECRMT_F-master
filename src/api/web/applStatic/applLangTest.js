import request from '@/utils/request'

function normalizeListResponse(response) {
  if (Array.isArray(response)) return response
  if (response && Array.isArray(response.list)) return response.list
  return []
}

export function getApplLangTestList(params = {}) {
  return request({
    url: '/api/web/applStatic/appl_lang_test',
    method: 'get',
    params
  }).then((res) => normalizeListResponse(res))
}

export function saveApplLangTestList(list = []) {
  return request({
    url: '/api/web/applStatic/appl_lang_test',
    method: 'post',
    data: {
      list: Array.isArray(list) ? list : []
    }
  })
}

export function deleteAllApplLangTest(params = {}) {
  return request({
    url: '/api/web/applStatic/appl_lang_test/deleteAll',
    method: 'post',
    data: params
  })
}
