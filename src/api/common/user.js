import userMockupData from './mock/user.json'
// import buttonPermissionData from './mock/buttonPermission.json'
// import userPermissionsData from './mock/userPermissions.json'
// import userIdData from './mock/userId.json'
import userMyMenuMockupData from './mock/userMyMenuData.json'
import request from '@/utils/request'
import { isUseAPI } from '@/utils/check'
import store from '@/store'
import axios from 'axios'
import envs from '../../envs.js'

// 인증번호를 전송하는 함수
export function sendCertificateNumber(name, fromPhoneNumber, toPhoneNumber) {
  // local 개발 환경이 아닐 경우, 무조건 서버를 조회해야 함
  if (isUseAPI()) {
    // 차후 변경될 Restful 형식에 따라 수정해야 함
    return request({
      url: `/login/auth/phone?fromPhone=${fromPhoneNumber}&phone=${toPhoneNumber}`,
      method: 'get'
    })
  }
  // restful api를 사용하지 않을 경우
  return new Promise(function(resolve, reject) {
    var res = toPhoneNumber.substring(3, 9)
    if (res) {
      resolve(res)
    } else {
      var error = { code: '401' }
      reject(error)
    }
  })
}
// 사용자가 입력한 인증번호와 store 내 인증번호를 확인하는 함수
export function certificateNumberComplete(inptCertificateNumber) {
  // local 개발 환경이 아닐 경우, 무조건 서버를 조회해야 함
  if (isUseAPI()) {
    // 차후 변경될 Restful 형식에 따라 수정해야 함
    return request({
      url: `/login/auth/confirm?authnum=${inptCertificateNumber}`,
      method: 'get'
    })
  }
  // restful api를 사용하지 않을 경우
  return new Promise(function(resolve, reject) {
    if (
      store.state.user.registPhoneNumber.substring(3, 9) ===
      inptCertificateNumber
    ) {
      var success = true
      resolve(success)
    } else {
      var error = { code: '401' }
      reject(error)
    }
  })
}
// 가입시 아이디 중복 체크 함수
export function registUserDataChk(userId) {
  // local 개발 환경이 아닐 경우, 무조건 서버를 조회해야 함
  if (isUseAPI()) {
    return request({
      url: '/login/users/user_id/' + userId,
      method: 'get'
    })
  }
  // restful api를 사용하지 않을 경우
  // user.json에 등록된 값을 기준으로 고유값이 이미 존재할 경우
  // 해당값을 response 로 넘겨준다.
  return new Promise(function(resolve, reject) {
    var res = _.find(userMockupData, { user_id: userId })
    if (res) {
      resolve(res)
    } else {
      var error = { code: '401' }
      reject(error)
    }
  })
}
// 사용자 목록 조회
export function getUsers(reqData) {
  // local 개발 환경이 아닐 경우, 무조건 서버를 조회해야 함
  // 조회 조건 셋팅, 값이 없을 때는 현재 페이지는 1, 조회 대상 개수는 10개로 default 셋팅
  if (!reqData) reqData = {}
  if (!reqData.itemsPerPage) reqData.itemsPerPage = 10
  if (!reqData.currentPage) reqData.currentPage = 1

  let data = {
    _start: (reqData.currentPage - 1) * reqData.itemsPerPage,
    _limit: reqData.itemsPerPage
  }
  // local 개발 환경이 아닐 경우, 무조건 서버를 조회해야 함
  if (isUseAPI()) {
    // 차후 변경될 Restful 형식에 따라 수정해야 함
    return request({
      url: '/login/users?kor_nm=' + reqData.kor_nm,
      method: 'get'
    })
  }
  // restful api를 사용하지 않을 경우
  // mockupData 에서 조회해 온 리스트를 넘긴다.
  return new Promise(function(resolve, reject) {
    var success = []
    if (reqData) {
      // 입력된 kor_nm 가 있을 경우 해당 kor_nm과 같은 kor_nm과 를 가진 user만 조회
      success = userMockupData.filter(user => {
        return user.kor_nm.includes(reqData.kor_nm)
      })
    }
    success = success.slice(data._start, data._start + data._limit)
    for (let row of success) row.count = _.random(100)
    resolve(success)
  })
}

// 사용자 목록 갯수 조회
export function getUserCount(reqData) {
  // local 개발 환경이 아닐 경우, 무조건 서버를 조회해야 함
  if (isUseAPI()) {
    // 차후 변경될 Restful 형식에 따라 수정해야 함
    return request({
      url: '/login/users?kor_nm=' + reqData.kor_nm,
      method: 'get'
    })
  }
  // restful api를 사용하지 않을 경우
  // mockupData 에서 조회해 온 리스트를 넘긴다.
  return new Promise(function(resolve, reject) {
    // 유저 데이터에서 검색조건과 일치하는 데이터를 찾는다.
    var returnUserList = userMockupData
    // 검색 조건이 전부 null 이면 모든 리스트 리턴
    resolve(returnUserList.length)
  })
}

// 사용자 등록 및 수정
export function saveUsers(gridSaveDatas) {
  console.log('gridSaveDatas', gridSaveDatas)
  // local 개발 환경이 아닐 경우, 무조건 서버를 조회해야 함
  if (isUseAPI()) {
    var saveActions = []
    // 한번에 보내서 처리하기 위해 필요한 정보들을 형식에 맞게 담아준다.
    var createdAction = function(rowDatas) {
      // row 값을 보내 추가 처리
      return request({
        url: '/login/users',
        method: 'post',
        data: rowDatas
      })
    }
    // 한번에 보내서 처리하기 위해 필요한 정보들을 형식에 맞게 담아준다.
    var updatedAction = function(rowDatas) {
      // row 값을 보내 업데이트 처리
      return request({
        url: '/login/users',
        method: 'put',
        data: rowDatas
      })
    }
    // 한번에 보내서 처리하기 위해 필요한 정보들을 형식에 맞게 담아준다.
    var deletedAction = function(rowDatas) {
      // row 값을 보내 삭제 처리
      return request({
        url: '/login/users',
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
        .then(reponse => {
          return '200'
        })
        .catch(error => {
          // saveActions에 담긴 요청이 하나라도 실패하면 에러를 던져준다
          return error
        })
    )
  }
  // restful api를 사용하지 않을 경우
  // 성공으로 200 코드를 넘긴다.
  return new Promise(function(resolve, reject) {
    resolve('200')
  })
}
// 마이 메뉴 조회 API
export function getMyMenu(userId) {
  // local 개발 환경이 아닐 경우, 무조건 서버를 조회해야 함
  if (isUseAPI()) {
    return request({
      url: '/hiway/mymenus/apps/' + envs.systemId,
      method: 'get',
      meta: { apiVersion: '2.0.0' }
    })
  }
  // restful api를 사용하지 않을 경우
  // user.json에 등록된 값을 기준으로 고유값이 이미 존재할 경우
  // 해당값을 response 로 넘겨준다.
  return new Promise(function(resolve, reject) {
    var res = userMyMenuMockupData[userId]
    if (res) {
      resolve(res)
    } else {
      // var error = { code: '401' }
      // reject(error)
      resolve([])
    }
  })
}
// 마이 메뉴 저장 API
export function saveMyMenu(gridSaveDatas) {
  // local 개발 환경이 아닐 경우, 무조건 서버를 조회해야 함
  if (isUseAPI()) {
    var saveActions = []
    // 한번에 보내서 처리하기 위해 필요한 정보들을 형식에 맞게 담아준다.
    var createdAction = function(rowDatas) {
      // row 값을 보내 추가 처리
      return request({
        url: '/hiway/mymenus/apps/' + envs.systemId,
        method: 'post',
        data: rowDatas
      })
    }
    var updatedAction = function(rowDatas) {
      // row 값을 보내 추가 처리
      return request({
        url: '/hiway/mymenus/apps/' + envs.systemId,
        method: 'put',
        data: rowDatas
      })
    }
    // 한번에 보내서 처리하기 위해 필요한 정보들을 형식에 맞게 담아준다.
    var deletedAction = function(rowDatas) {
      // row 값을 보내 삭제 처리
      return request({
        url: '/hiway/mymenus/apps/' + envs.systemId,
        method: 'delete',
        data: rowDatas
      })
    }
    // created 에 담긴 데이터가 있으면, request post 틀에 맞춰 만들어준다
    // 전체 데이터를 배열로 담아 넘긴다
    if (gridSaveDatas.created && gridSaveDatas.created.length > 0) {
      saveActions.push(createdAction(gridSaveDatas.created))
    }
    // updated 에 담긴 데이터가 있으면, request put 틀에 맞춰 만들어준다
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
        .then(reponse => {
          return '200'
        })
        .catch(error => {
          // saveActions에 담긴 요청이 하나라도 실패하면 에러를 던져준다
          return error
        })
    )
  }

  // restful api를 사용하지 않을 경우
  // 성공으로 200 코드를 넘긴다.
  return new Promise(function(resolve, reject) {
    resolve('200')
  })
}
