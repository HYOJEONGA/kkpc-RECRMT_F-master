'use strict'
function timer(callback) {
  setTimeout(() => {
    console.log('Times up - stop!')
    callback && callback()
  }, 5000)
}

module.exports = timer
