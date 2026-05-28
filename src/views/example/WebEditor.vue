<template>
  <div>
    <!-- 헤더 -->
    <div class="flex flex-wrap mb-4">
      <!-- 타이틀 -->
      <div class="w-full lg:w-1/2 text-left">
        <h2 class="uiframe_tlt_page">Web Editor</h2>
      </div>
      <!-- 버튼 -->
      <div class="w-full lg:w-1/2 text-right mt-2 lg:mt-0">
        <button type="button" class="uiframe_btn btn_con_clr1" @click="getContent">
          <i class="el-icon-refresh mr-1 text-sm"></i>
          {{$t('common.button.change')}}
        </button>
        <button type="button" class="uiframe_btn btn_con_clr2" @click="save">
          <i class="el-icon-check mr-1 text-sm"></i>
          {{$t('common.button.save')}}
        </button>
      </div>
    </div>
    <!-- 설명글 -->
    <div
      class="w-full mb-4 px-2 py-4 border-b border-solid text-left uiframe_border_color"
    >{{$t('webEditor.lable.rendering-console')}}</div>
    <!-- Web Editor -->
    <div class="uiframe_box">
      <editor class="text-left table_thead_none" v-model="editorText" :options="editorOptions"/>
    </div>
    <!-- Web Editor - Viewer -->
    <div class="uiframe_box">
      <viewer class="text-left table_thead_none" v-model="viewerContent"/>
    </div>
  </div>
</template>

<script>
import 'codemirror/lib/codemirror.css'
import { Editor, Viewer } from '@/components/editor'

export default {
  name: 'WebEditor',
  components: {
    Editor,
    Viewer
  },
  data() {
    return {
      editorText: '',
      editorOptions: {
        height: 'auto',
        initialEditType: 'wysiwyg',
        previewStyle: 'vertical'
      },
      viewerContent: this.$t('webEditor.label.viewer-screen')
    }
  },
  methods: {
    save() {
      // v-model에 값을 가져오게 되면 이 값을 서버로 전송하면 됩니다.
      console.log('editorText:', this.editorText)
    },
    getContent() {
      this.viewerContent = this.editorText
    }
  }
}
</script>

<style scoped>
</style>
