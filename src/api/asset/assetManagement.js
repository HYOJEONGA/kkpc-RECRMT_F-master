import assetTreeData from './mock/assetTreeData.json'
import propertyByAssetData from './mock/propertyByAsset.json'
import chartDataByProperty from './mock/chartDataByProperty.json'
import request from '@/utils/request'
import { isUseAPI } from '@/utils/check'
import assetLogData from './mock/assetLogData.json'
import assetTagData from './mock/assetTagData.json'
import assetLogData3 from './mock/assetLogData3.json'
// import assetTagData from './mock/assetTagData.json'
import faker from 'faker'

export function getAssetTreeData () {
  // local 개발 환경이 아닐 경우, 무조건 서버를 조회해야 함
  if (isUseAPI()) {
    return request({
      url: '/assetTreeData',
      method: 'get'
    })
  }

  // restful api를 사용하지 않을 경우
  return new Promise(function (resolve, reject) {
    resolve(assetTreeData)
  })
}

// 자산 등록에서 노드 값 한개를 생성 요청할 때 사용하는 API
export function createAssetData (data) {
  if (isUseAPI()) {
    return request({
      url: '/assetTreeData',
      method: 'post',
      data
    })
  }

  return new Promise(function (resolve, reject) {
    resolve()
  })
}

// 자산 등록에서 노드 값 한개를 수정 요청할 때 사용하는 API
export function updateAssetData (data) {
  if (isUseAPI()) {
    return request({
      url: `/assetTreeData/${data.asset_code_id}`,
      method: 'put',
      data
    })
  }

  return new Promise(function (resolve, reject) {
    resolve()
  })
}

// 자산 등록에서 노드 값 한개를 삭제 요청할 때 사용하는 API
export function deleteAssetData (data) {
  if (isUseAPI()) {
    return request({
      url: `/assetTreeData/${data.asset_code_id}`,
      method: 'delete'
    })
  }

  return new Promise(function (resolve, reject) {
    resolve()
  })
}

// 자산 등록에서 노드 값 여러개를 삭제 요청할 때 사용하는 API
export function deleteAssetDatas (data) {
  if (isUseAPI()) {
    return request({
      url: `/assetTreeData`,
      method: 'delete'
    })
  }

  return new Promise(function (resolve, reject) {
    resolve()
  })
}

// 파일을 업로드, path가 response에 들어와야 함
export function uploadFile (file) {
  if (isUseAPI()) {
    let formData = new FormData()
    formData.append('file', file)
    return request({
      url: '/file',
      method: 'post',
      headers: { 'Content-Type': 'multipart/form-data' },
      data: formData
    })
  }

  return new Promise(function (resolve, reject) {
    resolve({
      path: ''
    })
  })
}

// 자산 정보 > 자산 수정된 내역을 저장
export function updateAssetInfo (data) {
  if (isUseAPI()) {
    return request({
      url: `/assetInfo/${data.asset_code_id}`,
      method: 'put',
      data
    })
  }

  return new Promise(function (resolve, reject) {
    resolve()
  })
}

// 자산 정보 > Status에서 사용 시 가져오는 로그 데이터 값
// 자산의 id 값을 기준으로 가져온다.
export function getAssetLogData (id) {
  // local 개발 환경이 아닐 경우, 무조건 서버를 조회해야 함
  if (isUseAPI()) {
    return request({
      url: `/asset/info/log/${id}`,
      method: 'get'
    })
  }

  // restful api를 사용하지 않을 경우
  return new Promise(function (resolve, reject) {
    resolve(assetLogData)
  })
}

// 자산 정보 > 표현식 내 저장을 누를 경우
// 서버에서 Delete and Insert 방식으로 구성된다.
// 표현식은 state에 종속적이므로, url에 정리하였음
export function saveAssetLogExpression (id, state, data) {
  // local 개발 환경이 아닐 경우, 무조건 서버를 조회해야 함
  if (isUseAPI()) {
    return request({
      url: `/asset/info/log/${id}/${state}`,
      method: 'post',
      data
    })
  }

  // restful api를 사용하지 않을 경우
  return new Promise(function (resolve, reject) {
    resolve()
  })
}

export function getAssetTag () {
  // restful api를 사용하지 않을 경우
  return new Promise(function (resolve, reject) {
    resolve(assetTagData)
  })
}

export function getPropertyListByAsset (assetCode) {
  // local 개발 환경이 아닐 경우, 무조건 서버를 조회해야 함
  if (isUseAPI()) {
    return request({
      url: `/property/${assetCode}`,
      method: 'get'
    })
  }

  // restful api를 사용하지 않을 경우
  return new Promise(function (resolve, reject) {
    var res = propertyByAssetData[assetCode]
    resolve(res)
  })
}

export function getChartDataByProperty (propertyCode) {
  // local 개발 환경이 아닐 경우, 무조건 서버를 조회해야 함
  if (isUseAPI()) {
    return request({
      url: `/property/chartData/${propertyCode}`,
      method: 'get'
    })
  }

  // restful api를 사용하지 않을 경우
  return new Promise(function (resolve, reject) {
    var res = chartDataByProperty[propertyCode]
    resolve(res)
  })
}

// 자산 정보 > Status > 표현식 버튼, 팝업에서 사용하는 자산별 Tag 데이터 조회
// 자산 정보 > Property > 추가 버튼, 팝업에서 사용하는 자산별 Tag 데이터 조회
// type이 status와 property로 나눠짐
export function getTags (type, id) {
  // local 개발 환경이 아닐 경우, 무조건 서버를 조회해야 함
  if (isUseAPI()) {
    return request({
      url: `/asset/tag/${type}/${id}`,
      method: 'get'
    })
  }

  // restful api를 사용하지 않을 경우
  return new Promise(function (resolve, reject) {
    let resData = _.cloneDeep(assetTagData)
    for (let f = 0; f < _.random(100, 150); f++) {
      resData.push({
        properties: faker.lorem.slug(),
        unit: _.random(1) === 1 ? 'A' : 'T/F',
        max: _.random(50, 100),
        min: _.random(49),
        id: faker.random.uuid()
      })
    }
    resolve(resData)
  })
}

// 자산 정보 > Property > 태그 상세 정보 출력
export function getTagDetail (data) {
  // local 개발 환경이 아닐 경우, 무조건 서버를 조회해야 함
  if (isUseAPI()) {
    return request({
      url: `/asset/detail/tag`,
      method: 'get'
    })
  }

  // restful api를 사용하지 않을 경우
  return new Promise(function (resolve, reject) {
    resolve(assetLogData3)
  })
}

export function addTagDetail (id, data) {
  if (isUseAPI()) {
    return request({
      url: `/asset/tag/property/${id}`,
      method: 'push',
      data
    })
  }

  return new Promise(function (resolve, reject) {
    resolve('200')
  })
}

// 태그 삭제 API
export function deleteTagDetail (id, data) {
  if (isUseAPI()) {
    return request({
      url: `/asset/tag/property/${id}`,
      method: 'delete',
      data
    })
  }

  return new Promise(function (resolve, reject) {
    resolve('200')
  })
}
