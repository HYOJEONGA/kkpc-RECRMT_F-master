<template>
  <div ref="tuiEditor"></div>
</template>
<script>
import localStore from '@/utils/localStore'
import editorEvents from './editorEvents'
import editorDefaultOptions from './editorDefaultOptions'
import valueUpdateMethod from './valueUpdateMethod'
import 'tui-editor/dist/tui-editor.css'
import 'tui-editor/dist/tui-editor-contents.css'
import 'tui-editor/dist/tui-editor-extColorSyntax'
import 'tui-color-picker/dist/tui-color-picker.css'
import Editor from 'tui-editor'
import envs from '@/envs'

export default {
  name: 'TuiEditor',
  props: {
    previewStyle: {
      type: String,
      default: 'tab'
    },
    height: {
      type: String,
      default: '300px'
    },
    value: {
      type: String,
      default: ''
    },
    mode: {
      type: String,
      default: 'markdown'
    },
    options: {
      type: Object,
      default() {
        return editorDefaultOptions
      }
    },
    html: {
      type: String
    },
    visible: {
      type: Boolean,
      default: true
    }
  },
  data() {
    return {
      editor: null,
      locale: 'ko'
    }
  },
  created() {
    // 유틸리티에서 사용자가 정의한 locale 정보를 가져온다.
    var locale = localStore.get('locale')
    // 이전에 설정한 locale 정보가 없을 경우, envs에 셋팅된 값을 가져온다.
    if (!locale) {
      locale = envs.framework.locale
    }
    this.locale = locale
  },
  computed: {
    editorOptions() {
      const optionsSet = Object.assign({}, editorDefaultOptions, this.options)
      if (!this.options.initialValue) optionsSet.initialValue = this.value
      if (!this.options.initialEditType) optionsSet.initialEditType = this.mode
      if (!this.options.height) optionsSet.height = this.height
      if (!this.options.previewStyle) { optionsSet.previewStyle = this.previewStyle }

      if (!this.options.language) { optionsSet.language = this.locale }

      return optionsSet
    }
  },
  watch: {
    previewStyle(newValue) {
      this.editor.changePreviewStyle(newValue)
    },
    value(newValue, preValue) {
      if (newValue !== preValue && newValue !== this.editor.getValue()) {
        this.editor.setValue(newValue)
      }
    },
    height(newValue) {
      this.editor.height(newValue)
    },
    mode(newValue) {
      this.editor.changeMode(newValue)
    },
    html(newValue) {
      this.editor.setHtml(newValue)
      this.$emit('input', this.editor.getValue())
    },
    visible(newValue) {
      if (newValue) {
        this.editor.show()
      } else {
        this.editor.hide()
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

    const options = Object.assign(this.editorOptions, {
      el: this.$refs.tuiEditor,
      events: eventOption
    })

    this.editor = new Editor(options)
    if (this.$listeners.input) {
      this.editor.on('change', () => {
        this.$emit('input', this.editor.getValue())
      })
    }
  },
  destroyed() {
    editorEvents.forEach(event => {
      this.editor.off(event)
    })
    this.editor.remove()
  },
  methods: {
    invoke(methodName, ...args) {
      let result = null
      if (this.editor[methodName]) {
        result = this.editor[methodName](...args)
        if (valueUpdateMethod.indexOf(methodName) > -1) {
          this.$emit('input', this.editor.getValue())
        }
      }

      return result
    }
  }
}
</script>
