import request from '@/utils/request'

function normalizeListResponse(response) {
  if (Array.isArray(response)) return response
  if (response && Array.isArray(response.list)) return response.list
  return []
}

/** PAPER_RESULT (RCMT_APPL_CALC_ROUND1) — 조회 */
export function getPaperResultList(params = {}) {
  return request({
    url: '/api/web/applResult/paper_result',
    method: 'get',
    params
  }).then((res) => normalizeListResponse(res))
}

/** PAPER_RESULT — 저장 */
export function savePaperResultList(list = []) {
  return request({
    url: '/api/web/applResult/paper_result',
    method: 'post',
    data: {
      list: Array.isArray(list) ? list : []
    }
  })
}

/** PAPER_RESULT — 자동계산 */
export function calcPaperResult(params = {}) {
  return request({
    url: '/api/web/applResult/paper_result/calc',
    method: 'post',
    data: params
  })
}
