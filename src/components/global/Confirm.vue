<template>
  <div>
    <!-- Global Confirm 전용 팝업 -->
    <!-- <warning-popup
      :visible="$store.state.error.showConfirm"
      @close="closePopup"
      kind="warning"
      :title="commTitle"
      :content="getConfirmMsg"
      :widths="popupWidths"
    >
    </warning-popup>-->
    <confirm-popup
      :visible="$store.state.error.showConfirm"
      @close="closePopup"
      kind="confirm"
      :title="commTitle"
      :content="getConfirmMsg"
      yesBtn="확인"
      noBtn="취소"
      :widths="popupWidths"
      contentPadding="p-6"
      marginTop="100"
      maxHeight="200"
    >
      <!-- slot 영역 : 사용자가 추가하여 사용 (content영역에 들어감) -->
    </confirm-popup>
  </div>
</template>

<script>
import { ConfirmPopup } from '@/components/popupSet'
import EventBus from '@/utils/eventBus'
export default {
  name: 'CommonConfirmBox',
  components: {
    ConfirmPopup
  },
  data() {
    return {
      // 팝업 가로(컨텐츠팝업 제외)
      commMsg: '저장하시겠습니까?',
      commTitle: '확인',
      popupWidths: {
        widthM: 'w-4/5',
        widthLg: 'w-2/5',
        widthXl: 'w-1/3'
      }
    }
  },
  computed: {
    getConfirmMsg() {
      if (!this.$store.state.error.confirmMsg) {
        return this.commMsg
      } else {
        return this.$store.state.error.confirmMsg
      }
    }
  },
  methods: {
    closePopup(res) {
      this.$store.dispatch('CloseConfirm')
      EventBus.$emit('close-confirm', res.ok)
    }
  }
}
</script>

<style scoped>
</style>
