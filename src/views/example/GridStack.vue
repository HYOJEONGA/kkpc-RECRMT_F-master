
<template>
  <!-- HTML 정의하는 부분 -->
  <!-- 1차 퍼블리셔가 작업 영역 -->
  <!-- 2차 개발자가 Template 화 작업 진행-->
  <div>
    <div class="iotframe_box w-full">
      <h2>GridStack</h2>
      <div ref="gridSection" class="grid-stack">
        <div
          class="grid-stack-item iotframe_box"
          data-gs-x="0"
          data-gs-y="0"
          data-gs-width="4"
          data-gs-height="2"
        >
          <div class="grid-stack-item-content">
            <h2>TT</h2>
          </div>
        </div>
        <div
          class="grid-stack-item iotframe_box"
          data-gs-x="4"
          data-gs-y="0"
          data-gs-width="4"
          data-gs-height="4"
        >
          <div class="grid-stack-item-content">
            <h2>What is love</h2>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
// 스크립트를 정의하는 부분
// 개발자 작업 영역
import 'gridstack/dist/gridstack.all.js'
import 'gridstack/dist/gridstack.min.css'
// import 'gridstack/dist/gridstack-extra.min.css'

// [ECMA6] export default 된 부분이 외부에서 import로 사용할 수 있게 된다.
export default {
  // .vue 내부에서 사용되는 model
  // model 기반으로 vue는 동작된다.
  name: 'GridStack',
  data() {
    return {
      msg: 'This is Blank!!!!',
      count: 0
    }
  },
  created() {
    // DOM이 만들어 지기 전 실행 되는 곳
    // Data를 사전에 준비할 경우 사용된다.
  },
  mounted() {
    // DOM에 해당 .vue가 들어가게 되면 실행 되는 곳
    // onload 상태와 동일하다. DOM 이후에 조작할 경우 이곳에서 수행
    $(this.$refs.gridSection).gridstack()
  },
  computed: {
    // 값이 자주 변경됨에 따라, 관련되어 데이터 혹은 view가 바뀌어야 할 경우 사용
    // method를 바로 연결하면 tic 단위로 계속 실행되기 때문에, 값이 변경할 때만 수행되고,
    // cache로 남는 computed를 활용하는 것이 성능에 좋음
    getBlankTitle() {
      return this.count > 10 ? '10 초과입니다.' : '10 이하입니다.'
    }
  },
  methods: {
    // .vue 내부에서 사용되는 함수를 정의한다.
    // 이벤트에 따라 실행하거나, 내부적으로 사용되는 함수들을 정의한다.
    fn1() {
      // 내부 state인 data영역은 this로 접근해야 한다.
      this.count++
    }
  },
  beforeDestroy() {
    $(this.$refs.gridSection).destroy()
  }
}
</script>

<style lang="less" scoped>
/* css 혹은 less로 스타일 정의하는 부분 */
/* 퍼블리셔 작업 영역 */

// lang="less"로 <style> 태그에 속성으로 넣어야 less를 사용할 수 있다.

.test-box {
  border: 1px solid lightgreen;
}
</style>
