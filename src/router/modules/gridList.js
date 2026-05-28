import RouterSection from '@/Layout/components/RouterSection'

export default {
  path: '/grids',
  name: 'grids_home',
  component: RouterSection,
  // redirect: { name: 'TuiGrid' },
  children: [
    // {
    //   path: 'tui-grid',
    //   name: 'TuiGrid',
    //   component: () => import('@/views/example/TuiGrid.vue')
    // },
    // {
    //   path: 'tui-grid-responsive',
    //   name: 'TuiGridResponsive',
    //   component: () => import('@/views/example/TuiGridResponsive.vue')
    // },
    // {
    //   path: 'vue-data-tables',
    //   name: 'VueDataTables',
    //   component: () => import('@/views/example/VueDataTables.vue')
    // },
    // {
    //   path: 'vue-data-tables-upgrade',
    //   name: 'VueDataTablesUpgrade',
    //   component: () => import('@/views/example/VueDataTablesUpgrade.vue')
    // },
    // {
    //   path: 'element-ui-table-component',
    //   name: 'ElementUITableCompnentExample',
    //   component: () =>
    //     import('@/views/example/ElementUITableCompnentExample.vue')
    // }
  ]
}
