<template>
  <div>
    <h2 class="pb-2">PopupSet</h2>
    <div>
      <div class="w-full p-4 border-solid border-b border-grey">
        <h3 class="pb-2">{{ $t('common.label.public') }}</h3>
        <p class="text-left p-2 text-center">
          <span class="font-bold pb-1">.el-button--text:active, .el-button--text:focus</span>
          <span
            class="word_keep"
          >{{ $t('buttonSet.label.font-color')}}: #475359, {{$t('common.label.background')}}: #d3dbe3</span>
        </p>
      </div>

      <!-- 모달 팝업 -->
      <div class="w-full my-2 xl:w-1/2 xl:float-left lg:w-1/2 lg:float-left">
        <div class="border border-solid border-grey p-4 xl:mr-1 lg:mr-1">
          <h3 class="pb-2">모달 팝업</h3>
          <el-button type="text" @click="flag.modal = true" class="m-2 abacus_btn sm_btn">Modal</el-button>
          <!-- 팝업부분 : kind 수정 불가 -->
          <popup
            :visible="flag.modal"
            @close="popupRes"
            kind="modal"
            title="로그 설정"
            content="로그수집 정책"
            selsectTitle="로그레벨"
            yesBtn="적용"
            noBtn="취소"
            :selects="selectList"
          >
            <!-- slot 영역 : 사용자가 추가하여 사용, 슬롯으로 작업 시 title만 변경(kind, title 필요) -->
          </popup>
        </div>
      </div>

      <!-- 컨펌 팝업 -->
      <div class="w-full my-2 xl:w-1/2 xl:float-left lg:w-1/2 lg:float-left">
        <div class="border border-solid border-grey p-4 xl:ml-1 lg:ml-1">
          <h3 class="pb-2">컨펌 팝업</h3>
          <el-button type="text" @click="flag.confirm = true" class="m-2 abacus_btn sm_btn">Confirm</el-button>
          <!-- 팝업부분 : kind 수정 불가 -->
          <popup
            :visible="flag.confirm"
            @close="popupRes"
            kind="confirm"
            title="Confirm message"
            content="Do Action?"
            yesBtn="YES"
            noBtn="NO"
          >
            <!-- slot 영역 : 사용자가 추가하여 사용, 슬롯으로 작업 시 title만 변경(kind, title 필요) -->
          </popup>
        </div>
      </div>

      <!-- 에러 팝업 -->
      <div class="w-full my-2 xl:w-1/2 xl:float-left lg:w-1/2 lg:float-left">
        <div class="border border-solid border-grey p-4 xl:mr-1 lg:mr-1">
          <h3 class="pb-2">에러 팝업</h3>
          <el-button type="text" @click="flag.error = true" class="m-2 abacus_btn sm_btn">error</el-button>
          <!-- 팝업부분 : kind 수정 불가 -->
          <popup
            :visible="flag.error"
            @close="popupRes"
            kind="error"
            title="Error Message"
            content="This is error!"
          >
            <!-- slot 영역 : 사용자가 추가하여 사용, 슬롯으로 작업 시 title만 변경(kind, title 필요) -->
          </popup>
        </div>
      </div>

      <!-- 경고 팝업(정보성) -->
      <div class="w-full my-2 xl:w-1/2 xl:float-left lg:w-1/2 lg:float-left">
        <div class="border border-solid border-grey p-4 xl:ml-1 lg:ml-1">
          <h3 class="pb-2">경고 팝업(정보성)</h3>
          <el-button
            type="text"
            @click="flag.warning_info = true"
            class="m-2 abacus_btn sm_btn"
          >warning</el-button>
          <!-- 팝업부분 : kind 수정 불가 -->
          <popup
            :visible="flag.warning_info"
            @close="popupRes"
            kind="warning_info"
            title="Warning Message"
            content="This is error!"
          >
            <!-- slot 영역 : 사용자가 추가하여 사용, 슬롯으로 작업 시 title만 변경(kind, title 필요) -->
          </popup>
        </div>
      </div>

      <!-- 경고 팝업 -->
      <div class="w-full my-2 xl:w-1/2 xl:float-left lg:w-1/2 lg:float-left">
        <div class="border border-solid border-grey p-4 xl:ml-1 lg:ml-1">
          <h3 class="pb-2">경고 팝업</h3>
          <el-button type="text" @click="flag.warning = true" class="m-2 abacus_btn sm_btn">warning</el-button>
          <!-- 팝업부분 : kind 수정 불가 -->
          <popup
            :visible="flag.warning"
            @close="popupRes"
            kind="warning"
            title="Warning Message"
            content="This is error!"
          >
            <!-- slot 영역 : 사용자가 추가하여 사용, 슬롯으로 작업 시 title만 변경(kind, title 필요) -->
          </popup>
        </div>
      </div>

      <!-- 슬롯 팝업(내용이 많아서 스크롤이 생길때 사용) -->
      <div class="w-full my-2 xl:w-1/2 xl:float-left lg:w-1/2 lg:float-left">
        <div class="border border-solid border-grey p-4 xl:ml-1 lg:ml-1">
          <h3 class="pb-2">슬롯 팝업</h3>
          <p class="py-1">(모달팝업과 모양이 같지만 내용이 길어 모바일에서는 전체화면으로 보임)</p>
          <el-button
            type="text"
            @click="flag.slot_contents = true"
            class="m-2 abacus_btn sm_btn"
          >slot</el-button>
          <!-- 팝업부분 : kind 수정 불가 -->
          <popup
            :visible="flag.slot_contents"
            @close="popupRes"
            kind="slot_contents"
            title="로그인"
            yesBtn="추가"
            noBtn="취소"
            content="로그인 페이지입니다"
            selsectTitle="로그레벨"
            :selects="selectList"
          >
            <!-- slot 영역 : 사용자가 추가하여 사용, 슬롯으로 작업 시 title만 변경(kind, title, yesBtn, noBtn 필요) -->
            <div>
              <p class="frame_box pb-4">
                <label
                  class="frame_title float-left w-full md:w-1/3 lg:w-1/3 xl:w-1/3 inline-block pr-3"
                >
                  <span class="title_icon">ID</span>
                </label>
                <input type="text" class="frame_txt w-full md:w-2/3 lg:w-2/3 xl:w-2/3 float-left">
              </p>
              <p class="frame_box pb-4">
                <label
                  class="frame_title float-left w-full md:w-1/3 lg:w-1/3 xl:w-1/3 inline-block pr-3"
                >
                  <span class="title_icon">ID</span>
                </label>
                <input type="text" class="frame_txt w-full md:w-2/3 lg:w-2/3 xl:w-2/3 float-left">
              </p>
            </div>
          </popup>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import Popup from '@/components/Popup'

export default {
  name: 'parent',
  data() {
    return {
      flag: {
        modal: false,
        confirm: false,
        error: false,
        warning_info: false,
        warning: false,
        slot_contents: false
      },
      selectList: [{ label: 'Zone No.1', value: 'Zone No.1' }, { label: 'Zone No.2', value: 'Zone No.2' }]
    }
  },
  components: {
    Popup
  },
  methods: {
    popupRes(result) {
      // console.log('child result :', result)
      this.flag[result.id] = false
    }
  }
}
</script>
