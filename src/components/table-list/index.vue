<template>
  <div class="lsit  flex mt-4">
    <div class="list-item" v-for="(item, index) in list" :key="item.value" :class="{ active: index == talbeValue }"
      @click="tabChange(item, index)">{{ item.label }}</div>
  </div>
</template>

<script lang="ts" setup>
type TableListItem = {
  label: string
  value: string | number
}

const props = withDefaults(defineProps<{
  list?: TableListItem[]
  modelValue?: number
}>(), {
  list: () => [],
  modelValue: 0,
})
const emit = defineEmits(['tabChange', 'update:modelValue',])
const tabChange = (item: any, index: any) => {
  talbeValue.value = index
  emit('tabChange', item)
  emit('update:modelValue', index);
}
const talbeValue = ref(0)
// 监听 modelValue 的变化（可选）
watch(
  () => props.modelValue,
  (newValue) => {
    console.log('modelValue 变化:', newValue);
  }
);
</script>

<style scoped lang="scss">
.dialog-body {
  white-space: pre-line;
}

.active {
  color: #ffffff;
  font-size: 16px;
  background: #409EFF;
}

.list-item {
  display: flex;
  padding: 0 20px;
  width: 160px;
  justify-content: center;
  height: 40px;
  overflow: hidden;
  align-items: center;
  border: 1px solid #cccccc;
  white-space: nowrap;


}
</style>
