import RouterSection from '@/Layout/components/RouterSection'

export default {
  path: '/dashboard',
  name: 'dasgboard_home',
  component: RouterSection,
  redirect: { name: 'Dashboard1' },
  children: [
    {
      path: 'dashboard-1',
      name: 'Dashboard1',
      component: () => import('@/views/dashboard/Dashboard1.vue'),
      // router에 특정 조건을 위한 값을 넣을 경우 meta 속성을 사용한다.
      meta: {
        // 좌/우측 메뉴가 들어갈 경우 이를 출력하지 않게 한다.
        // asideView: false,
        // 상단 태그뷰가 들어갈 경우 이를 출력하지 않게 한다.
        // tagView: false
        // 해당 화면으로 들어왔을 경우, 기본으로 aside 메뉴가 닫힌다.
        asideClose: true,
        // tag-view가 출력되는 타입, FROM_TWO일 경우 두개 이상만 출력된다. 이 메타를 사용하지 않을 경우 기본은 'ALL'
        tagViewType: 'FROM_TWO'
      }
    },
    {
      path: 'dashboard-2',
      name: 'Dashboard2',
      component: () => import('@/views/dashboard/Dashboard2.vue'),
      meta: {
        // asideView: false,
        // tagView: false
        asideClose: true,
        tagViewType: 'FROM_TWO'
      }
    },
    {
      path: 'dashboard-3',
      name: 'Dashboard3',
      component: () => import('@/views/dashboard/Dashboard3.vue'),
      meta: {
        // asideView: false,
        // tagView: false
        asideClose: true,
        tagViewType: 'FROM_TWO'
      }
    }
  ]
}
