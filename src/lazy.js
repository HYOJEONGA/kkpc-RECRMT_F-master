/**
 * Javascript Libarary 들을 늦게 가져오기 위한 기능
 * EventHandler와 연동되어 주요 무거운 라이브러리들을 늦게 가져오게 한다.
 * 전역 이벤트 발생과 같이 연동되어 사용되어야 한다.
 */
import EventHandler from '@/utils/eventHandler'

const lazyLoadUrlList = [
  {
    url: 'external/pdf/build/pdf.js',
    key: 'loaded-pdf',
    callback() {
      pdfjsLib.GlobalWorkerOptions.workerSrc =
        'external/pdf/build/pdf.worker.js'
    }
  }
  // {
  //   url: 'external/pdf/web/viewer.js',
  //   key: 'loaded-pdf-viewer'
  // }
]

lazyLoadUrlList.forEach(t => {
  jglib.scriptLoader(t.url, t.key).then(r => {
    if (t.callback) t.callback()
    EventHandler.emit(t.key)
    console.log('[Heavy script] load end -', t.key)
  }).catch(() => {})
})
