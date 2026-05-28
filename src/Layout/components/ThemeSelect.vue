<template>
  <select class="frame_cbo" v-model="seletedTheme" @change="changeTheme">
    <option v-for="theme in themes" :key="`theme_${theme.id}`" :value="theme.id">{{ theme.name }}</option>
  </select>
</template>

<script>
import envs from '@/envs'
import localStore from '@/utils/localStore'

export default {
  data() {
    return {
      themes: [],
      seletedTheme: ''
    }
  },
  created() {
    this.themes = envs.framework.template.pcThemes
    this.seletedTheme = this.$store.state.ui.pcTheme
  },
  mounted() {},
  methods: {
    changeTheme() {
      if (this.$store.state.ui.pcTheme !== this.seletedTheme) {
        this.$store.dispatch('SetTheme', {
          type: 'pc',
          theme: this.seletedTheme
        })

        localStore.set(envs.systemId + 'pc-theme', this.seletedTheme)

        // 화면 재 갱신
        location.reload()
      }
    }
  }
}
</script>

<style scoped>
</style>
