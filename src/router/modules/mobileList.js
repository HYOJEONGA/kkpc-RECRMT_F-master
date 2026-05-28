import MobileIndex from '@/views/mobile/index.vue'

export default {
  path: '/mobile',
  name: 'MobileIndex',
  component: MobileIndex,
  redirect: { name: 'Mobile' },
  children: [
    {
      path: 'home',
      name: 'Mobile',
      component: () => import('@/views/mobile/MobileHome.vue')
    },
    {
      path: 'template/basic',
      name: 'MobileTemplateBasic',
      component: () => import('@/views/mobile/template/MobileTemplateBasic.vue')
    }
  ]
}
