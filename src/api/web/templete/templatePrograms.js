import request from '@/utils/request'

/**
 * 템플릿 프로그램 공통 응답 정규화.
 * - 백엔드가 배열을 직접 반환하거나 { list: [...] } 형태를 반환할 수 있어 화면 바인딩 전 배열로 통일한다.
 */
function normalizeListResponse(response) {
  if (Array.isArray(response)) return response
  if (response && Array.isArray(response.list)) return response.list
  return []
}

/**
 * 템플릿 프로그램 조회 공통 래퍼.
 * @param {string} programId 템플릿 프로그램 식별자(Template01SingleGrid 등)
 * @param {object} params 조회 파라미터
 */
export function getTemplateProgramList(programId, params = {}) {
  return request({
    url: '/api/web/templete/templateProgram',
    method: 'get',
    params: {
      programId,
      ...params
    }
  }).then((res) => normalizeListResponse(res))
}

/**
 * 템플릿 프로그램 저장 공통 래퍼.
 * @param {string} programId 템플릿 프로그램 식별자(Template01SingleGrid 등)
 * @param {object} data 저장 페이로드(화면별 list/searchData/masters/details 등)
 */
export function saveTemplateProgramList(programId, data = {}) {
  return request({
    url: '/api/web/templete/templateProgram',
    method: 'post',
    data: {
      programId,
      ...data
    }
  })
}
