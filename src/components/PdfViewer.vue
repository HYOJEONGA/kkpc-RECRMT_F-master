<template>
  <div class="w-full">
    <iframe
      class="w-full h-screen pdf_content_h"
      ref="pdfViewer"
      :src="viewerLoadUrl"
      frameborder="0"
    ></iframe>
  </div>
</template>

<script>
import EventHandler from '@/utils/eventHandler'

export default {
  name: 'PdfViewer',
  props: {
    pdfData: {
      type: String,
      require: false,
      default() {
        // Hellow World
        return (
          'JVBERi0xLjcKCjEgMCBvYmogICUgZW50cnkgcG9pbnQKPDwKICAvVHlwZSAvQ2F0YWxvZwog' +
          'IC9QYWdlcyAyIDAgUgo+PgplbmRvYmoKCjIgMCBvYmoKPDwKICAvVHlwZSAvUGFnZXMKICAv' +
          'TWVkaWFCb3ggWyAwIDAgMjAwIDIwMCBdCiAgL0NvdW50IDEKICAvS2lkcyBbIDMgMCBSIF0K' +
          'Pj4KZW5kb2JqCgozIDAgb2JqCjw8CiAgL1R5cGUgL1BhZ2UKICAvUGFyZW50IDIgMCBSCiAg' +
          'L1Jlc291cmNlcyA8PAogICAgL0ZvbnQgPDwKICAgICAgL0YxIDQgMCBSIAogICAgPj4KICA+' +
          'PgogIC9Db250ZW50cyA1IDAgUgo+PgplbmRvYmoKCjQgMCBvYmoKPDwKICAvVHlwZSAvRm9u' +
          'dAogIC9TdWJ0eXBlIC9UeXBlMQogIC9CYXNlRm9udCAvVGltZXMtUm9tYW4KPj4KZW5kb2Jq' +
          'Cgo1IDAgb2JqICAlIHBhZ2UgY29udGVudAo8PAogIC9MZW5ndGggNDQKPj4Kc3RyZWFtCkJU' +
          'CjcwIDUwIFRECi9GMSAxMiBUZgooSGVsbG8sIHdvcmxkISkgVGoKRVQKZW5kc3RyZWFtCmVu' +
          'ZG9iagoKeHJlZgowIDYKMDAwMDAwMDAwMCA2NTUzNSBmIAowMDAwMDAwMDEwIDAwMDAwIG4g' +
          'CjAwMDAwMDAwNzkgMDAwMDAgbiAKMDAwMDAwMDE3MyAwMDAwMCBuIAowMDAwMDAwMzAxIDAw' +
          'MDAwIG4gCjAwMDAwMDAzODAgMDAwMDAgbiAKdHJhaWxlcgo8PAogIC9TaXplIDYKICAvUm9v' +
          'dCAxIDAgUgo+PgpzdGFydHhyZWYKNDkyCiUlRU9G'
        )
      }
    },
    pdfUrl: {
      type: String,
      require: false
    },
    filename: {
      type: String,
      require: false
    }
  },
  data() {
    return {
      viewerUrl: 'external/pdf/web/viewer.html',
      viewerLoadUrl: '',
      pdfHashData: '',
      flags: {
        loaded: false
      }
    }
  },
  created() {},
  mounted() {
    EventHandler.once(() => {
      setTimeout(() => {
        this.flags.loaded = true
        this.reloadPdf()
      }, 2000)
    }, 'loaded-pdf')
  },
  computed: {},
  watch: {
    pdfUrl() {
      if (this.flags.loaded) {
        this.reloadPdf()
      }
    },
    pdfData() {
      if (this.flags.loaded) {
        this.reloadPdf()
      }
    }
  },
  methods: {
    reloadPdf() {
      this.viewerLoadUrl = this.viewerUrl + '?t=' + +new Date()
      if (this.pdfUrl) {
        this.viewerLoadUrl = this.viewerLoadUrl + '&url=' + this.pdfUrl
      } else {
        // console.log('this.pdfData', this.pdfData)
        this.pdfHashData = atob(this.pdfData)
      }
      setTimeout(() => {
        this.$refs.pdfViewer.contentWindow.accessViewer(this.pdfHashData, this.filename)
      }, 500)
    }
  }
}
</script>

<style lang="less" scoped>
</style>
