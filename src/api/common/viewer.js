import request from '@/utils/request'
import { isUseTargetServiceAPI } from '@/utils/check'

// Viewer 전용 화면에서 Viewer에 출력될 데이터 값을 가져오는 로직
export function getContent(params) {
  // local 개발 환경이 아닐 경우, 무조건 서버를 조회해야 함
  let url = `/api/ess/common/apply/detail`

  if (isUseTargetServiceAPI('KKPC', true)) {
    return request({
      url,
      method: 'get',
      params
    })
  }

  // restful api를 사용하지 않을 경우
  return new Promise(function(resolve, reject) {
    resolve([])
  })
}
