import Vue from 'vue'
import { shallowMount, mount } from '@vue/test-utils'
import HelloWorld from '@/components/HelloWorld.vue'
import Form from '@/views/example/Form.vue'
import Popup from '@/views/example/Popup.vue'
import Vuex from 'vuex'
import ElementUI from 'element-ui'

Vue.use(ElementUI)
Vue.use(Vuex)

describe('HelloWorld.vue', () => {
  it('renders props.msg when passed', () => {
    const msg = 'new message'
    const wrapper = shallowMount(HelloWorld, {
      propsData: { msg }
    })
    expect(wrapper.text()).toMatch(msg)
  })
})

describe('Form.vue', () => {
  it('Form.vue title 체크', () => {
    const msg = 'Form'
    const wrapper = shallowMount(Form)
    expect(wrapper.find('h2').text()).toMatch(msg) // h2태그의 text 가 msg 값과 일치하는지
  })
})

// 기본 데이터 유효성 체크
describe('Popup.vue', () => {
  it('Popup.vue default data 유효성 체크', () => {
    expect(typeof Popup.data).toBe('function') // vue data 의 type 체크
    const wrapper = mount(Popup)
    expect(typeof wrapper.vm.flag.modal).toBe('boolean') // modal 값의 type이 boolean 인지 확인
    expect(wrapper.vm.flag.modal).toBe(false) // modal 의 기본값이 false 인지 확인
  })
})

// 기본 데이터 유효성 체크
describe('Form.vue', () => {
  it('Form.vue default data 유효성 체크', () => {
    expect(typeof Form.data).toBe('function') // vue data 의 type 체크
    const wrapper = mount(Form)
    expect(Array.isArray(wrapper.vm.selectList1)).toBe(true) // selectList1이 배열인지 확인
    expect(Array.isArray(wrapper.vm.selectList1)).toBe(true) // selectList2이 배열인지 확인
    expect(Array.isArray(wrapper.vm.selectList1)).toBe(true) // selectList3이 배열인지 확인
    expect(typeof wrapper.vm.pickerOptions2).toBe('object') // pickerOptions2가 object인지 확인
    expect(typeof wrapper.vm.formExample).toBe('object') // formExample이 object인지 확인
  })
})

// 버튼을 클릭해서 test를 할 경우에는 버튼이 여러개일 경우 ref 값 또는 고유한 class 값이 필요하다.
describe('Popup.vue', () => {
  it('Popup.vue 팝업 호출 test', () => {
    const wrapper = mount(Popup)
    const buttonWrapper = wrapper.find({ ref: 'modal' }) // ref 가 modal인 버튼 찾음
    expect(wrapper.vm.flag.modal).toBe(false) // 팝업이 닫힌 상태이므로, flag 값이 false 인지 확인
    buttonWrapper.trigger('click') // 버튼 강제 클릭
    expect(wrapper.vm.flag.modal).toBe(true) // 팝업이 열렸으므로, flag 값이 true 인지 확인
  })
})

// 값을 변경해서 변경된 값 체크
describe('Popup.vue', () => {
  it('Popup.vue data 변경 및 체크', () => {
    const flag = true
    const wrapper = shallowMount(Popup)
    expect(wrapper.vm.flag.info).toBe(false) // 초기값 체크
    expect(wrapper.vm.flag.confirm).toBe(false) // 초기값 체크
    expect(wrapper.vm.flag.error).toBe(false) // 초기값 체크
    wrapper.setData({ flag: { // flag 내부의 info, confirm, error 값을 flag 값으로 바꿔준다.
      info: flag,
      confirm: flag,
      error: flag
    } })
    expect(wrapper.vm.flag.info).toBe(flag) // flag 값과 같은지 확인
    expect(wrapper.vm.flag.confirm).toBe(flag) // flag 값과 같은지 확인
    expect(wrapper.vm.flag.error).toBe(flag) // flag 값과 같은지 확인
  })
})

// method 호출 체크 : 호출 후 특정 값이 변하는지 체크(flag 값)
describe('Form.vue', () => {
  it('Form.vue onSubmit() 호출 체크', () => {
    const wrapper = shallowMount(Form)
    expect(wrapper.vm.flags.inited).toBe(false) // 초기값은 false 이다.
    const submitReturn = wrapper.vm.onSubmit() // 조회 함수를 실행하고 나면
    expect(wrapper.vm.flags.inited).toBe(true) // true로 변경된다.
    expect(submitReturn).toBe('a') // 리턴값이 a 와 같은지 확인한다.
  })
})
