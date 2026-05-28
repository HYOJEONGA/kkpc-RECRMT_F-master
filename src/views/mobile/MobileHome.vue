<template>
  <div>
    <!-- 프로필 -->
    <div class="flex mt-2 m_uiframe_box">
      <div class="m_photo_box">
        <img class="m_photo_size" :src="`data:image/jpeg;base64,${person.PHOTO}`">
      </div>
      <div class="my-2 px-5 text-left">
        <div class="mt-2 mb-1 name">{{ person.ENAME }}</div>
        <div class="mb-3 basic_info">{{ `${person.ORGTX} ${person.ZCODU_T}` }}</div>
        <div class="mb-1">{{ person.SCHKZ_T }}</div>
        <div class="mb-1">{{ person.SCHKZ_BE_EN }}</div>
      </div>
    </div>
    <!-- 메뉴 -->
    <div class="mt-5 menu_box">
      <div>
        <router-link to="/mobile/template/basic" class="m_main_menu">
          모바일 템플릿 기본형
          <i class="el-icon-arrow-right"></i>
        </router-link>
      </div>
      <template v-for="menu in $store.state.menu.menus">
        <div :key="`menu_${menu.href}`" v-if="menu.prnt_menu_id > 2">
          <router-link :to="menu.href" class="m_main_menu">
            {{ menu.title }}
            <i class="el-icon-arrow-right"></i>
          </router-link>
        </div>
      </template>
    </div>
  </div>
</template>

<script>
export default {
  name: 'Mobile',
  data() {
    return {
      person: {
        ENAME: '',
        ORGTX: '',
        ZCODU_T: '',
        SCHKZ_T: '',
        SCHKZ_BE_EN: '',
        PHOTO: '',
        TECH: ''
      }
    }
  },
  mounted() {
    // ESS API 제거 상태를 고려해 store의 사용자 정보로 기본 프로필을 구성한다.
    const userInfo = (this.$store && this.$store.getters && this.$store.getters.userInfo) || {}
    this.person.ENAME = userInfo.ENAME || this.$store.state.user.userName || ''
    this.person.ORGTX = userInfo.ORGTX || ''
    this.person.ZCODU_T = userInfo.ZCODU_T || userInfo.ZCODT_T || ''
    this.person.SCHKZ_T = userInfo.SCHKZ_T || ''
    this.person.SCHKZ_BE_EN = userInfo.SCHKZ_BE_EN || ''
    this.person.PHOTO = userInfo.PHOTO || ''
  }
}
</script>

<style lang="less" scoped>
.name {
  font-size: 1.214rem;
  font-weight: 700;
}
.basic_info {
  font-size: 1.15rem;
}
</style>
