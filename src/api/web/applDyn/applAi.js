import request from '@/utils/request'

function normalizeListResponse(response) {
  if (Array.isArray(response)) return response
  if (response && Array.isArray(response.list)) return response.list
  return []
}

export function getApplAiList(params = {}) {
  return request({
    url: '/api/web/applDyn/appl_ai',
    method: 'get',
    params
  }).then((res) => normalizeListResponse(res))
}

export function saveApplAiList(list = []) {
  return request({
    url: '/api/web/applDyn/appl_ai',
    method: 'post',
    data: {
      list: Array.isArray(list) ? list : []
    }
  })
}

/** 공고번호 조회조건 기준 APPL_AI 전체 물리 삭제 */
export function deleteAllApplAi(params = {}) {
  return request({
    url: '/api/web/applDyn/appl_ai/deleteAll',
    method: 'post',
    data: params
  })
}
