import request from '@/utils/request'

export function uploadEstimate(data) {
  return request({
    url: '/process/report/send',
    method: 'post',
    data: data
  })
}
