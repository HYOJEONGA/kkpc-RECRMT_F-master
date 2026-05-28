import commonCodeData from './mock/commonCodeData.json'
import request from '@/utils/request'
import { isUseAPI } from '@/utils/check'

export function getCodes() {
  // local 개발 환경이 아닐 경우, 무조건 서버를 조회해야 함

  if (isUseAPI()) {
    // 차후 변경될 Restful 형식에 따라 수정해야 함
    return request({
      url: '/common/code',
      method: 'get'
    })
  }

  // restful api를 사용하지 않을 경우
  // mockupData 에서 조회해 온 리스트를 넘긴다.
  return new Promise(function(resolve, reject) {
    resolve(commonCodeData['resData'])
  })
}

export function getCodesPerPage(reqData) {
  if (!reqData) reqData = {}
  if (!reqData.itemsPerPage) reqData.itemsPerPage = 10
  if (!reqData.currentPage) reqData.currentPage = 1

  let params = {
    _start: (reqData.currentPage - 1) * reqData.itemsPerPage,
    _limit: reqData.itemsPerPage
  }

  if (isUseAPI()) {
    return request({
      url: '/common/code',
      method: 'get',
      params: reqData
    })
  }

  return new Promise(function(resolve, reject) {
    let success = commonCodeData['resData']

    if (reqData.parentCd) {
      success = success.filter(code => {
        return code.parentCd.includes(reqData.parentCd)
      })
    }

    if (reqData.cmmnCd) {
      success = success.filter(code => {
        return code.cmmnCd.includes(reqData.cmmnCd)
      })
    }

    if (reqData.cmmnCdName) {
      success = success.filter(code => {
        return code.cmmnCdName.includes(reqData.cmmnCdName)
      })
    }

    success = success.slice(params._start, params._start + params._limit)
    for (let row of success) row.count = _.random(100)
    resolve(success)
  })
}

// 코드 목록 갯수 조회
export function getCodeCount(reqData) {
  if (isUseAPI()) {
    return request({
      url: '/common/code/totalcount',
      method: 'get',
      params: reqData
    })
  }

  return new Promise(function(resolve, reject) {
    let success = commonCodeData['resData']

    if (reqData.parentCd) {
      success = success.filter(code => {
        return code.parentCd.includes(reqData.parentCd)
      })
    }

    if (reqData.cmmnCd) {
      success = success.filter(code => {
        return code.cmmnCd.includes(reqData.cmmnCd)
      })
    }

    if (reqData.cmmnCdName) {
      success = success.filter(code => {
        return code.cmmnCdName.includes(reqData.cmmnCdName)
      })
    }
    success.totalCount = success.length
    resolve(success)
  })
}

export function saveCode(gridSaveDatas) {
  console.log('gridSaveDatas', gridSaveDatas)

  if (isUseAPI()) {
    var saveActions = []
    // 한번에 보내서 처리하기 위해 필요한 정보들을 형식에 맞게 담아준다.
    var createdAction = function(rowDatas) {
      // row 값을 보내 추가 처리
      return request({
        url: '/common/codes',
        method: 'post',
        data: rowDatas
      })
    }
    // 한번에 보내서 처리하기 위해 필요한 정보들을 형식에 맞게 담아준다.
    var updatedAction = function(rowDatas) {
      // row 값을 보내 업데이트 처리
      return request({
        url: '/common/codes',
        method: 'put',
        data: rowDatas
      })
    }
    // 한번에 보내서 처리하기 위해 필요한 정보들을 형식에 맞게 담아준다.
    var deletedAction = function(rowDatas) {
      // row 값을 보내 삭제 처리
      return request({
        url: '/common/codes',
        method: 'delete',
        data: rowDatas
      })
    }

    // created 에 담긴 데이터가 있으면, request post 틀에 맞춰 만들어준다
    // 전체 데이터를 배열로 담아 넘긴다
    if (gridSaveDatas.created && gridSaveDatas.created.length > 0) {
      saveActions.push(createdAction(gridSaveDatas.created))
    }
    // updated 에 담긴 데이터가 있으면, request post 틀에 맞춰 만들어준다
    // 전체 데이터를 배열로 담아 넘긴다
    if (gridSaveDatas.updated && gridSaveDatas.updated.length > 0) {
      saveActions.push(updatedAction(gridSaveDatas.updated))
    }
    // deleted 에 담긴 데이터가 있으면, request delete 틀에 맞춰 만들어준다
    // 전체 데이터를 배열로 담아 넘긴다
    if (gridSaveDatas.deleted && gridSaveDatas.deleted.length > 0) {
      saveActions.push(deletedAction(gridSaveDatas.deleted))
    }

    // 차후 변경될 Restful 형식에 따라 수정해야 함
    // axios.all 을 사용하면 post, delete, put을 한꺼번에 처리 가능하다.
    // 하나하나씩 따로 보내서 처리할경우 리턴 값을 각각 받아야해서 한번에 보내 처리한다.
    return (
      axios
        .all(saveActions)
        // saveActions에 담긴 요청이 전부 성공하면 200 을 던져준다
        .then(response => {
          return response
        })
        .catch(error => {
          // saveActions에 담긴 요청이 하나라도 실패하면 에러를 던져준다
          return error
        })
    )
  }

  return new Promise(function(resolve, reject) {
    resolve('200')
  })
}
