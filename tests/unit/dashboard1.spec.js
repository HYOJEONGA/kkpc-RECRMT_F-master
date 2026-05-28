import Dashboard1 from '@/views/dashboard/Dashboard1'
import Util from './testUtil'

// method 호출 체크 : 호출 후 특정 값이 변하는지 체크(flag 값)
describe('Dashboard1.vue', () => {
  it('Dashboard1.vue 호출 체크', (done) => {
    const vm = Util.getRenderedComponent(Dashboard1)
    expect(vm.$data.target.channels.length).toBe(0) // channel 리스트 조회 전
    vm.$mount() // vue 마운트 상태로 만듬
    vm.$nextTick(() => {
      expect(vm.$data.target.channels.length).toBe(3) // channel 리스트 조회 후
      done()
    })
  })
})
