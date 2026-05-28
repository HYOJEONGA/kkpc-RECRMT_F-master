<template>
  <el-select
    :value="internalValue"
    :class="selectClass"
    :multiple="multiple"
    :disabled="disabled"
    :collapse-tags="multiple"
    :placeholder="placeholder"
    @input="onInput"
  >
    <el-option
      v-for="option in normalizedOptions"
      :key="`${option.value}`"
      :label="option.label"
      :value="option.value"
    />
  </el-select>
</template>

<script>
export default {
  name: 'CommonSelectFilter',
  props: {
    value: {
      type: [Array, String, Number, null],
      default: null
    },
    options: {
      type: Array,
      default: () => []
    },
    multiple: {
      type: Boolean,
      default: false
    },
    includeAllOption: {
      type: Boolean,
      default: false
    },
    allLabel: {
      type: String,
      default: '전체'
    },
    allValue: {
      type: String,
      default: '전체'
    },
    placeholder: {
      type: String,
      default: ''
    },
    selectClass: {
      type: String,
      default: 'w-full'
    },
    disabled: {
      type: Boolean,
      default: false
    }
  },
  computed: {
    normalizedOptions() {
      const mapped = this.options
        .map((option) => {
          if (option && typeof option === 'object') {
            return {
              label: option.label,
              value: option.value
            }
          }
          return {
            label: option,
            value: option
          }
        })
        .filter((option) => option.label != null && option.value != null)
      if (!this.includeAllOption) return mapped
      const hasAll = mapped.some((option) => option.value === this.allValue)
      if (hasAll) return mapped
      return [{ label: this.allLabel, value: this.allValue }, ...mapped]
    },
    internalValue() {
      if (this.multiple) {
        if (Array.isArray(this.value) && this.value.length) return this.value
        if (this.includeAllOption) return [this.allValue]
        return []
      }
      if (this.value != null) return this.value
      if (this.includeAllOption) return this.allValue
      return ''
    }
  },
  methods: {
    onInput(value) {
      if (!this.multiple) {
        this.$emit('input', value)
        this.$emit('change', value)
        return
      }
      let normalized = Array.isArray(value) ? value : []
      if (this.includeAllOption) {
        if (!normalized.length) {
          normalized = [this.allValue]
        } else if (normalized.includes(this.allValue)) {
          if (normalized[normalized.length - 1] === this.allValue) {
            normalized = [this.allValue]
          } else {
            normalized = normalized.filter((item) => item !== this.allValue)
          }
        }
      }
      this.$emit('input', normalized)
      this.$emit('change', normalized)
    }
  }
}
</script>
