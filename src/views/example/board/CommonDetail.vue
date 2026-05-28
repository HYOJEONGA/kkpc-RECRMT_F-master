<template>
  <form>
    <div class="content_head">
      <div class="text-left">
        <h2
          class="uiframe_tlt_page lg:uiframe_tlt_page_pc"
        >{{ $t('CommonDatail.title.boardDetails')}}</h2>
      </div>
    </div>
    <!-- contents 영역 -->
    <div class="w-full common_detail">
      <!-- pc -->
      <!-- <h3 class="title1">pc</h3> -->
      <table v-if="!isMobile" class="w-full">
        <caption class="tts">{{ $t('CommonDatail.title.boardDetails')}}</caption>
        <colgroup>
          <col width="16%">
          <col width="17%">
          <col width="16%">
          <col width="17%">
          <col width="16%">
          <col width="17%">
        </colgroup>
        <tbody>
          <tr class="border-t-2 border-b border-solid detail_border_color">
            <th scope="row" class="pc_title_bg border-r border-solid border-color">제목</th>
            <td colspan="5">
              <input
                v-if="mode === 'edit'"
                type="text"
                class="w-full uiframe_txt"
                v-model="inputData.title"
              >
              <p v-else>{{inputData.title}}</p>
              <p v-if="flag.invalidTitle" class="alert_msg">{{ $t('common.mag.enter-title')}}</p>
            </td>
          </tr>
          <!-- 작성자, 작성일, 조회수는 생성 시에는 출력되지 않아야 함 -->
          <tr v-if="!isCreate" class="border-b border-solid detail_border_color">
            <th scope="row" class="border-r border-solid border-color text-center pc_title_bg">작성자</th>
            <td>{{inputData.create_user_name}}</td>
            <th scope="row" class="border-r border-solid border-color text-center pc_title_bg">작성일</th>
            <td>{{inputData.create_date}}</td>
            <th scope="row" class="border-r border-solid border-color text-center pc_title_bg">조회수</th>
            <td>{{inputData.count}}</td>
          </tr>
          <tr class="border-b border-solid detail_border_color">
            <th scope="row" class="border-r border-solid border-color text-center pc_title_bg">내용</th>
            <td colspan="5">
              <viewer v-if="mode === 'view'" class="text-left table_thead_none" v-model="inputData.contents"/>
              <editor
                v-else
                class="text-left table_thead_none"
                v-model="inputData.contents"
                :options="editorOptions"
              />
              <p v-if="flag.invalidContent" class="alert_msg">내용}</p>
            </td>
          </tr>
        </tbody>
      </table>
      <!-- // pc -->
      <!-- mobile -->
      <div v-else class="bbs_view">
        <div class="bbs_view_head">
          <input
            v-if="mode === 'edit'"
            type="text"
            class="w-full uiframe_txt"
            v-model="inputData.title"
          >
          <p v-else class="bbs_view_subject">{{inputData.title}}</p>
          <p v-if="flag.invalidTitle" class="alert_msg">{{ $t('common.mag.enter-title')}}</p>
        </div>
        <div class="bbs_view_cont">
          <viewer v-if="mode === 'view'" class="text-left table_thead_none" v-model="inputData.contents"/>
          <editor v-else class="text-left table_thead_none" v-model="inputData.contents" :options="editorOptions"/>
        </div>
      </div>
      <!-- // mobile -->
      <div class="btn_area w-full text-right mt-4 lg:mt-6">
        <button
          type="button"
          class="uiframe_btn btn_pg_clr2"
          @click="back"
        >{{$t('common.button.backward')}}</button>
        <button
          v-if="isCreate"
          type="button"
          class="uiframe_btn btn_con_clr1"
          @click="createDetail"
        >{{$t('common.button.generat')}}</button>
        <!-- 수정 모드로 이동하는 버튼 -->
        <button
          v-else-if="mode === 'view'"
          type="button"
          class="uiframe_btn btn_con_clr1"
          @click="changeModifyMode"
        >{{$t('common.button.update')}}</button>
        <!-- 수정 모드에서 저장하는 버튼 -->
        <button
          v-else
          type="button"
          class="uiframe_btn btn_con_clr1"
          @click="updateDetail"
        >{{$t('common.button.update')}}</button>
      </div>
    </div>
  </form>
</template>

<script>
import 'codemirror/lib/codemirror.css'
import Msg from '@/utils/message'
import { Editor, Viewer } from '@/components/editor'
import {
  getCommonDetail,
  createCommonDetail,
  updateCommonDetail,
  deleteItem
} from '@/api/common/commonBoard'
import { isMobile } from '@/utils/check'
import DispatchResize from '@/mixins/DispatchResize' // 강제로 resize 이벤트를 발생 시킴. Highchart 등 솔루션에서 바로 인식을 위함

export default {
  name: 'CommonDetail',
  components: {
    Editor,
    Viewer
  },
  mixins: [
    DispatchResize() // window 사이즈 변경시 Echart resize 가 자동으로 되지 않아 mixins 에 있는 windowResize 이벤트 사용
  ],
  data() {
    return {
      // 게시판리스트에서 클릭하여 넘어올때 사용
      params: {
        id: '' // 게시판 아이디
      },
      // 화면에 출력되는 주요 State
      inputData: {
        title: '', // 제목
        contents: '', // 내용
        create_user_name: '', // 작성자
        create_date: '' // 작성일
      },
      editorOptions: {
        height: '400px',
        initialEditType: 'wysiwyg',
        previewStyle: 'vertical'
      },
      flag: {
        invalidTitle: false,
        invalidContent: false
      },
      mode: 'view', // view: 보기 전용, edit: 수정/생성 전용
      isCreate: false, // 생성 버튼으로 들어온 여부 처리
      isMobile: isMobile()
    }
  },
  created: () => {},
  mounted: function() {
    this.initPage()
    this.$nextTick(() => {
      this.dispatchResize()
    })
  },
  computed: {},
  methods: {
    initPage() {
      // 리스트화면에서 넘어온 파라미터값 id를 받는다.
      // 이 값은 router를 통해 받아와 진다.
      var paramId = this.$router.history.current.params.id
      if (paramId) {
        this.params.id = paramId
        if (this.params.id === 'create') {
          // 파라미터 값이 생성일 경우
          this.mode = 'edit'
          this.isCreate = true
        } else {
          this.mode = 'view'
          this.retrieveDetail(paramId)
        }
      }
    },
    retrieveDetail(id) {
      // 상세데이터를 조회해온다.
      getCommonDetail(id).then(response => {
        // tuigrid에 조회한 데이터를 넣는다.
        this.inputData = response
      }).catch(() => {})
    },
    // 뒤로가기 버튼 클릭시 실행되는 함수
    // router.push 로 이동하면 캐시가 남아 처리 가능
    back() {
      if (this.isCreate || this.mode === 'view') {
        // 생성이나 일반 조회일 경우
        this.$router.push('/example/common-board') // 목록으로 이동
      } else {
        // 수정일 경우, 다시 화면을 그린다.
        this.initPage()
      }
    },
    validData() {
      // 제목과 Content는 값이 있어야 한다.
      if (!this.inputData.title) {
        this.flag.invalidTitle = true
        return false
      } else {
        this.flag.invalidTitle = false
      }
      if (!this.inputData.contents) {
        this.flag.invalidContent = true
        return false
      } else {
        this.flag.invalidContent = false
      }
      return true
    },
    changeModifyMode() {
      // 수정상태로 변경
      this.mode = 'edit'
    },
    // 생성버튼 클릭시 실행되는 함수
    createDetail() {
      if (!this.validData()) return null

      createCommonDetail(this.inputData).then(res => {
        // res에 값이 있을 경우, 서버에서 갔다와 ID가 생성될 경우 상세화면으로 이동한다.
        Msg.success('저장되었습니다.')
        if (res.id) {
          this.$router.push('/example/common-detail/' + res.id)
        } else {
          // 아닐 경우 목록으로 이동
          this.$router.push('/example/common-board')
        }
      }).catch(() => {})
    },
    // 수정 모드에서 수정버튼 클릭시 실행되는 함수
    updateDetail() {
      if (!this.validData()) return null

      updateCommonDetail(this.inputData).then(res => {
        // res에 값이 있을 경우, 서버에서 갔다와 ID가 생성될 경우 상세화면으로 이동한다.
        Msg.success('수정되었습니다.')
        if (res.id) {
          this.$router.push('/example/common-detail/' + res.id)
        } else {
          // 아닐 경우 목록으로 이동
          this.$router.push('/example/common-board')
        }
      }).catch(() => {})
    },
    // 삭제 기능 수행
    delete() {
      deleteItem(this.params.id).then(() => {
        Msg.success('삭제되었습니다.')
        // 삭제가 완료되면.... 목록으로 이동
        this.$router.push('/example/common-board')
      }).catch(() => {})
    }
  }
}
</script>

<style lang="less" scoped>
.common_detail {
  table {
    td {
      @apply p-3 text-left;
    }
  }
}
</style>
