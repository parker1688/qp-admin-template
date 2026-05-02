<template>
    <div class="pagination">
        <el-pagination v-bind="props" :pager-count="5" v-model:currentPage="pager.current"
            v-model:pageSize="pager.pageSize" :page-sizes="pageSizes" :layout="layout" :total="pager.count"
            :hide-on-single-page="false" @size-change="sizeChange" @current-change="pageChange"></el-pagination>
    </div>
</template>

<script lang="ts" setup>
interface Props {
    modelValue?: Record<string, any>
    pageSizes?: number[]
    layout?: string
}
const props = withDefaults(defineProps<Props>(), {
    modelValue: () => ({}),
    pageSizes: () => [10, 20, 50, 100],
    layout: 'total, sizes, prev, pager, next, jumper'
})

const emit = defineEmits<{
    (event: 'change'): void
    (event: 'update:modelValue', value: any): void
}>()

const pager = computed({
    get() {
        return props.modelValue
    },
    set(value) {
        emit('update:modelValue', value)
    }
})
const sizeChange = () => {
    pager.value.current = 1
    emit('change')
}
const pageChange = () => {
    emit('change')
}
</script>
