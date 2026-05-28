import Vue from 'vue'
import Router from 'vue-router'
import NotFound from '@/views/example/404.vue'
console.log('Router Start!!!')

Vue.use(Router)

/**
 * name 작성 시 유념 사항
 * 1. name은 고유 값이어야 합니다.
 * 2. router 내 name과 .vue 내부의 name은 동일해야 합니다.
 */
console.log('Router Setting....')

let router = new Router({
  routes: [
    {
      path: '/',
      name: 'home',
      component: () => import('@/Page.vue'),
      children: [
        {
          path: 'hr-viewer',
          name: 'HrViewer',
          component: () => import('@/Layout/PC/HrViewer.vue')
        },
        {
          path: 'hr-viewer/result-detail',
          name: 'ResultDetail',
          component: () => import('@/Layout/PC/ResultDetail.vue')
        }
      ]
    },
    {
      path: 'not-found',
      name: 'NotFound',
      component: NotFound
    },
    { path: '*', component: NotFound }
  ]
})

export default router
