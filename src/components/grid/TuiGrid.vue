<template>
  <div ref="tuiGrid"></div>
</template>

<script>
import Grid from 'tui-grid'
import 'tui-grid/dist/tui-grid.css'

const gridEvents = [
  'beforeRequest',
  'check',
  'click',
  'collapsed',
  'collapsedAll',
  'dblclick',
  'deleteRange',
  'errorResponse',
  'expanded',
  'expandedAll',
  'failResponse',
  'focusChange',
  'mousedown',
  'mouseout',
  'mouseover',
  'response',
  'selection',
  'successResponse',
  'uncheck'
]

const presetTheme = ['default', 'striped', 'clean']

const presetLanguage = ['en', 'ko']

export default {
  name: 'TuiGrid',
  props: {
    rowData: {
      type: Array,
      required: true
    },
    columnData: {
      type: Array,
      required: true
    },
    saveApi: {
      type: Function,
      required: false
    },
    options: {
      type: Object,
      default() {
        return {}
      }
    },
    theme: {
      type: [String, Object],
      validator(value) {
        let result = false
        if (typeof value === 'string') {
          result = presetTheme.indexOf(value) > -1
        } else {
          result = value.hasOwnProperty('name') && value.hasOwnProperty('value')
        }
        return result
      }
    },
    language: {
      type: [String, Object],
      validator(value) {
        let result = false
        if (typeof value === 'string') {
          result = presetLanguage.indexOf(value) > -1
        } else {
          result = value.hasOwnProperty('name') && value.hasOwnProperty('value')
        }
        return result
      }
    }
  },
  data() {
    return {
      gridInstance: null,
      default: {
        theme: {
          cell: {
            evenRow: {
              background: '#fff'
            },
            oddRow: {
              background: '#fff'
            }
          }
        }
      }
    }
  },
  watch: {
    rowData(newData) {
      this.invoke('setData', newData)
    },
    columnData(newColumns) {
      this.invoke('setColumns', newColumns)
    }
  },
  mounted() {
    const options = Object.assign({}, this.options, {
      el: this.$refs.tuiGrid,
      data: this.rowData,
      columns: this.columnData
    })
    this.gridInstance = new Grid(options)
    this.addEventListeners()
    this.applyTheme()
    this.setLanguage()

    this.$nextTick(() => {
      // 내부 그리드의 width가 시점 문제로 조정 되지 않는 이슈는 글로벌 이벤트로 해결
      jglib.callResizeEvent()
    })
  },
  destroyed() {
    gridEvents.forEach(eventName => this.gridInstance.off(eventName))
    this.gridInstance.destroy()
  },
  methods: {
    addEventListeners() {
      gridEvents.forEach(eventName => {
        this.gridInstance.on(eventName, (...args) =>
          this.$emit(eventName, ...args)
        )
      })
    },
    applyTheme() {
      if (this.theme) {
        if (typeof this.theme === 'string') {
          Grid.applyTheme(this.theme)
        } else {
          Grid.applyTheme(this.theme.name, this.theme.value)
        }
      } else {
        console.log('apply default theme...', this.default.theme)
        Grid.applyTheme('default', this.default.theme)
      }
    },
    setLanguage() {
      if (this.language) {
        if (typeof this.language === 'string') {
          Grid.setLanguage(this.language)
        } else {
          Grid.setLanguage(this.language.name, this.language.value)
        }
      }
    },
    save() {
      if (typeof this.saveApi !== 'function') {
        return
      }
      // 수정, 추가, 삭제 상태의 그리드 데이터를 가져온다
      let gridAllChangeData = this.gridInstance.getModifiedRows()
      let gridSaveDatas = {
        created: gridAllChangeData.createdRows,
        updated: gridAllChangeData.updatedRows,
        deleted: gridAllChangeData.deletedRows
      }
      return new Promise((resolve, reject) => {
        this.saveApi(gridSaveDatas)
          .then(response => {
            resolve()
          })
          .catch(error => {
            reject(error)
          })
      })
    },
    getRootElement() {
      return this.$refs.tuiGrid
    },
    invoke(methodName, ...args) {
      let result
      if (
        (methodName === 'setData' || methodName === 'resetData') &&
        args.length > 0
      ) {
        const clonedData = JSON.parse(JSON.stringify(args[0]))
        if (args.length > 1) {
          this.gridInstance[methodName](clonedData, args[1])
        } else {
          this.gridInstance[methodName](clonedData)
        }
      } else if (this.gridInstance[methodName]) {
        result = this.gridInstance[methodName](...args)
      }
      return result
    }
  }
}
</script>
