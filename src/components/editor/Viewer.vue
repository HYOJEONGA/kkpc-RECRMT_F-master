<template>
  <div ref="tuiEditorViewer"></div>
</template>
<script>
import editorEvents from './editorEvents'
import 'tui-editor/dist/tui-editor.css'
import 'tui-editor/dist/tui-editor-contents.css'
import Viewer from 'tui-editor'

export default {
  name: 'TuiEditorViewer',
  props: {
    height: {
      type: String,
      default: '300px'
    },
    value: {
      type: String,
      default: ''
    }
  },
  data() {
    return {
      editor: null
    }
  },
  watch: {
    value(val, preVal) {
      if (val !== preVal) {
        this.editor.setValue(val)
      }
    }
  },
  mounted() {
    const eventOption = {}
    editorEvents.forEach(event => {
      eventOption[event] = (...args) => {
        this.$emit(event, ...args)
      }
    })

    this.editor = Viewer.factory({
      el: this.$refs.tuiEditorViewer,
      events: eventOption,
      viewer: true,
      initialValue: this.value,
      height: this.height
    })
  },
  destroyed() {
    editorEvents.forEach(event => {
      this.editor.off(event)
    })
    this.editor.remove()
  }
}
</script>
