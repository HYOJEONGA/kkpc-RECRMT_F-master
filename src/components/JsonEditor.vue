<template>
  <div class="json-editor">
    <textarea ref="textarea"/>
  </div>
</template>

<script>
import CodeMirror from 'codemirror'
import 'codemirror/addon/lint/lint.css'
import 'codemirror/lib/codemirror.css'
import 'codemirror/theme/rubyblue.css'
import 'codemirror/mode/javascript/javascript'
import 'codemirror/addon/lint/lint'
import 'codemirror/addon/lint/json-lint'
import 'codemirror/addon/scroll/simplescrollbars'
import 'codemirror/addon/scroll/simplescrollbars.css'
require('script-loader!jsonlint')

export default {
  name: 'JsonEditor',
  /* eslint-disable vue/require-prop-types */
  props: {
    editorModel: [Object, Array],
    change: Function
  },
  data() {
    return {
      jsonEditor: false
    }
  },
  watch: {
    editorModel(value) {
      const editor_value = this.jsonEditor.getValue()
      if (value !== editor_value) {
        this.jsonEditor.setValue(JSON.stringify(this.editorModel, null, 2))
      }
    }
  },
  mounted() {
    this.jsonEditor = CodeMirror.fromTextArea(this.$refs.textarea, {
      lineNumbers: true,
      mode: 'application/json',
      gutters: ['CodeMirror-lint-markers'],
      theme: 'rubyblue',
      lint: true,
      scrollbarStyle: 'simple'
    })

    this.jsonEditor.setValue(JSON.stringify(this.editorModel, null, 2))
    // 최초 값을 부모에 넘긴다.

    if (this.change) {
      this.change(this.jsonEditor.getValue())
      this.jsonEditor.on('change', cm => {
        this.change(cm.getValue())
      })
    }
  },
  methods: {
    getValue() {
      return this.jsonEditor.getValue()
    }
  },
  beforeDestroy() {
    this.jsonEditor.toTextArea()
  }
}
</script>

<style scoped>
.json-editor {
  height: 100%;
  position: relative;
}
.json-editor >>> .CodeMirror {
  height: auto;
  min-height: 300px;
  max-height: 100vh;
}
.json-editor >>> .CodeMirror-scroll {
  min-height: 300px;
  max-height: 100vh;
}
.json-editor >>> .cm-s-rubyblue span.cm-string {
  color: #f08047;
}
</style>
