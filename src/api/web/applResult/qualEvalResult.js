import request from '@/utils/request'

function normalizeListResponse(response) {
  if (Array.isArray(response)) return response
  if (response && Array.isArray(response.list)) return response.list
  return []
}

/** QUAL_EVAL_RESULT (RCMT_APPL_CALC_ROUND2) — 조회 */
export function getQualEvalResultList(params = {}) {
  return request({
    url: '/api/web/applResult/qual_eval_result',
    method: 'get',
    params
  }).then((res) => normalizeListResponse(res))
}

/** QUAL_EVAL_RESULT — 저장 */
export function saveQualEvalResultList(list = []) {
  return request({
    url: '/api/web/applResult/qual_eval_result',
    method: 'post',
    data: {
      list: Array.isArray(list) ? list : []
    }
  })
}

/** QUAL_EVAL_RESULT — 자동계산 */
export function calcQualEvalResult(params = {}) {
  return request({
    url: '/api/web/applResult/qual_eval_result/calc',
    method: 'post',
    data: params
  })
}
