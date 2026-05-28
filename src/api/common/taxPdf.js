import request from '@/utils/request'
import { isUseTargetServiceAPI } from '@/utils/check'

export function getTaxPdf(userNo, type) {
  // local 개발 환경이 아닐 경우, 무조건 서버를 조회해야 함
  if (isUseTargetServiceAPI('KKPC', true)) {
    return request({
      url: `/api/tax/${userNo}/pdf/${type}`,
      method: 'get'
    })
  }

  // restful api를 사용하지 않을 경우
  return new Promise(function(resolve, reject) {
    resolve('')
  })
}
