let targetFlag = location.hash.indexOf('#/hr-viewer')

if (targetFlag === -1) {
  require('./service.js')
} else {
  require('./page.js')
}
