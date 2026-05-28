import sampleWoodTemplate from './mock/woodTemplate.json'
import inputGridSelectList from './mock/inputGridSelect.json'
import userList from './mock/woodTemplate1.json'
import treeData from './mock/treeData.json'
import grid1tree1Data from './mock/grid1tree1Data.json'
import groupList from './mock/groupGridList.json'
import request from '@/utils/request'
import { isUseAPI } from '@/utils/check'

export function getWoodTemplate(reqData) {
  if (!reqData) reqData = {}
  if (!reqData.itemsPerPage) reqData.itemsPerPage = 10
  if (!reqData.currentPage) reqData.currentPage = 1

  let params = {
    _start: (reqData.currentPage - 1) * reqData.itemsPerPage,
    _limit: reqData.itemsPerPage
  }

  if (isUseAPI()) {
    // 차후 변경될 Restful 형식에 따라 수정해야 함
    return request({
      url: '/login/user',
      method: 'get',
      params
    })
  }

  return new Promise(function(resolve, reject) {
    var success = []
    success = sampleWoodTemplate.slice(
      params._start,
      params._start + params._limit
    )
    for (let row of success) row.count = _.random(100)
    resolve(success)
  })
}

// 총 페이지수
export function getWoodTemplateCount(inputData) {
  // local 개발 환경이 아닐 경우, 무조건 서버를 조회해야 함

  if (isUseAPI()) {
    // 차후 변경될 Restful 형식에 따라 수정해야 함
    return request({
      url: '/woodwork/templateCount',
      method: 'get'
    })
  }

  // restful api를 사용하지 않을 경우
  // mockupData 에서 조회해 온 리스트 총개수를 넘긴다.
  return new Promise(function(resolve, reject) {
    var woodTemplateCnt = sampleWoodTemplate.length
    resolve(woodTemplateCnt)
  })
}

export function getGroupList(reqData) {
  if (!reqData) reqData = {}
  if (!reqData.itemsPerPage) reqData.itemsPerPage = 10
  if (!reqData.currentPage) reqData.currentPage = 1

  let params = {
    _start: (reqData.currentPage - 1) * reqData.itemsPerPage,
    _limit: reqData.itemsPerPage
  }

  if (isUseAPI()) {
    // 차후 변경될 Restful 형식에 따라 수정해야 함
    return request({
      url: '/login/user',
      method: 'get',
      params
    })
  }

  return new Promise(function(resolve, reject) {
    var success = []
    success = groupList.slice(params._start, params._start + params._limit)
    for (let row of success) row.count = _.random(100)
    resolve(success)
  })
}

// 총 페이지수
export function getGroupListCount(inputData) {
  // local 개발 환경이 아닐 경우, 무조건 서버를 조회해야 함

  if (isUseAPI()) {
    // 차후 변경될 Restful 형식에 따라 수정해야 함
    return request({
      url: '/woodwork/groupCount',
      method: 'get'
    })
  }

  // restful api를 사용하지 않을 경우
  // mockupData 에서 조회해 온 리스트 총개수를 넘긴다.
  return new Promise(function(resolve, reject) {
    var groupListCnt = groupList.length
    resolve(groupListCnt)
  })
}

export function getUserList(reqData) {
  if (!reqData) reqData = {}
  if (!reqData.itemsPerPage) reqData.itemsPerPage = 10
  if (!reqData.currentPage) reqData.currentPage = 1

  let params = {
    _start: (reqData.currentPage - 1) * reqData.itemsPerPage,
    _limit: reqData.itemsPerPage
  }

  if (isUseAPI()) {
    // 차후 변경될 Restful 형식에 따라 수정해야 함
    return request({
      url: '/login/user',
      method: 'get',
      params
    })
  }

  return new Promise(function(resolve, reject) {
    var success = []
    success = userList.slice(params._start, params._start + params._limit)
    for (let row of success) row.count = _.random(100)
    resolve(success)
  })
}

// 총 페이지수
export function getUserListCount(inputData) {
  // local 개발 환경이 아닐 경우, 무조건 서버를 조회해야 함

  if (isUseAPI()) {
    // 차후 변경될 Restful 형식에 따라 수정해야 함
    return request({
      url: '/woodwork/userCount',
      method: 'get'
    })
  }

  // restful api를 사용하지 않을 경우
  // mockupData 에서 조회해 온 리스트 총개수를 넘긴다.
  return new Promise(function(resolve, reject) {
    var userListCnt = userList.length
    resolve(userListCnt)
  })
}

// select box 데이터 리스트 조회
export function getSelectList(selectType) {
  if (isUseAPI()) {
    // 차후 변경될 Restful 형식에 따라 수정해야 함
    return request({
      url: '/woodwork/selectList',
      method: 'get'
    })
  }
  // restful api를 사용하지 않을 경우
  return new Promise(function(resolve, reject) {
    resolve(inputGridSelectList[selectType])
  })
}

export function getMenus() {
  // local 개발 환경이 아닐 경우, 무조건 서버를 조회해야 함
  if (isUseAPI()) {
    return request({
      url: '/menu',
      method: 'get'
    })
  }

  // restful api를 사용하지 않을 경우
  return new Promise(function(resolve, reject) {
    resolve(treeData)
  })
}

export function getDatas(reqData) {
  if (!reqData) reqData = {}
  if (!reqData.itemsPerPage) reqData.itemsPerPage = 10
  if (!reqData.currentPage) reqData.currentPage = 1

  let params = {
    _start: (reqData.currentPage - 1) * reqData.itemsPerPage,
    _limit: reqData.itemsPerPage
  }

  // local 개발 환경이 아닐 경우, 무조건 서버를 조회해야 함
  if (isUseAPI()) {
    return request({
      url: '/grid1tree1',
      method: 'get',
      params
    })
  }

  // restful api를 사용하지 않을 경우
  return new Promise(function(resolve, reject) {
    var success = []
    success = grid1tree1Data.slice(params._start, params._start + params._limit)
    for (let row of success) row.count = _.random(100)
    resolve(success)
  })
}

export function getDatasCount(inputData) {
  // local 개발 환경이 아닐 경우, 무조건 서버를 조회해야 함
  if (isUseAPI()) {
    return request({
      url: '/woodwork/dataCount',
      method: 'get'
    })
  }

  // restful api를 사용하지 않을 경우
  return new Promise(function(resolve, reject) {
    var dataListCnt = grid1tree1Data.length
    resolve(dataListCnt)
  })
}

export function saveSampleData(data) {
  if (isUseAPI()) {
    // 차후 변경될 Restful 형식에 따라 수정해야 함
    return request({
      url: '/woodwork/save',
      method: 'post'
    })
  }
  // restful api를 사용하지 않을 경우
  return new Promise(function(resolve, reject) {
    resolve('200')
  })
}

export function updateSampleData(data) {
  if (isUseAPI()) {
    // 차후 변경될 Restful 형식에 따라 수정해야 함
    return request({
      url: '/woodwork/update',
      method: 'put'
    })
  }
  // restful api를 사용하지 않을 경우
  return new Promise(function(resolve, reject) {
    resolve('200')
  })
}

export function deleteSampleData(data) {
  if (isUseAPI()) {
    // 차후 변경될 Restful 형식에 따라 수정해야 함
    return request({
      url: '/woodwork/delete',
      method: 'delete'
    })
  }
  // restful api를 사용하지 않을 경우
  return new Promise(function(resolve, reject) {
    resolve('200')
  })
}
