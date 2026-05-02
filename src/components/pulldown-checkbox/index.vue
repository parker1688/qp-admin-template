<template>
    <el-select v-model="internalValues" style="width: 240px" multiple clearable collapse-tags :placeholder="placeholder"
        :max-collapse-tags="1" popper-class="custom-header">
        <el-checkbox class="mb-[5px] ml-[15px]" v-model="checkAll" :indeterminate="indeterminate"
            @change="handleCheckAll">
            所有
        </el-checkbox>
        <el-option v-for="item in props.options" :key="item[props.keysValueLabel[0]]"
            :label="item[props.keysValueLabel[2]]" :value="item[props.keysValueLabel[1]]" />
    </el-select>
</template>

<script lang="ts" setup>
import { ref, watch, defineProps, defineEmits } from 'vue'
import type { CheckboxValueType } from 'element-plus'

// 定义选项项的结构
interface OptionItem {
    [key: string]: any;
}

const props = defineProps({
    values: {
        type: Array as () => CheckboxValueType[], // 修复：直接使用 Array 类型
        default: () => []
    },
    options: {
        type: Array as () => OptionItem[],
        default: () => []
    },
    placeholder: {
        type: String,
        default: '选择游戏'
    },
    keysValueLabel: {
        type: Array<string>,
        default: () => ['keys', 'value', 'label']
    }
})

// 添加change事件的定义
const emit = defineEmits(['update:modelValue', 'change'])

const checkAll = ref(false)
const indeterminate = ref(false)

// 使用内部状态来同步 v-model
const internalValues = ref<CheckboxValueType[]>([]);

// 定义 updateCheckAllState 函数
const updateCheckAllState = () => {
    if (internalValues.value.length === 0) {
        checkAll.value = false;
        indeterminate.value = false;
    } else if (internalValues.value.length === props.options.length) {
        checkAll.value = true;
        indeterminate.value = false;
    } else {
        checkAll.value = false;
        indeterminate.value = true;
    }
}

// 监听 props.values 的变化
watch(
    () => props.values,
    (newVal) => {
        internalValues.value = newVal || [];
        updateCheckAllState();
    },
    { immediate: true }
)
watch(
    () => props.options,
    () => {
        updateCheckAllState();
    },
    { immediate: true }
)

// 监听 internalValues 的变化
watch(internalValues, (val) => {
    emit('update:modelValue', val);
    updateCheckAllState();
    // 添加change事件触发
    emit('change', val);
})

const handleCheckAll = (val: boolean) => {
    indeterminate.value = false;
    if (val) {
        internalValues.value = props.options.map((item: any) => item[props.keysValueLabel[1]]);
    } else {
        internalValues.value = [];
    }
    // 添加change事件触发
    emit('change', internalValues.value);
}
</script>