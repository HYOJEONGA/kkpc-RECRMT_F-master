import request from '@/utils/request'
import { isUseTargetServiceAPI } from '@/utils/check'
import orgSampleData from './mock/orgSampleData'

// 공통 > 좌측 조직도 출력 컴포넌트 전용으로, 조직도 리스트를 조회한다.
// MSS에서는 Session 정보를 기준으로 조회할 수 있는 리스트를 조회해야 한다.
export function getOrgList(params) {
  if (isUseTargetServiceAPI('KKPC', true)) {
    // 차후 변경될 Restful 형식에 따라 수정해야 함
    return request({
      url: `/api/mss/teamview`,
      method: 'get',
      params
    })
  }
  // restful api를 사용하지 않을 경우
  return new Promise((resolve, reject) => {
    resolve([...orgSampleData])
  })
}
