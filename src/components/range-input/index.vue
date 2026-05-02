<template>
  <div class="enhanced-range-input">
    <div class="mt-30px]">
      <label class="input-label">{{ titleLabel }}</label>
    </div>
    <div class="input-group">
      <input
        type="number"
        v-model="minValue"
        :placeholder="minPlaceholder"
        @input="handleInput"
        @blur="validateInput"
        class="h-[40px]"
        :class="['input-field', { 'error': errorState.minError }]"
      />
      <div v-if="errorState.minError" class="error-message">{{ errorState.minMessage }}</div>
    </div>
    <div class="input-group">
      <input
        type="number"
        v-model="maxValue"
        :placeholder="maxPlaceholder"
        @input="handleInput"
        @blur="validateInput"
        class="h-[40px]"
        :class="['input-field', { 'error': errorState.maxError }]"
      />
      <div v-if="errorState.maxError" class="error-message">{{ errorState.maxMessage }}</div>
    </div>
  </div>
</template>

<script setup>
import { ref, reactive } from 'vue'

const props = defineProps({
  titleLabel: {
    type: String,
    default: '区间'
  },
  minPlaceholder: {
    type: String,
    default: '请输入最小值'
  },
  maxPlaceholder: {
    type: String,
    default: '请输入最大值'
  },
  initialMin: {
    type: [Number, String],
    default: null
  },
  initialMax: {
    type: [Number, String],
    default: null
  },
  minLimit: {
    type: Number,
    default: -Infinity
  },
  maxLimit: {
    type: Number,
    default: Infinity
  },
  required: {
    type: Boolean,
    default: false
  }
})

const emit = defineEmits(['range-change', 'validation-change'])

const minValue = ref(props.initialMin)
const maxValue = ref(props.initialMax)

const errorState = reactive({
  minError: false,
  maxError: false,
  minMessage: '',
  maxMessage: '',
  isValid: true
})

const handleInput = () => {
  validateInput()
  emit('range-change', { 
    min: minValue.value === '' ? null : Number(minValue.value), 
    max: maxValue.value === '' ? null : Number(maxValue.value) 
  })
}

const validateInput = () => {
  let isValid = true
  errorState.minError = false
  errorState.maxError = false

  // 验证最小值
  if (props.required && minValue.value === '') {
    errorState.minError = true
    errorState.minMessage = '请输入最小值'
    isValid = false
  } else if (minValue.value !== '' && !isNaN(minValue.value)) {
    const minNum = Number(minValue.value)
    if (minNum < props.minLimit) {
      errorState.minError = true
      errorState.minMessage = `最小值不能小于${props.minLimit}`
      isValid = false
    }
  }

  // 验证最大值
  if (props.required && maxValue.value === '') {
    errorState.maxError = true
    errorState.maxMessage = '请输入最大值'
    isValid = false
  } else if (maxValue.value !== '' && !isNaN(maxValue.value)) {
    const maxNum = Number(maxValue.value)
    if (maxNum > props.maxLimit) {
      errorState.maxError = true
      errorState.maxMessage = `最大值不能大于${props.maxLimit}`
      isValid = false
    }
  }

  // 验证最小值不大于最大值
  if (minValue.value !== '' && maxValue.value !== '' && 
      !isNaN(minValue.value) && !isNaN(maxValue.value) && 
      Number(minValue.value) > Number(maxValue.value)) {
    errorState.minError = true
    errorState.maxError = true
    errorState.minMessage = '最小值不能大于最大值'
    errorState.maxMessage = '最大值不能小于最小值'
    isValid = false
  }

  errorState.isValid = isValid
  emit('validation-change', isValid)
}
</script>

<style scoped>
.enhanced-range-input {
  display: flex;
  align-items: flex-start;
  gap: 10px;
}

.input-group {
  display: flex;
  flex-direction: column;
  gap: 5px;
  min-width: 150px;
}

.input-label {
  font-size: 14px;
  color: #333;
  font-weight: 500;
}

.input-field {
  padding: 8px 12px;
  border: 1px solid #ddd;
  border-radius: 4px;
  font-size: 14px;
}

.input-field:focus {
  outline: none;
  border-color: #409eff;
}

.input-field.error {
  border-color: #f56c6c;
}

.error-message {
  color: #f56c6c;
  font-size: 12px;
  margin-top: 2px;
}
</style>