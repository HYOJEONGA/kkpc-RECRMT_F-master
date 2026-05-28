import store from '@/store'

export default function(msg) {
  return new Promise((resolve, reject) => {
    store
      .dispatch('ShowConfirm', msg)
      .then(() => {
        resolve()
      })
      .catch(err => {
        // catch를 만들지 않으면 에러가 출력됩니다.
        // 상관없는 에러긴 하나 이렇게 빈공간을 만들어 줘도 되요.
        if (err) {
        }
      })
  })
}
