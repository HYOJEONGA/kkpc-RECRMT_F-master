import dashboardByUserMockupData from './mock/dashboardByUserKkpcSample.json'
import dashboardWidgetMockupData from './mock/dashboardWidgetKkpcSample.json'
import { isUseAPI } from '@/utils/check'
import request from '@/utils/request'

// 사용자의 위젯 리스트 및 위젯 정보를 가져온다.
export function getWidgetListByUser() {
  // local 개발 환경이 아닐 경우, 무조건 서버를 조회해야 함
  if (isUseAPI()) {
    // 차후 변경될 Restful 형식에 따라 수정해야 함
    return request({
      url: `/dashboard/person`,
      method: 'get'
    })
  }

  // restful api를 사용하지 않을 경우
  return new Promise(function(resolve, reject) {
    var res = dashboardByUserMockupData
    resolve(res)
  })
}

// 전체 위젯 리스트를 가져온다.
export function getAllWidgetList() {
  // local 개발 환경이 아닐 경우, 무조건 서버를 조회해야 함
  if (isUseAPI()) {
    return request({
      url: '/dashboard/person/widget',
      method: 'get'
    })
  }

  // restful api를 사용하지 않을 경우
  return new Promise(function(resolve, reject) {
    resolve(dashboardWidgetMockupData)
  })
}

// 위젯을 상태를 저장한다.
// 이 기능은 UI 한계상 API측에서 Delete And Insert 방식으로 구성해야 함
export function saveWidget(data) {
  // local 개발 환경이 아닐 경우, 무조건 서버를 조회해야 함
  if (isUseAPI()) {
    return request({
      url: '/dashboard/person',
      method: 'post',
      data
    })
  }

  // restful api를 사용하지 않을 경우
  // 성공으로 200 코드를 넘긴다.
  return new Promise(function(resolve, reject) {
    resolve(true)
  })
}
