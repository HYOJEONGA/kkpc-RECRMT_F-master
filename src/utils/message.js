import { Message } from 'element-ui'

export default {
  duration: 2000,
  setDuration(time) {
    this.duration = time
  },
  info(msg) {
    Message({
      message: msg,
      duration: this.duration
    })
  },
  success(msg, res) {
    if (res && res.result) {
      msg = res.result.message
    }
    Message({
      message: msg,
      type: 'success',
      duration: this.duration
    })
  },
  warn(msg) {
    Message({
      message: msg,
      type: 'warning',
      duration: this.duration
    })
  },
  err(msg) {
    Message({
      message: msg,
      type: 'error',
      duration: this.duration
    })
  }
}
