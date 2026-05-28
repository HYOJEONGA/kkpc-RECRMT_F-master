<template>
  <div>
    <!-- Global Error 전용 팝업 -->
    <error-popup
      :visible="$store.state.error.showErrConfirm"
      @close="closeErrorPopup"
      kind="error"
      title="Error"
      :widths="popupWidths"
      :yesBtn="'확인'"
    >
      <p v-for="(msg, idx) in getErrorMsg" :key="`error_msg_${idx}`">{{msg}}</p>
    </error-popup>
  </div>
</template>

<script>
import envs from '@/envs'
import store from '@/store'
import { ErrorPopup } from '@/components/popupSet'
export default {
  name: 'ErrorConfirm',
  components: {
    ErrorPopup
  },
  data() {
    return {
      // 팝업 가로(컨텐츠팝업 제외)
      popupWidths: {
        widthM: 'w-4/5',
        widthLg: 'w-2/5',
        widthXl: 'w-1/3'
      }
    }
  },
  computed: {
    getErrorMsg() {
      if (envs.framework.useErrorList) {
        return store.state.error.msgList
      }
      let summary = store.state.error.summary
      let sList = []
      for (let s in summary) {
        sList.push(`${s}: ${summary[s]}`)
      }
      let msg = _.last(store.state.error.msgList)
      if (sList.length > 0) {
        msg = msg + ` (${sList.join(', ')})`
      }
      return [msg]
    }
  },
  methods: {
    closeErrorPopup() {
      store.dispatch('CloseErrorConfirm')
    }
  }
}
</script>

<style scoped>
</style>
