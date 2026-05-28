<template>
  <div>
    <!-- 타이틀 -->
    <div class="w-full mb-4 text-left">
      <h2 class="uiframe_tlt_page">Popup</h2>
    </div>
    <div class="flex flex-wrap">
      <div class="w-full p-4 border-solid border-b uiframe_border_color">
        <h3 class="pb-2">{{ $t('common.label.public') }}</h3>
        <p class="text-left p-2 text-center">
          <span class="font-bold pb-1">.el-button--text:active, .el-button--text:focus</span>
          <span
            class="word_keep"
          >{{ $t('buttonSet.label.font-color')}}: #475359, {{$t('common.label.background')}}: #d3dbe3</span>
        </p>
      </div>
      <!-- 모달 팝업 -->
      <div class="w-full my-2 lg:w-1/2">
        <div class="uiframe_box lg:mr-1">
          <h3 class="pb-2">{{ $t('common.label.modal-popup') }}</h3>
          <el-button
            type="text"
            ref="modal"
            @click="flag.modal = true"
            class="m-2 abacus_btn sm_btn"
          >Modal</el-button>
          <modal-popup
            :visible="flag.modal"
            @close="popupRes"
            kind="modal"
            title="로그 설정"
            content="로그수집 정책"
            yesBtn="적용"
            noBtn="취소"
            :widths="popupWidths"
          >
            <!-- slot 영역 : 사용자가 추가하여 사용 (content영역에 들어감) -->
          </modal-popup>
        </div>
      </div>
      <!-- 컨펌 팝업 -->
      <div class="w-full my-2 lg:w-1/2">
        <div class="uiframe_box lg:ml-1">
          <h3 class="pb-2">{{ $t('common.label.confirm-popup') }}</h3>
          <el-button
            type="text"
            ref="confirm"
            @click="flag.confirm = true"
            class="m-2 abacus_btn sm_btn"
          >Modal</el-button>

          <confirm-popup
            :visible="flag.confirm"
            @close="popupRes"
            kind="confirm"
            title="Confirm message"
            content="Do Action?"
            yesBtn="YES"
            noBtn="NO"
            :widths="popupWidths"
            contentPadding="p-6"
            marginTop="100"
            maxHeight="200"
          >
            <!-- slot 영역 : 사용자가 추가하여 사용 (content영역에 들어감) -->
            <!-- 버튼 커스텀 시 slot으로 사용 -->
            <div slot="footer">
              <button
                @click="popupClose('confirm', true)"
                class="yes_btn px-5 py-2 mr-3 text-white focus:outline-none"
              >{{$t('common.button.add')}}</button>
              <button
                @click="popupClose('confirm', false)"
                class="no_btn px-5 py-2 bg-white border border-solid focus:outline-none"
              >{{$t('common.button.cancel')}}</button>
            </div>
          </confirm-popup>
        </div>
      </div>
      <!-- 에러 팝업 -->
      <div class="w-full my-2 lg:w-1/2">
        <div class="uiframe_box lg:mr-1">
          <h3 class="pb-2">{{ $t('common.label.error-popup')}}</h3>
          <el-button type="text" @click="flag.error = true" class="m-2 abacus_btn sm_btn">error</el-button>
          <error-popup
            :visible="flag.error"
            @close="popupRes"
            kind="error"
            title="Error Message"
            content="This is error!"
            :widths="popupWidths"
            yesBtn="YES"
            noBtn="NO"
          >
            <!-- slot 영역 : 사용자가 추가하여 사용 (content영역에 들어감) -->
            <div slot="footer">
              <button
                @click="popupClose('error', true)"
                class="yes_btn px-5 py-2 mr-3 text-white focus:outline-none"
              >{{$t('common.button.add')}}</button>
              <button
                @click="popupClose('error', false)"
                class="no_btn px-5 py-2 bg-white border border-solid focus:outline-none"
              >{{$t('common.button.cancel')}}</button>
            </div>
          </error-popup>
        </div>
      </div>
      <!-- 경고 팝업(정보성) -->
      <div class="w-full my-2 lg:w-1/2">
        <div class="uiframe_box lg:ml-1">
          <h3 class="pb-2">{{ $t('common.label.warn-popup-info') }}</h3>
          <el-button type="text" @click="flag.info = true" class="m-2 abacus_btn sm_btn">warning</el-button>
          <info-popup
            :visible="flag.info"
            @close="popupRes"
            kind="info"
            title="Warning Message"
            content="This is error!"
            :widths="popupWidths"
            yesBtn="YES"
            noBtn="NO"
          >
            <!-- slot 영역 : 사용자가 추가하여 사용 (content영역에 들어감) -->
          </info-popup>
        </div>
      </div>
      <!-- 경고 팝업 -->
      <div class="w-full my-2 lg:w-1/2">
        <div class="uiframe_box lg:mr-1">
          <h3 class="pb-2">{{ $t('common.label.warn-popup') }}</h3>
          <el-button type="text" @click="flag.warning = true" class="m-2 abacus_btn sm_btn">warning</el-button>
          <warning-popup
            :visible="flag.warning"
            @close="popupRes"
            kind="warning"
            title="Warning Message"
            content="This is error!"
            :widths="popupWidths"
          >
            <!-- slot 영역 : 사용자가 추가하여 사용 (content영역에 들어감) -->
          </warning-popup>
        </div>
      </div>
      <!-- 컨텐츠 팝업(내용이 많아서 스크롤이 생길때 사용) -->
      <div class="w-full my-2 lg:w-1/2">
        <div class="uiframe_box lg:ml-1">
          <h3 class="pb-2">{{ $t('common.label.slot-popup') }}</h3>
          <p class="py-1">{{ $t('common.label.slot-popup-explanation') }}</p>
          <el-button type="text" @click="flag.contents = true" class="m-2 abacus_btn sm_btn">slot</el-button>
          <content-popup
            :visible="flag.contents"
            @close="popupRes"
            kind="contents"
            title="다중 팝업1"
            yesBtn="추가"
            noBtn="취소"
            content="로그인 페이지입니다"
            :widths="contentPopupWidths"
            :heights="contentPopupHeights"
            boxPX="px-4"
            boxPY="py-4"
            :uiframeBox="true"
          >
            <!-- slot 영역 : 사용자가 추가하여 사용 (content영역에 들어감) -->
            <div>
              <button
                type="button"
                @click="flag.depthContents = true"
                class="m-2 abacus_btn sm_btn"
              >{{ $t('common.label.popup') }}</button>
            </div>
            <!-- 버튼 커스텀 시 slot으로 사용 -->
            <div slot="footer">
              <p class="popup_body text-right">
                <button
                  @click="popupClose('contents', true)"
                  class="yes_btn px-5 py-1 mr-3 text-white focus:outline-none"
                >{{$t('common.button.add')}}</button>
                <button
                  @click="popupClose('contents', false)"
                  class="no_btn px-5 py-1 bg-white border border-solid focus:outline-none"
                >{{$t('common.button.cancel')}}</button>
              </p>
            </div>
          </content-popup>
        </div>
      </div>
      <!-- 커스텀 팝업(내용이 많아서 스크롤이 생길때 사용) -->
      <div class="w-full my-2 lg:w-1/2">
        <div class="uiframe_box lg:mr-1">
          <h3 class="pb-2">{{ $t('common.label.custom-popup')}}</h3>
          <p class="py-1">{{ $t('common.label.custom-popup-explanation') }}</p>
          <el-button type="text" @click="flag.custom = true" class="m-2 abacus_btn sm_btn">slot</el-button>
          <custom-popup
            :visible="flag.custom"
            @close="popupRes"
            kind="custom"
            title="커스텀팝업"
            yesBtn="추가"
            noBtn="취소"
            content
            :widths="contentPopupWidths"
            boxPX="px-4"
            boxPY="pt-4"
            marginTop="20"
            maxHeight="50"
          >
            <!-- maxHeight는  marginTop X 2 +10 또는 -10 하여 조정한다-->
            <!-- marginTop, maxHeight px단위 입니다. -->
            <!-- slot 영역 : 사용자가 추가하여 사용 (content영역에 들어감) -->
            <div>
              <label class="uiframe_lbl_chk inline-flex">
                <input type="checkbox" class="uiframe_chk cursor-pointer form_small" v-model="see">보기
              </label>
            </div>
            <div v-if="see" class>
              <!-- 아이디 -->
              <div class="w-full mt-4">
                <div class="flex flex-wrap">
                  <div class="w-full lg:w-32 text-left">
                    <label class="uiframe_lbl">
                      <span class="icon_lbl">{{ $t('common.label.id') }}</span>
                    </label>
                  </div>
                  <div class="w-full">
                    <input type="text" class="uiframe_txt w-full">
                  </div>
                </div>
              </div>
              <!-- 비밀번호 -->
              <div class="w-full mt-4">
                <div class="flex flex-wrap">
                  <div class="w-full lg:w-32 text-left">
                    <label class="uiframe_lbl">
                      <span class="icon_lbl">{{ $t('common.label.passowrd') }}</span>
                    </label>
                  </div>
                  <div class="w-full">
                    <input type="password" class="uiframe_txt w-full">
                  </div>
                </div>
              </div>
              <!-- 제목 -->
              <div class="w-full mt-4">
                <div class="flex flex-wrap">
                  <div class="w-full lg:w-32 text-left">
                    <label class="uiframe_lbl">
                      <span class="icon_lbl">{{$t('common.label.title')}}</span>
                    </label>
                  </div>
                  <div class="w-full">
                    <input type="text" class="uiframe_txt w-full">
                  </div>
                </div>
              </div>
              <!-- 키워드 -->
              <div class="w-full mt-4">
                <div class="flex flex-wrap">
                  <div class="w-full lg:w-32 text-left">
                    <label class="uiframe_lbl">
                      <span class="icon_lbl">{{$t('common.label.keyword')}}</span>
                    </label>
                  </div>
                  <div class="w-full">
                    <input type="password" class="uiframe_txt w-full">
                  </div>
                </div>
              </div>
              <!-- 메시지1 -->
              <div class="w-full mt-4">
                <div class="flex flex-wrap">
                  <div class="w-full lg:w-32 text-left">
                    <label class="uiframe_lbl">
                      <span class="icon_lbl">{{$t('common.label.messege1')}}</span>
                    </label>
                  </div>
                  <div class="w-full">
                    <input type="text" class="uiframe_txt w-full">
                  </div>
                </div>
              </div>
              <!-- 메시지2 -->
              <div class="w-full mt-4">
                <div class="flex flex-wrap">
                  <div class="w-full lg:w-32 text-left">
                    <label class="uiframe_lbl">
                      <span class="icon_lbl">{{$t('common.label.messege2')}}</span>
                    </label>
                  </div>
                  <div class="w-full">
                    <input type="password" class="uiframe_txt w-full">
                  </div>
                </div>
              </div>
              <!-- 비고 -->
              <div class="w-full mt-4">
                <div class="flex flex-wrap">
                  <div class="w-full lg:w-32 text-left">
                    <label class="uiframe_lbl">
                      <span class="icon_lbl">{{$t('common.label.remark')}}</span>
                    </label>
                  </div>
                  <div class="w-full">
                    <textarea
                      rows="4"
                      cols="60"
                      class="uiframe_txtarea w-full"
                      placeholder="텍스트를 입력해주세요."
                      title="텍스트를 입력해주세요."
                    ></textarea>
                  </div>
                </div>
              </div>
            </div>
            <!-- 버튼 커스텀 시 slot으로 사용 -->
            <div slot="footer">
              <p class="popup_body text-right">
                <button
                  @click="popupClose('custom', true)"
                  class="yes_btn px-5 py-2 mr-3 text-white focus:outline-none"
                >{{$t('common.button.add')}}</button>
                <button
                  @click="popupClose('custom', false)"
                  class="no_btn px-5 py-2 bg-white border border-solid focus:outline-none"
                >{{$t('common.button.cancel')}}</button>
              </p>
            </div>
          </custom-popup>
        </div>
      </div>
      <!-- 드래그 팝업 -->
      <div class="w-full my-2 lg:w-1/2">
        <div class="uiframe_box lg:mr-1">
          <h3 class="pb-2">{{$t('common.label.drag-popup')}}</h3>
          <p class="py-1">({{$t('popup.lable.drag-popup-text')}})</p>
          <el-button
            type="text"
            @click="flag.draggable = true"
            class="m-2 abacus_btn sm_btn"
          >draggable</el-button>
          <draggable-popup
            v-draggable="draggableValue"
            draggable="draggable"
            :visible="flag.draggable"
            @close="popupRes"
            kind="draggable"
            title="드래그팝업"
            content="드래그팝업"
            yesBtn="추가"
            noBtn="취소"
            widthLg="450"
            heightLg="400"
            boxPX="px-4"
            boxPY="py-8"
            :uiframeBox="true"
          >
            <!-- widthLg, heightLg은 px 단위로 숫자를 입력해준다 -->
            <!-- widthLg : 300 ~ 1050px 까지 50단위 -->
            <!-- heightLg : 300 ~ 900px 까지 50단위 -->
            <!-- slot 영역 : 사용자가 추가하여 사용 (content영역에 들어감) -->
            <div>
              <div>
                <button
                  type="button"
                  @click="flag.draggable2 = true"
                  class="m-2 abacus_btn sm_btn"
                >depth2 {{$t('popup.lable.display')}}</button>
              </div>
              <!-- 아이디 -->
              <div class="w-full mt-4">
                <div class="flex flex-wrap">
                  <div class="w-full lg:w-32 text-left">
                    <label class="uiframe_lbl">
                      <span class="icon_lbl">{{$t('common.label.id')}}</span>
                    </label>
                  </div>
                  <div class="w-full">
                    <input type="text" class="uiframe_txt w-full">
                  </div>
                </div>
              </div>
              <!-- 비밀번호 -->
              <div class="w-full mt-4">
                <div class="flex flex-wrap">
                  <div class="w-full lg:w-32 text-left">
                    <label class="uiframe_lbl">
                      <span class="icon_lbl">{{$t('common.label.passowrd')}}</span>
                    </label>
                  </div>
                  <div class="w-full">
                    <input type="password" class="uiframe_txt w-full">
                  </div>
                </div>
              </div>
              <!-- 제목 -->
              <div class="w-full mt-4">
                <div class="flex flex-wrap">
                  <div class="w-full lg:w-32 text-left">
                    <label class="uiframe_lbl">
                      <span class="icon_lbl">{{$t('common.label.title')}}</span>
                    </label>
                  </div>
                  <div class="w-full">
                    <input type="text" class="uiframe_txt w-full">
                  </div>
                </div>
              </div>
              <!-- 키워드 -->
              <div class="w-full mt-4">
                <div class="flex flex-wrap">
                  <div class="w-full lg:w-32 text-left">
                    <label class="uiframe_lbl">
                      <span class="icon_lbl">{{$t('common.label.keyword')}}</span>
                    </label>
                  </div>
                  <div class="w-full">
                    <input type="password" class="uiframe_txt w-full">
                  </div>
                </div>
              </div>
              <!-- 메시지1 -->
              <div class="w-full mt-4">
                <div class="flex flex-wrap">
                  <div class="w-full lg:w-32 text-left">
                    <label class="uiframe_lbl">
                      <span class="icon_lbl">{{$t('common.label.messege1')}}</span>
                    </label>
                  </div>
                  <div class="w-full">
                    <input type="text" class="uiframe_txt w-full">
                  </div>
                </div>
              </div>
              <!-- 메시지2 -->
              <div class="w-full mt-4">
                <div class="flex flex-wrap">
                  <div class="w-full lg:w-32 text-left">
                    <label class="uiframe_lbl">
                      <span class="icon_lbl">{{$t('common.label.messege2')}}</span>
                    </label>
                  </div>
                  <div class="w-full">
                    <input type="password" class="uiframe_txt w-full">
                  </div>
                </div>
              </div>
              <!-- 비고 -->
              <div class="w-full mt-4">
                <div class="flex flex-wrap">
                  <div class="w-full lg:w-32 text-left">
                    <label class="uiframe_lbl">
                      <span class="icon_lbl">{{$t('common.label.remark')}}</span>
                    </label>
                  </div>
                  <div class="w-full">
                    <textarea
                      rows="4"
                      cols="60"
                      class="uiframe_txtarea w-full"
                      placeholder="텍스트를 입력해주세요."
                      title="텍스트를 입력해주세요."
                    ></textarea>
                  </div>
                </div>
              </div>
            </div>
            <!-- 버튼 커스텀 시 slot으로 사용 -->
            <div slot="footer">
              <p class="popup_body text-right">
                <button
                  @click="popupClose('draggable', true)"
                  class="yes_btn px-5 py-2 mr-3 text-white focus:outline-none"
                >{{$t('common.button.add')}}</button>
                <button
                  @click="popupClose('draggable', false)"
                  class="no_btn px-5 py-2 bg-white border border-solid focus:outline-none"
                >{{$t('common.button.cancel')}}</button>
              </p>
            </div>
          </draggable-popup>
        </div>
      </div>
    </div>
    <content-popup
      :visible="flag.depthContents"
      @close="popupRes"
      kind="depthContents"
      title="다중 팝업2"
      yesBtn="추가"
      noBtn="취소"
      content="뎁스2 팝업쓰"
      :widths="contentPopupWidths"
      :heights="contentPopupHeights"
      :zIndex="100000"
    >
      <!-- 팝업 z-index 기본값 '99999' 입니다. 99999 이상으로 지정하세요. -->
      <button
        type="button"
        @click="flag.depthWarning = true"
        class="m-2 abacus_btn sm_btn"
      >depth3 팝업 띄우기</button>
    </content-popup>
    <warning-popup
      :visible="flag.depthWarning"
      @close="popupRes"
      kind="depthWarning"
      title="다중 팝업3"
      content="세번째 다중 팝업입니다."
      :widths="popupWidths"
      :zIndex="100001"
    >
      <!-- 팝업 z-index 기본값 '99999' 입니다. 99999 이상으로 지정하세요. -->
    </warning-popup>
    <draggable-popup
      v-draggable="draggableValue2"
      draggable="draggable"
      :visible="flag.draggable2"
      @close="popupRes"
      kind="draggable2"
      title="드래그팝업"
      yesBtn="추가"
      noBtn="취소"
      widthLg="300"
      heightLg="300"
      boxPX="px-4"
      boxPY="py-8"
      :zIndex="100000"
      :hiwayframeBox="true"
    >
      <button
        type="button"
        @click="flag.draggable3 = true"
        class="m-2 abacus_btn sm_btn"
      >depth3 {{$t('common.mag.enter-content')}}</button>
    </draggable-popup>
    <draggable-popup
      v-draggable="draggableValue3"
      draggable="draggable"
      :visible="flag.draggable3"
      @close="popupRes"
      kind="draggable3"
      title="드래그팝업"
      content="세번째 다중 팝업입니다."
      yesBtn="추가"
      noBtn="취소"
      widthLg="300"
      heightLg="300"
      boxPX="px-4"
      boxPY="py-8"
      :zIndex="100001"
      :hiwayframeBox="true"
    ></draggable-popup>
    <!-- </div> -->
  </div>
</template>

<script>
import {
  ModalPopup,
  ConfirmPopup,
  ErrorPopup,
  InfoPopup,
  WarningPopup,
  ContentPopup,
  CustomPopup,
  DraggablePopup
} from '@/components/popupSet'
import { Draggable } from 'draggable-vue-directive'

export default {
  name: 'Popup',
  components: {
    ModalPopup,
    ConfirmPopup,
    ErrorPopup,
    InfoPopup,
    WarningPopup,
    ContentPopup,
    CustomPopup,
    DraggablePopup
  },
  directives: {
    Draggable
  },
  data() {
    return {
      flag: {
        modal: false,
        confirm: false,
        error: false,
        info: false,
        warning: false,
        contents: false,
        depthContents: false,
        depthWarning: false,
        custom: false,
        draggable: false,
        draggable2: false,
        draggable3: false
      },
      // 팝업 가로(컨텐츠팝업 제외)
      popupWidths: {
        widthM: 'w-4/5',
        widthLg: 'w-2/5',
        widthXl: 'w-1/3'
      },
      // 컨텐츠 팝업 가로
      contentPopupWidths: {
        widthLg: 'w-1/2',
        widthXl: 'w-2/5'
      },
      // 컨텐츠 팝업 높이
      // 30% ~ 90% 까지 10단위로 정의되어 있음
      // con_popup_h_ 뒤에 숫자 기입
      contentPopupHeights: {
        heightLg: 'con_popup_h_40',
        heightXl: 'con_popup_h_50'
      },
      // 컨텐츠팝업 내용부 패딩입력(tailwindcss)
      boxPX: 'px-4',
      boxPY: 'py-4',
      see: false,
      draggableValue: {
        initialPosition: {
          top: 60,
          left: jglib.getPopupPositionLeft(450)
        }
      },
      draggableValue2: {
        initialPosition: {
          top: 120,
          left: jglib.getPopupPositionLeft(300)
        }
      },
      draggableValue3: {
        initialPosition: {
          top: 200,
          left: jglib.getPopupPositionLeft(200)
        }
      }
    }
  },
  methods: {
    popupRes(result) {
      // 팝업 닫기
      // console.log('child result :', result)
      this.flag[result.id] = false
      // 커스텀 팝업 체크박스 해제
      this.see = false
    },
    popupClose(id, callback) {
      // 팝업 닫기 - slot="footer" 사용시 필요
      // console.log('id :', id)
      // console.log('callback :', callback)
      this.flag[id] = false
      // 커스텀 팝업 체크박스 해제
      this.see = false
    }
  },
  watch: {
    'flag.modal'(newVal) {
      // console.log('modal', newVal)
    },
    'flag.info'(newVal) {
      // console.log('info', newVal)
    },
    'flag.confirm'(newVal) {
      // console.log('confirm', newVal)
    },
    'flag.error'(newVal) {
      // console.log('error', newVal)
    }
  }
}
</script>
