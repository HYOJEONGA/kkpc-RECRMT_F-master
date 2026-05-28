<template>
  <div class="w-full">
    <div class="w-full text-right my-8 mr-8">
      <button
        @click="loadPage"
        class="no_btn px-5 py-1 bg-white border border-solid focus:outline-none"
      >상신 문서 만들기</button>
    </div>
    <div class="w-full flex">
      <iframe
        name="applyBox"
        class="w-full lg:w-1/2 apply_iframe_box mx-auto"
        ref="applyBox"
        :src="box.src"
        @load="loadedBox"
        frameborder="0"
      ></iframe>
      <iframe
        name="confirmBox"
        class="w-full lg:w-1/2 apply_iframe_box mx-auto"
        ref="confirmBox"
        frameborder="0"
      ></iframe>
    </div>
  </div>
</template>

<script>
import Message from '@/utils/message'
import axios from 'axios'
import { isDevelopment } from '@/utils/check'

export default {
  name: 'ApplyMaker',
  data() {
    return {
      prefix: '/payment-form/',
      box: {
        src: ''
      },
      styled: '',
      callback: ''
    }
  },
  props: {
    docData: {
      type: Object,
      require: true
    },
    fileName: {
      type: String,
      require: true
    }
  },
  created() {
    axios.get(this.prefix + 'css/editor.css').then(res => {
      this.styled = res.data
    }).catch(() => {})
  },
  methods: {
    getTargetDoc() {
      return (
        this.$refs.applyBox.contentDocument ||
        this.$refs.applyBox.contentWindow.document
      )
    },
    getConfirmDoc() {
      return (
        this.$refs.confirmBox.contentDocument ||
        this.$refs.confirmBox.contentWindow.document
      )
    },
    getWindowObject() {
      return this.$refs.applyBox.contentWindow || this.$refs.applyBox
    },
    addScript() {
      return new Promise((resolve, reject) => {
        let targetDoc = this.getTargetDoc()
        // iframe 안에 vue 추가
        const script = targetDoc.createElement('script')
        script.src = this.prefix + 'js/vue.min.js'
        targetDoc.head.appendChild(script)
        script.onload = () => {
          // Vue가 올라오면 수행
          resolve()
        }
      })
    },
    loadPage() {
      // 적용 버튼 누르면 iFrame에 해당 page가 출력된다.
      if (!this.fileName) {
        Message.warn('선택된 페이지가 없습니다.')
        return
      }

      let timeStamp = +new Date()
      let url = this.prefix + `${this.fileName}.html?t=${timeStamp}`
      this.box.src = url

      return new Promise((resolve, reject) => {
        this.callback = html => {
          resolve(html)
        }
      })
    },
    reload() {
      // page 재조회
      this.loadPage()
    },
    loadedBox() {
      if (!this.box.src) return
      // iframe이 다시 재조회 될 때 실행
      // Vue를 추가 한다.
      this.addScript().then(() => {
        // vue 가 올라왔을 경우...
        // 내부 스크립트에 State로 사용할 Data를 inject
        let targetDoc = this.getTargetDoc()
        let targetWindow = this.getWindowObject()
        const style = targetDoc.createElement('style')
        style.text = this.styled
        targetDoc.body.appendChild(style)
        // targetDoc.body.id = 'iframeApp'
        const script = targetDoc.createElement('script')
        targetWindow.docData = { ...this.docData }

        if (isDevelopment()) {
          console.log('[Development] docData >>>', JSON.stringify(this.docData))
        }

        // console.log('targetWindow.docData >>>', targetWindow.docData)

        targetWindow.loadCallback = () => {
          // console.log('mounted... call getDoc', this.getDoc())
          let confirmBox = this.getConfirmDoc()
          let html = this.getDoc() + `<style>${this.styled}</style>`
          confirmBox.body.innerHTML = html
          if (this.callback) {
            this.callback(html)
            this.callback = ''
          }
        }
        script.text = `
          var htmlData = JSON.parse(JSON.stringify(docData))

          try {
            new Vue({
              el: '#iframeApp',
              data: htmlData,
              created: function() {
                console.log('HTML Make Start...')
              },
              mounted: function() {
                loadCallback()
              }
            })
          } catch(e) {
            console.error(e)
          }
        `
        targetDoc.head.appendChild(script)
      }).catch(() => {})
    },
    getDoc() {
      let targetDoc = this.getTargetDoc()
      return targetDoc.body.innerHTML
    }
  }
}
</script>

<style lang="less" scoped>
.apply_iframe_box {
  width: 700px;
  height: 768px;
  border: 1px solid green;
}
</style>
