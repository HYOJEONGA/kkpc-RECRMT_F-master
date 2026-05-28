<template>
  <!-- HTML 정의하는 부분 -->
  <!-- 1차 퍼블리셔가 작업 영역 -->
  <!-- 2차 개발자가 Template 화 작업 진행-->
  <div>
    <div class="flex flex-wrap">
      <!-- 웹소켓 페이지 헤더 영역 -->
      <div class="w-full text-left mb-4">
        <h2 class="uiframe_tlt_page">{{$t('webSocket.title.smple-page')}}</h2>
      </div>
      <!-- 웹소켓 request Data 표시 영역 -->
      <div class="w-full">
        <div class="uiframe_box border-0 mb-2 p-0">
          <div class="w-full text-left">
            <select v-model="channel" @change="changeChannel" class="frame_cbo">
              <option
                v-for="( channel, idx ) in channels"
                :value="channel.channel"
                :key="`channel_${idx}`"
              >{{ channel.name }}</option>
            </select>
            <select v-model="intervalTime" @change="changeIntervalTime" class="frame_cbo ml-2">
              <option
                v-for="( intervalTime, idx ) in intervalTimes"
                :value="intervalTime.time"
                :key="`intervalTime_${idx}`"
              >{{ intervalTime.text }}</option>
            </select>
          </div>
        </div>
      </div>
      <div class="w-full">
        <div class="uiframe_box">
          <div class="flex flex-wrap">
            <!-- 라벨 영역 -->
            <div class="w-full lg:w-1/2 xl:w-1/2 text-left pl-1">
              <label class="uiframe_lbl">
                <span class="icon_lbl">{{$t('webSocket.label.value')}}</span>
              </label>
            </div>
            <!-- 웹소켓 응답 시간 표시 영역 -->
            <div class="w-full lg:w-1/2 xl:w-1/2">
              <label class="uiframe_lbl pr-1 text-left lg:text-right xl:text-right">
                <span class="text-sm">{{$t('webSocket.label.tune')}}: {{ responseTime }}</span>
              </label>
            </div>
          </div>
          <!-- 웹소켓 응답 데이터 표시 영역 -->
          <div class="editor_container text-left">
            <json-editor ref="resJsonEditor" :editorModel="responseData"/>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import greenSampleApi from '@/api/common/greenSample'
import JsonEditor from '@/components/JsonEditor'
import day from 'dayjs'
import Stomp from 'stompjs'

// [ECMA6] export default 된 부분이 외부에서 import로 사용할 수 있게 된다.
export default {
  name: 'WebSocketExample',
  components: { JsonEditor },
  // .vue 내부에서 사용되는 model
  // model 기반으로 vue는 동작된다.
  data() {
    return {
      channels: [], // 채널 리스트가 이곳에 들어감
      channel: '', // 선택된 채널 값
      intervalTimes: [
        // 우 상단 Select에 들어가는 interval Time 리스트
        { time: 5000, text: '5초' },
        { time: 10000, text: '10초' },
        { time: 15000, text: '15초' },
        { time: 30000, text: '30초' },
        { time: 60000, text: '60초' }
      ],
      intervalTime: '',
      stompClient: '', // stompClient 정보
      responseData: {}, // 웹소켓 response 데이터
      responseTime: '' // 웹소켓에서 데이터가 넘어오는 시간 표시를 위한 변수
    }
  },
  created() {
    // DOM이 만들어 지기 전 실행 되는 곳
    // Data를 사전에 준비할 경우 사용된다.
  },
  mounted() {
    // DOM에 해당 .vue가 들어가게 되면 실행 되는 곳
    // onload 상태와 동일하다. DOM 이후에 조작할 경우 이곳에서 수행
    // 대시보드 화면 상단 Channel 리스트를 출력할 정보를 가져온다.
    greenSampleApi.getChannels().then(res => {
      this.channels = res
      if (res && res.length > 0) {
        this.channel = res[0].channel
      } else {
        this.channel = ''
      }
      this.intervalTime = this.intervalTimes[0].time
      this.websocketConnect() // 데이터 조회가 완료되면 웹소켓에 연결한다.
    }).catch(() => {})
  },
  computed: {
    // 값이 자주 변경됨에 따라, 관련되어 데이터 혹은 view가 바뀌어야 할 경우 사용
    // method를 바로 연결하면 tic 단위로 계속 실행되기 때문에, 값이 변경할 때만 수행되고,
    // cache로 남는 computed를 활용하는 것이 성능에 좋음
  },
  methods: {
    // 셀렉트 박스가 변경되면 변경된 값을 다시 보내준다.
    changeChannel() {
      this.sendMessage()
    },
    // 셀렉트 박스가 변경되면 변경된 값을 다시 보내준다.
    changeIntervalTime() {
      this.sendMessage()
    },
    // 웹소켓을 연결하는 함수
    websocketConnect() {
      this.stompClient = Stomp.client(
        'ws://10.100.16.66:8080/hiway/green-websocket'
      )
      this.stompClient.connect({}, () => {
        this.sendMessage() // stomp 에 메시지를 보내기 위해 send 메소드 사용
        this.stompClient.subscribe('/user/queue/dashboard', data => {
          this.responseTime = day().format('YYYY-MM-DD HH:mm:ss')
          this.dataBinding(JSON.parse(data.body))
        })
      })
    },
    // 웹소켓 연결을 해제하는 함수
    websocketDisconnect() {
      if (this.stompClient !== null) {
        this.stompClient.disconnect()
        this.stompClient = ''
      }
    },
    // 받아온 데이터를 해당 영역에 뿌려주는 함수
    dataBinding(resData) {
      if (resData.result.status === '200') {
        this.responseData = resData.parameter
      } else {
        this.responseData = {}
      }
    },
    // stomp 에 메시지를 보내는 함수
    sendMessage() {
      // 선택된 channel 값과, intervalTime 을 보내, 해당 시간마다 조회해오도록 한다.
      this.stompClient.send(
        '/app/message',
        {},
        JSON.stringify({ site: this.channel, interval: this.intervalTime })
      )
    }
  },
  beforeDestroy() {
    // 종료되기 전에 웹소켓 연결 끊어줌
    this.websocketDisconnect()
  }
}
</script>

<style lang="less" scoped>
/* css 혹은 less로 스타일 정의하는 부분 */
/* 퍼블리셔 작업 영역 */
</style>
