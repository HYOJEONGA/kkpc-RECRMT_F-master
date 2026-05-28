<template>
  <input
    type="checkbox"
    class="uiframe_chk relative cursor-pointer form_small"
    v-model="checkBoxData"
    @change="$emit('change', parentCheckString)"
  >
</template>

<script>
export default {
  name: 'CheckBox',
  model: {
    prop: 'value',
    event: 'change'
  },
  props: {
    value: String,
    checkValue: {
      type: String,
      require: true,
      default() {
        return 'X'
      }
    }
  },
  data() {
    return {
      parentCheckString: ''
    }
  },
  computed: {
    checkBoxData: {
      get: function () {
        return this.$data.parentCheckString === this.checkValue
      },
      set: function (val) {
        if (val) {
          this.$data.parentCheckString = this.checkValue
        } else {
          this.$data.parentCheckString = ''
        }
      }
    }
  }
}
</script>
