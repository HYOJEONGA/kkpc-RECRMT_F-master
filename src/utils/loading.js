/**
 * 로딩 기능을 Global하게 제어하는 유틸리티
 * EventBus를 기반으로 구성함.
 */

import EventBus from './eventBus'
import { Loading } from 'element-ui'

let loadingQueue = [] // global loading에서 사용하기 위한 다중 호출 제어 Queue
let loadingInstance // 로딩 제어를 위한 인스턴스 포인터
let loadingTerm = 500 // API 비동기로 인해 시점이 안맞아서 깜빡거리는 현상을 제어하기 위한 텀 기간 부여 용

let progressWrap
let progressInner
let progressTick

function ensureProgressBar() {
  if (typeof document === 'undefined') return null
  if (progressWrap) return progressWrap
  progressWrap = document.createElement('div')
  progressWrap.id = 'global-api-progress'
  progressWrap.setAttribute('aria-hidden', 'true')
  progressInner = document.createElement('div')
  progressInner.className = 'global-api-progress__inner'
  progressWrap.appendChild(progressInner)
  document.body.appendChild(progressWrap)
  return progressWrap
}

function startProgressBar() {
  const wrap = ensureProgressBar()
  if (!wrap || !progressInner) return
  clearInterval(progressTick)
  wrap.classList.add('is-active')
  progressInner.style.transition = 'width 0.35s ease-out'
  progressInner.style.width = '0%'
  let current = 0
  progressTick = setInterval(() => {
    current += Math.random() * 7 + 3
    if (current > 92) current = 92
    progressInner.style.width = current + '%'
  }, 320)
}

function stopProgressBar() {
  clearInterval(progressTick)
  progressTick = null
  if (!progressInner || !progressWrap) return
  progressInner.style.transition = 'width 0.2s ease-out'
  progressInner.style.width = '100%'
  setTimeout(() => {
    if (progressWrap) progressWrap.classList.remove('is-active')
    if (progressInner) progressInner.style.width = '0%'
  }, 200)
}

// Event 'start-loading' 으로 동작을 시작하며, UID를 넣어줘야 함.
EventBus.$on('start-loading', uid => {
  loadingInstance = Loading.service({
    fullscreen: true,
    spinner: 'el-icon-loading',
    background: 'rgba(0, 0, 0, 0.5)',
    text: '처리중이오니 잠시만 기다려 주시기바랍니다.'
  })

  loadingQueue.push({
    key: uid,
    done: false,
    time: +new Date()
  })

  if (loadingQueue.length === 1) {
    startProgressBar()
  }
})

// Event 'end-loading'으로 UID를 구분자로 특정 이벤트를 완료함
EventBus.$on('end-loading', (uid, next) => {
  let now = +new Date()
  let target = _.find(loadingQueue, { key: uid })
  if (!target) {
    // 없는 경우, 방어 로직
    target = {
      time: now
    }
  }
  let loadingTime = now - target.time
  // API 비동기 딜레이 부여 (깜빡거림 방지)
  setTimeout(() => {
    target.done = true
    // 모든 비동기 API들이 다 수행됬는지 확인하는 로직
    if (loadingQueue.every(q => q.done)) {
      loadingQueue = []
      if (loadingInstance) loadingInstance.close()
      stopProgressBar()
    }
  }, loadingTerm)

  // 실행 시간을 받아올 때는 callback으로 처리
  if (typeof next === 'function') {
    next(loadingTime)
  }
})

// loading 기능을 초기화 할 경우 사용
EventBus.$on('init-loading', () => {
  loadingQueue = []
  if (loadingInstance) loadingInstance.close()
  stopProgressBar()
})
