<template>
    <div class='edit-popup'>
        <popup ref='popupRef' :title='popupTitle' :async='true' width='400px' height="800px" @confirm='handleSubmit'
            @close='handleClose'>
            <el-form ref='formRef' :model='formData' label-width="auto" :rules='formRules'>
                <el-form-item label="黑名单游戏">
                    <PulldownCheckbox :values="selcetArr" :options="fcMerchantLists"
                        :keysValueLabel="['merchant_code', 'merchant_code', 'merchant_name']" placeholder="选择游戏" />
                </el-form-item>
            </el-form>
        </popup>
    </div>
</template>

<script lang='ts' setup>
import type { FormInstance } from 'element-plus'
import Popup from '@/components/popup/index.vue'
import feedback from '@/utils/feedback'
import { requestGameManageInfo, gameManageApi } from "@/api/gameManage";
import { ref, watch } from 'vue'
import type { CheckboxValueType } from 'element-plus'
import PulldownCheckbox from '@/components/pulldown-checkbox/index.vue'
const emit = defineEmits(['success', 'close'])
const formRef = shallowRef<FormInstance>()
const popupRef = shallowRef<InstanceType<typeof Popup>>()
const mode = ref('add')
const fcMerchantLists = ref<responseDataType[gameManageApi.fcMerchantFindPage][]>([]);
const checkAll = ref(false);
const indeterminate = ref(false);
const selcetArr = ref<CheckboxValueType[]>([])

const popupTitle = computed(() => {
    return "商户黑名单管理";
})

const formData = reactive({
})

const formRules = reactive({
})

const handleSubmit = async () => {
    await formRef.value?.validate()
    popupRef.value?.close()
    feedback.msgSuccess('操作成功')
    emit('success')
}

const open = (type = 'add') => {
    mode.value = type
    console.log(type)
    popupRef.value?.open()
}

const handleClose = () => {
    emit('close')
}

const setFormData = (data: any) => {
    selcetArr.value = ["DV"];
}

const getfcMerchantLists = async () => { // 新增函数
    await requestGameManageInfo(gameManageApi.fcMerchantFindPage, {}).then((res) => {
        fcMerchantLists.value = res.data;
    });
}

defineExpose({
    open,
    setFormData
})

onMounted(() => {
    getfcMerchantLists();
});
</script>