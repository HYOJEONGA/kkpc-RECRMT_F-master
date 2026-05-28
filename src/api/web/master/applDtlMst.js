import request from '@/utils/request'

/** 백엔드가 배열 또는 { list: [] } 형태로 줄 때 그리드용 배열로 통일 */
function normalizeListResponse(response) {
  if (Array.isArray(response)) return response
  if (response && Array.isArray(response.list)) return response.list
  return []
}

/** APPL_DTL_MST 목록 조회 — GET /api/web/master/applDtlMst */
export function getApplDtlMstList(params = {}) {
  return request({
    url: '/api/web/master/applDtlMst',
    method: 'get',
    params
  }).then((res) => normalizeListResponse(res))
}

/** APPL_DTL_MST 변경 행 저장 — POST /api/web/master/applDtlMst, body { list } */
export function saveApplDtlMstList(list = []) {
  return request({
    url: '/api/web/master/applDtlMst',
    method: 'post',
    data: {
      list: Array.isArray(list) ? list : []
    }
  })
}
