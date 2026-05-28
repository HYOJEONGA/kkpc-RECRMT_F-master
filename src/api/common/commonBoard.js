import commonBoardMockupData from './mock/commonBoard.json'
import request from '@/utils/request'
import { isUseAPI } from '@/utils/check'
import day from 'dayjs'

// 게시판 목록 조회
// itemsPerPage, totalItems, currentPage 값을 기준으로 처리 한다.
export function getCommonBoard(reqData) {
  // local 개발 환경이 아닐 경우, 무조건 서버를 조회해야 함
  // 조회 조건 셋팅, 값이 없을 때는 현재 페이지는 1, 조회 대상 개수는 10개로 default 셋팅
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
      url: '/board/',
      method: 'get',
      params
    })
  }

  // restful api를 사용하지 않을 경우
  // mockupData 에서 조회해 온 리스트를 넘긴다.
  return new Promise(function(resolve, reject) {
    var success = []
    success = commonBoardMockupData.slice(
      params._start,
      params._start + params._limit
    )
    for (let row of success) row.count = _.random(100)
    resolve(success)
  })
}
// 총 페이지수
export function getCommonCount(inputData) {
  // local 개발 환경이 아닐 경우, 무조건 서버를 조회해야 함

  if (isUseAPI()) {
    // 차후 변경될 Restful 형식에 따라 수정해야 함
    return request({
      url: '/board/total',
      method: 'get'
    })
  }

  // restful api를 사용하지 않을 경우
  // mockupData 에서 조회해 온 리스트 총개수를 넘긴다.
  return new Promise(function(resolve, reject) {
    var boradCnt = commonBoardMockupData.length
    resolve(boradCnt)
  })
}
// 게시판 상세내용 조회
export function getCommonDetail(id) {
  // local 개발 환경이 아닐 경우, 무조건 서버를 조회해야 함
  if (isUseAPI()) {
    // 차후 변경될 Restful 형식에 따라 수정해야 함
    return request({
      url: `/board/${id}`,
      method: 'get'
    })
  }

  // restful api를 사용하지 않을 경우
  // mockupData 에서 조회해 온 리스트 총개수를 넘긴다.
  return new Promise(function(resolve, reject) {
    var res = _.find(commonBoardMockupData, { id: id })
    if (res) {
      res.count = _.random(100)
      res.create_date = day(res.create_date).format('YYYY-MM-DD HH:mm:ss')
      resolve(_.cloneDeep(res))
    } else {
      var error = { code: '401' }
      reject(error)
    }
  })
}

// 게시판 등록
export function createCommonDetail(data) {
  // local 개발 환경이 아닐 경우, 무조건 서버를 조회해야 함
  if (isUseAPI()) {
    return request({
      url: '/board',
      method: 'post',
      data
    })
  }

  // restful api를 사용하지 않을 경우
  // 성공으로 200 코드를 넘긴다.
  return new Promise(function(resolve, reject) {
    resolve('200')
  })
}

// 게시판 수정
export function updateCommonDetail(data) {
  // local 개발 환경이 아닐 경우, 무조건 서버를 조회해야 함
  if (isUseAPI()) {
    return request({
      url: `/board/${data.id}`,
      method: 'put',
      data
    })
  }

  // restful api를 사용하지 않을 경우
  // 성공으로 200 코드를 넘긴다.
  return new Promise(function(resolve, reject) {
    resolve('200')
  })
}

// 게시글 삭제
export function deleteItem(id) {
  // local 개발 환경이 아닐 경우, 무조건 서버를 조회해야 함
  if (isUseAPI()) {
    return request({
      url: `/board/${id}`,
      method: 'delete'
    })
  }

  // restful api를 사용하지 않을 경우
  // 성공으로 200 코드를 넘긴다.
  return new Promise(function(resolve, reject) {
    resolve('200')
  })
}
