import permission from './permission'
import { Draggable } from 'draggable-vue-directive'

let Directives = {
  install (Vue, options) {
    Vue.use(permission)
    Vue.directive('draggable', Draggable)

    Vue.mixin({
      methods: {
        moveFocus(ref) {
          setTimeout(() => {
            this.$refs[ref].focus()
          }, 100)
        }
      }
    })
  }
}

export default Directives
