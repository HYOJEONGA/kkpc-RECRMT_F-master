import Util from './testUtil'
import { createLocalVue, shallowMount } from '@vue/test-utils'
import Login from '@/Layout/components/Login.vue'
import Vuex from 'vuex'
import VueRouter from 'vue-router'
import menu from '@/store/modules/menu'
import user from '@/store/modules/user'

const localVue = createLocalVue()
localVue.use(Vuex)
localVue.use(VueRouter)

describe('Login.vue', () => {
  let store
  let router
  beforeEach(() => {
    store = new Vuex.Store({
      modules: {
        menu,
        user
      }
    })
    router = new VueRouter()
  })

  it('Login.vue 초기값 체크', (done) => {
    const wrapper = shallowMount(Login)
    expect(wrapper.vm.userId).toBe('')
    expect(wrapper.vm.userPassword).toBe('')
    expect(wrapper.vm.idEmpty).toBe(false)
    expect(wrapper.vm.pwEmpty).toBe(false)
    expect(wrapper.vm.idPwCheck).toBe(false)
    expect(wrapper.vm.isLoading).toBe(false)
    done()
  })

  it('Login.vue 비밀번호 없을 때 로그인 실패 체크', (done) => {
    const wrapper = shallowMount(Login)
    const id = 'dev'
    wrapper.setData({ userId: id })
    wrapper.vm.signIn()
    expect(wrapper.vm.idEmpty).toBe(false)
    expect(wrapper.vm.pwEmpty).toBe(true)
    expect(wrapper.vm.idPwCheck).toBe(false)
    done()
  })

  it('Login.vue 아이디 없을 때 로그인 실패 체크', (done) => {
    const wrapper = shallowMount(Login)
    const pw = '1'
    wrapper.setData({ userPassword: pw })
    wrapper.vm.signIn()
    expect(wrapper.vm.idEmpty).toBe(true)
    expect(wrapper.vm.pwEmpty).toBe(false)
    expect(wrapper.vm.idPwCheck).toBe(false)
    done()
  })

  it('Login.vue 아이디 틀렸을 때 로그인 실패 체크', (done) => {
    const wrapper = shallowMount(Login, { localVue })
    expect(store.state.user.userId).toBe('')
    const id = 'dev'
    const pw = '2'
    wrapper.setData({ userId: id, userPassword: pw })
    wrapper.vm.signIn()
    setTimeout(() => {
      expect(store.state.user.userId).toBe('')
      expect(wrapper.vm.idEmpty).toBe(false)
      expect(wrapper.vm.pwEmpty).toBe(false)
      expect(wrapper.vm.idPwCheck).toBe(true)
      expect(wrapper.vm.isLoading).toBe(false)
      done()
    }, 3000)
  })

  it('Login.vue 로그인 성공 체크', (done) => {
    const wrapper = shallowMount(Login, { localVue, router, store })
    expect(store.state.user.userId).toBe('')
    const id = 'admin'
    const pw = '1'
    wrapper.setData({ userId: id, userPassword: pw })
    wrapper.vm.signIn()
    setTimeout(() => {
      expect(store.state.user.userId).toBe(id)
      expect(wrapper.vm.isLoading).toBe(false)
      done()
    }, 3000)
  })
})
