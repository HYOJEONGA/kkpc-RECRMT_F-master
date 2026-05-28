import request from '@/utils/request'

function normalizeListResponse(response) {
  if (Array.isArray(response)) return response
  if (response && Array.isArray(response.list)) return response.list
  return []
}

/** INTERVIEW_RESULT (RCMT_APPL_CALC_ROUND3) — 조회 */
export function getInterviewResultList(params = {}) {
  return request({
    url: '/api/web/applResult/interview_result',
    method: 'get',
    params
  }).then((res) => normalizeListResponse(res))
}

/** INTERVIEW_RESULT — 저장 */
export function saveInterviewResultList(list = []) {
  return request({
    url: '/api/web/applResult/interview_result',
    method: 'post',
    data: {
      list: Array.isArray(list) ? list : []
    }
  })
}

/** INTERVIEW_RESULT — 자동계산 */
export function calcInterviewResult(params = {}) {
  return request({
    url: '/api/web/applResult/interview_result/calc',
    method: 'post',
    data: params
  })
}
