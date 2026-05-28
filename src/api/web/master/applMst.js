import request from '@/utils/request'

/** 백엔드가 배열 또는 { list: [] } 형태로 줄 때 그리드용 배열로 통일 */
function normalizeListResponse(response) {
  if (Array.isArray(response)) return response
  if (response && Array.isArray(response.list)) return response.list
  return []
}

/** APPL_MST 목록 조회 — GET /api/web/master/applMst */
export function getApplMstList(params = {}) {
  return request({
    url: '/api/web/master/applMst',
    method: 'get',
    params
  }).then((res) => normalizeListResponse(res))
}

/** APPL_MST 변경 행 저장 — POST /api/web/master/applMst, body { list } */
export function saveApplMstList(list = []) {
  return request({
    url: '/api/web/master/applMst',
    method: 'post',
    data: {
      list: Array.isArray(list) ? list : []
    }
  })
}
