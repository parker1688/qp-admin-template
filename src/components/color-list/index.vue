<template>
  <div class="enhanced-color-picker">
    <div
      v-for="(item, index) in props.options"
      :key="index"
      class="option"
      @click="selectOption(index)"
    >
      <div
        class="color-block"
        :style="{ 
          backgroundColor: item.color,
          borderRadius: props.shape === 'circle' ? '50%' : '4px'
        }"
        :class="{ selected: selectedIndex === index }"
      ></div>
      <span class="label">{{ item.label }}</span>
    </div>
  </div>
</template>

<script setup>
import { ref, watch, defineProps, defineEmits } from 'vue'

const props = defineProps({
  options: {
    type: Array,
    required: true,
    validator: value => value.every(item => item.color && item.label)
  },
  initialSelected: {
    type: Number,
    default: 0
  },
  shape: {
    type: String,
    default: 'square', // 'square' or 'circle'
    validator: value => ['square', 'circle'].includes(value)
  }
})

const emit = defineEmits(['option-selected'])

const selectedIndex = ref(props.initialSelected)

const selectOption = (index) => {
  selectedIndex.value = index
  emit('option-selected', props.options[index], index)
}
</script>

<style scoped>
.enhanced-color-picker {
  display: flex;
  gap: 20px;
  padding: 15px;
}

.option {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
  cursor: pointer;
}

.color-block {
  width: 50px;
  height: 50px;
  transition: all 0.2s ease;
}

.color-block.selected {
  transform: scale(1.15);
  box-shadow: 0 0 10px rgba(0, 0, 0, 0.3);
  border: 2px solid #000;
}

.label {
  font-size: 14px;
  font-weight: 500;
}
</style>