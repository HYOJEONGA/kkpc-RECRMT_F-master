import videoOverlayData from './mock/videoOverlayData.json'
// 오버레이 정보를 조회한다.
export function retrieveData(data) {
  return new Promise((resolve, reject) => {
    var res = videoOverlayData
    resolve(res)
  })
}
