import request from '@/utils/request'
import { isUseAPI } from '@/utils/check'
import greenSampleData from './mock/greenSampleData'

let apiSet = {
  getDevInfo ({ channel, device }) {
    // local 개발 환경이 아닐 경우, 무조건 서버를 조회해야 함
    if (isUseAPI()) {
      return request({
        url: `/datamerge/devinfo/channel/${channel}/device/${device}`,
        method: 'get'
      })
    }

    // restful api를 사용하지 않을 경우
    return new Promise(function (resolve, reject) {
      resolve(greenSampleData()['devInfo'])
    })
  },
  getBattery ({ channel, device }) {
    // local 개발 환경이 아닐 경우, 무조건 서버를 조회해야 함
    if (isUseAPI()) {
      return request({
        url: `/datamerge/battery/channel/${channel}/device/${device}`,
        method: 'get'
      })
    }

    // restful api를 사용하지 않을 경우
    return new Promise(function (resolve, reject) {
      resolve(greenSampleData()['battery'])
    })
  },
  getSolarInverter ({ channel, device }) {
    // local 개발 환경이 아닐 경우, 무조건 서버를 조회해야 함
    if (isUseAPI()) {
      return request({
        url: `/datamerge/solarinverter/channel/${channel}/device/${device}`,
        method: 'get'
      })
    }

    // restful api를 사용하지 않을 경우
    return new Promise(function (resolve, reject) {
      resolve(greenSampleData()['solarInverter'])
    })
  },
  getEssInverter ({ channel, device }) {
    // local 개발 환경이 아닐 경우, 무조건 서버를 조회해야 함
    if (isUseAPI()) {
      return request({
        url: `/datamerge/essinverter/channel/${channel}/device/${device}`,
        method: 'get'
      })
    }

    // restful api를 사용하지 않을 경우
    return new Promise(function (resolve, reject) {
      resolve(greenSampleData()['essInverter'])
    })
  },
  getSystem ({ channel, device }) {
    // local 개발 환경이 아닐 경우, 무조건 서버를 조회해야 함
    if (isUseAPI()) {
      return request({
        url: `/datamerge/system/channel/${channel}/device/${device}`,
        method: 'get'
      })
    }

    // restful api를 사용하지 않을 경우
    return new Promise(function (resolve, reject) {
      resolve(greenSampleData()['system'])
    })
  },
  getAirConditioningEquip ({ channel, device }) {
    // local 개발 환경이 아닐 경우, 무조건 서버를 조회해야 함
    if (isUseAPI()) {
      return request({
        url: `/datamerge/airconditioningequip/channel/${channel}/device/${device}`,
        method: 'get'
      })
    }

    // restful api를 사용하지 않을 경우
    return new Promise(function (resolve, reject) {
      resolve(greenSampleData()['airConditioningEquip'])
    })
  },
  getChannels () {
    // local 개발 환경이 아닐 경우, 무조건 서버를 조회해야 함
    if (isUseAPI()) {
      return request({
        url: `/datamerge/channel`,
        method: 'get'
      })
    }

    // restful api를 사용하지 않을 경우
    return new Promise(function (resolve, reject) {
      resolve(greenSampleData()['channel'])
    })
  }
}

export default apiSet
