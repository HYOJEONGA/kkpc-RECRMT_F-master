<template>
  <div class="w-full">
    <dl class="banner_item banner_by_item relative lg:banner_bg">
      <dt :title="recv.data.param1">{{recv.option.name}}</dt>
      <dd>
        {{weather}}
        <span class="unit">{{recv.option.unit}}</span>
        <i class="fas fa-cloud-sun hidden lg:inline-block opacity-25 absolute banner_icon"></i>
      </dd>
    </dl>
    <!-- 편집 버튼을 선택했을 경우 출력될 팝업 -->
    <content-popup
      :visible="popup.isShow"
      @close="popupRes"
      :kind="'dashboardComponentPopup'"
      :title="`위젯 수정`"
      yesBtn="저장"
      noBtn="취소"
      :inBody="true"
    >
      <!-- 타이틀 -->
      <div class="uiframe_tlt_pnl_line w-full text-left mb-2">
        <h3 class="uiframe_tlt_pnl">편집 내역</h3>
      </div>
      <!-- form 영역 -->
      <div class="flex flex-wrap">
        <div class="flex flex-wrap w-full mt-2">
          <div class="w-full lg:w-1/3 text-left">
            <label class="uiframe_lbl">
              <span class="icon_lbl">대상 위치</span>
            </label>
          </div>
          <div class="w-full lg:w-2/3">
            <input
              type="text"
              class="uiframe_txt w-full"
              v-model="recv.data.param1"
              @keyup.enter="popupRes"
            >
          </div>
        </div>
        <div class="flex flex-wrap w-full mt-2">
          <div class="w-full lg:w-1/3 text-left">
            <label class="uiframe_lbl">
              <span class="icon_lbl">담당</span>
            </label>
          </div>
          <div class="w-full lg:w-2/3">
            <select class="uiframe_cbo w-full" v-model="recv.data.param2">
              <option :value="''">전체</option>
              <option value="A">담당 A</option>
              <option value="B">담당 B</option>
              <option value="C">담당 C</option>
            </select>
          </div>
        </div>
      </div>
    </content-popup>
  </div>
</template>

<script>
import { ContentPopup } from '@/components/popupSet'
export default {
  name: 'BannerA',
  components: {
    ContentPopup
  },
  props: {
    title: String,
    option: Object,
    meta: Object,
    data: String
  },
  data() {
    return {
      weather: 24,
      // 기본 Default 값을 여기에 정리한다.
      // option, meta 두개의 값이 정리되어야 한다.
      default: {
        option: {
          unit: '℃',
          name: 'Weather'
        },
        data: {}
      },
      // 위젯내 사용되는 기본 원형
      recv: {
        title: '',
        option: {},
        // 데이터 내 원형은 아래와 같이 지정해 주는 것이 좋다.
        // 변경에 대한 인식을 하기 위해서는 이렇게 선언되어야 한다.
        // 팝업 내 수정 시, 사용된다.
        data: {
          param1: '',
          param2: ''
        }
      },
      // 위젯 수정을 위한 전용 popup data 영역
      popup: {
        // 수정 팝업 출력 여부
        isShow: false
      }
    }
  },
  created() {
    // 각 초기 값을 여기에서 assign 함
    this.recv.title = this.title
    this.recv.option = Object.assign(this.default.option, this.option)
    this.setData()
  },
  methods: {
    setData() {
      // String 형태로 저장되어 있는 위젯 내 주요 데이터 값을 적용 한다.
      // 위젯 수정 팝업에서 사용 되기 위해 준비되어야 한다.
      let dataSet = jglib.makeObject(this.data)
      Object.assign(this.recv.data, dataSet)
    },
    // 외부의 호출로 인해 수정 팝업을 출력한다.
    callPopup() {
      this.popup.isShow = true
    },
    popupRes(res) {
      this.popup.isShow = false
      // data내 값을 문자열로 치환하여 레이웃에 반영하도록 부모에게 전달한다.
      if (res.ok) {
        let resDataString = jglib.makeString(this.recv.data)
        this.$emit('sendData', resDataString)
      } else {
        // 취소 경우 값 초기화
        let dataSet = jglib.makeObject(this.data)
        Object.assign(this.recv.data, dataSet)
      }
      /**
       * 이 부분은 수정 된 값으로 컴포넌트의 값이 변경되거나, 서비스를 재조회해야 한다면 아래에 로직을 추가하세요.
       */
    }
  }
}
</script>

<style scoped>
</style>
