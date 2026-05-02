<template>
    <div class='edit-popup'>
        <popup ref='popupRef' :title='popupTitle' :async='true' width='500px' @confirm='handleSubmit'
            @close='handleClose'>
            <el-form ref='formRef' :model='formData' label-width="auto" :rules='formRules'>
                <el-form-item label="商户名称" prop="merchant_code">
                    <el-select class="w-[280px]" placeholder="商户选择" @change="handleChange"
                        v-model="formData.merchant_code">
                        <el-option v-for="item in fcMerchantLists" :key="item.id" :label="item.merchant_name"
                            :value="item.merchant_code" />
                    </el-select>
                </el-form-item>
                <el-form-item label="推广ID数量" prop="num">
                    <el-input v-model.number="formData.num" class="w-[280px]" :min="1" :max="100" />
                </el-form-item>
            </el-form>
        </popup>
    </div>
</template>

<script lang='ts' setup>
import * as gameManage from "@/api/gameManage";
import { proxyApi, requestGameManageInfo } from "@/api/proxy";
import Popup from '@/components/popup/index.vue';
import feedback from '@/utils/feedback';
import type { FormInstance, FormRules } from 'element-plus';
const emit = defineEmits(['success', 'close'])
const formRef = shallowRef<FormInstance>()
const popupRef = shallowRef<InstanceType<typeof Popup>>()
const mode = ref('add')
const fcMerchantLists = ref<responseDataType[gameManage.gameManageApi.fcMerchantFindPage][]>([]);

const popupTitle = computed(() => {
    return mode.value == 'edit' ? '编辑推广' : '添加推广'
})

const formData = reactive<requsetDataType[proxyApi.fcAgentSave]>({
    num: 1,//	数量
    merchant_code: "",//	商户code
    merchant_name: "",//	商户名称
})

const formRules: FormRules = {
    num: [
        { required: true, message: '推广ID数量不能为空', trigger: 'change' },
        { type: 'number' as const, min: 1, max: 100, message: '推广ID数量必须在1~100之间', trigger: 'blur' }
    ],
    merchant_code: [
        { required: true, message: '请选择商户名称', trigger: 'change' }
    ]
}

const handleSubmit = async () => {
    await formRef.value?.validate()
    await requestGameManageInfo(proxyApi.fcAgentSave, formData);
    popupRef.value?.close()
    feedback.msgSuccess('操作成功')
    emit('success')
}


const open = (type = 'add', lists: any[]) => {
    mode.value = type
    fcMerchantLists.value = lists;
    popupRef.value?.open()
}

const handleClose = () => {
    emit('close')
}


const handleChange = (value: string) => {
    const selected = fcMerchantLists.value.find(item => item.merchant_code === value)
    if (selected) {
        formData.merchant_code = selected.merchant_code
        formData.merchant_name = selected.merchant_name
    }
}
const setFormData = (data: any) => {
    for (const key in formData) {
        if (data[key] != null && data[key] != undefined) {
            //@ts-ignore
            formData[key] = data[key]
        }
    }
}

defineExpose({
    open,
    setFormData
})

onMounted(() => {
});
</script>