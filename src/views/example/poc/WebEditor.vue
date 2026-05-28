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
        <button type="button" class="uiframe_btn btn_con_clr1" @click="check">체크</button>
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
      <editor
        class="text-left table_thead_none"
        ref="editor"
        v-model="editorText"
        :html="editorHtml"
        :options="editorOptions"
      />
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
  name: 'EditorPoC',
  components: {
    Editor,
    Viewer
  },
  data() {
    return {
      editorText: '',
      editorHtml: '',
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
      // console.log('editorHtml:', this.editorHtml)
      console.log('html:', this.$refs.editor.invoke('getHtml'))
    },
    getContent() {
      this.viewerContent = this.editorText
    },
    check() {
      let html = `<p>asdfasdf</p>
<pre><code>getHtml
</code></pre>
<p>asdfasdfasdfasdf</p>
<ul>
<li>ashjdfkj asjdfnjk asdjf hasjdfhjhe fnueaskfjcnsd jafhusahfuashd fkasd</li>
<li>asdiff dufhfeu hfusadhfudh v8uhw nflasndckdmkngvjvni dsfjaskfjkcjvk askfjasdkfjasdf</li>
<li>dsfjahsf idshfifhe83f iasdfishdfif&nbsp; ifhidfh&nbsp; idfhifh aisdfhioajhfiowef</li>
<li>djfhajs dsfhasudfhud asdifhai</li>
</ul>
<table>
<thead>
<tr>
<th>asdfasdf</th>
<th></th>
<th></th>
</tr>
</thead>
<tbody>
<tr>
<td>asdfasdf</td>
<td></td>
<td></td>
</tr>
<tr>
<td></td>
<td>asdfasdf</td>
<td></td>
</tr>
<tr>
<td></td>
<td></td>
<td>asdfasdfasdf</td>
</tr>
<tr>
<td></td>
<td></td>
<td></td>
</tr>
</tbody>
</table>
<table>
<thead>
<tr>
<th></th>
<th></th>
<th></th>
</tr>
</thead>
<tbody>
<tr>
<td><span class="colour" style="color: black;" data-tomark-pass=""><strong>No</strong></span></td>
<td><span class="colour" style="color: black;" data-tomark-pass=""><strong>타입</strong></span></td>
<td><span class="colour" style="color: black;" data-tomark-pass=""><strong>설명</strong></span></td>
</tr>
<tr>
<td><span class="colour" style="color: black;" data-tomark-pass="">1</span></td>
<td><span class="colour" style="color: black;" data-tomark-pass="">신청일</span></td>
<td><span class="colour" style="color: black;" data-tomark-pass="">신청&nbsp;&nbsp;&nbsp;버튼을&nbsp;클릭한&nbsp;날짜의&nbsp;시점이&nbsp;조회되어&nbsp;들어간다</span><span class="colour" style="color: black;" data-tomark-pass="">.</span></td>
</tr>
<tr>
<td><span class="colour" style="color: black;" data-tomark-pass="">2</span></td>
<td><span class="colour" style="color: black;" data-tomark-pass="">근태&nbsp;&nbsp;&nbsp;유형</span></td>
<td><span class="colour" style="color: black;" data-tomark-pass="">근태&nbsp;&nbsp;&nbsp;유형에&nbsp;따라&nbsp;근태&nbsp;기간과&nbsp;근태&nbsp;시간이&nbsp;활성</span><span class="colour" style="color: black;" data-tomark-pass="">/</span><span class="colour" style="color: black;" data-tomark-pass="">비활성&nbsp;&nbsp;&nbsp;된다</span><span class="colour" style="color: black;" data-tomark-pass="">.</span></td>
</tr>
<tr>
<td><span class="colour" style="color: black;" data-tomark-pass="">3</span></td>
<td><span class="colour" style="color: black;" data-tomark-pass="">근태기간</span></td>
<td><span class="colour" style="color: black;" data-tomark-pass="">근태기간의&nbsp;시작일과&nbsp;종료일을&nbsp;입력하고&nbsp;해당&nbsp;기간&nbsp;중&nbsp;</span><span class="colour" style="color: black;" data-tomark-pass="">대근자</span><span class="colour" style="color: black;" data-tomark-pass="">&nbsp;지정&nbsp;신청을&nbsp;</span><span class="colour" style="color: black;" data-tomark-pass="">해야하는</span><span class="colour" style="color: black;" data-tomark-pass="">&nbsp;경우&nbsp;&nbsp;&nbsp;하단에&nbsp;</span><span class="colour" style="color: black;" data-tomark-pass="">대근자</span><span class="colour" style="color: black;" data-tomark-pass="">&nbsp;지정&nbsp;&nbsp;&nbsp;신청&nbsp;그리드가&nbsp;노출된다</span><span class="colour" style="color: black;" data-tomark-pass="">.</span><br data-tomark-pass=""><span class="colour" style="color: black;" data-tomark-pass="">근태유형이&nbsp;하루미만의&nbsp;타입일&nbsp;경우&nbsp;시작일은&nbsp;변경할&nbsp;수&nbsp;있고&nbsp;&nbsp;종료시간은&nbsp;비활성화&nbsp;된다</span><span class="colour" style="color: black;" data-tomark-pass="">.&nbsp;(</span><span class="colour" style="color: black;" data-tomark-pass="">시작일이&nbsp;&nbsp;&nbsp;변경되면&nbsp;종료일이&nbsp;자동&nbsp;조회</span><span class="colour" style="color: black;" data-tomark-pass="">)</span></td>
</tr>
<tr>
<td><span class="colour" style="color: black;" data-tomark-pass="">4</span></td>
<td><span class="colour" style="color: black;" data-tomark-pass="">근태시간</span></td>
<td><span class="colour" style="color: black;" data-tomark-pass="">근태유형이&nbsp;&nbsp;&nbsp;외출</span><span class="colour" style="color: black;" data-tomark-pass="">,&nbsp;</span><span class="colour" style="color: black;" data-tomark-pass="">조퇴</span><span class="colour" style="color: black;" data-tomark-pass="">,&nbsp;</span><span class="colour" style="color: black;" data-tomark-pass="">지각&nbsp;&nbsp;&nbsp;등등&nbsp;특정&nbsp;유형일&nbsp;경우&nbsp;활성화&nbsp;된다</span><span class="colour" style="color: black;" data-tomark-pass="">.&nbsp;</span><span class="colour" style="color: black;" data-tomark-pass="">**조퇴는&nbsp;&nbsp;&nbsp;계획종료&nbsp;<strong></strong></span><strong><span class="colour" style="color: black;" data-tomark-pass=""><strong>2</strong></span><span class="colour" style="color: black;" data-tomark-pass=""><strong>시간&nbsp;전</strong></span><span class="colour" style="color: black;" data-tomark-pass=""></span></strong>,&nbsp;<strong><span class="colour" style="color: black;" data-tomark-pass=""></span></strong>&nbsp;개인&nbsp;외출&nbsp;또한&nbsp;**<span class="colour" style="color: black;" data-tomark-pass=""><strong>2</strong></span><span class="colour" style="color: black;" data-tomark-pass=""><strong>시간&nbsp;&nbsp;&nbsp;이내로&nbsp;한정</strong></span></td>
</tr>
<tr>
<td></td>
<td><span class="colour" style="color: black;" data-tomark-pass="">근태사유</span></td>
<td><span class="colour" style="color: black;" data-tomark-pass="">어떤&nbsp;&nbsp;&nbsp;근태&nbsp;유형을&nbsp;선택하더라도&nbsp;필수로&nbsp;</span><span class="colour" style="color: black;" data-tomark-pass="">입력해야한다</span><span class="colour" style="color: black;" data-tomark-pass="">.</span></td>
</tr>
</tbody>
</table>`
      this.$refs.editor.invoke('setHtml', html)
    }
  }
}
</script>

<style scoped>
</style>
