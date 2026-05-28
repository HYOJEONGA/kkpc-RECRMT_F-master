import assetKpiList from './mock/assetKpiList.json'
import request from '@/utils/request'
import { isUseAPI } from '@/utils/check'

export function getAssetKpiList () {
  // local 개발 환경이 아닐 경우, 무조건 서버를 조회해야 함
  if (isUseAPI()) {
    return request({
      url: '/asset/kpi',
      method: 'get'
    })
  }
  // restful api를 사용하지 않을 경우
  return new Promise(function (resolve, reject) {
    resolve(_.cloneDeep(assetKpiList))
  })
}

export function getAssetKpiData (id) {
  if (isUseAPI()) {
    return request({
      url: `/asset/kpi/${id}`,
      method: 'get'
    })
  }
  // restful api를 사용하지 않을 경우
  return new Promise(function (resolve, reject) {
    let res = {
      available: _.random(50, 100),
      timeline: _.fill(Array(_.random(20, 30)), 0).map(() => {
        return _.random(50, 90)
      })
    }
    resolve(res)
  })
}
