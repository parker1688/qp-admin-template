<template>
    <div class='edit-popup'>
        <popup ref='popupRef' :title='popupTitle' :async='true' width='600px' @confirm='handleSubmit'
            @close='handleClose'>
            <el-form ref='formRef' :model='formData' label-width="auto" :rules='formRules'>
                <el-form-item label="支付状态" prop="withdraw_status">
                    <el-select class="w-[280px]" v-model="formData.withdraw_status">
                        <el-option label="人工已打款" :value="1" />
                        <el-option label="人工未打款" :value="0" />
                    </el-select>
                </el-form-item>
                <!-- <el-form-item label="打款账号" prop="promotion_type">
                    <el-input v-model="formData" class="w-[280px]" />
                </el-form-item> -->
                <el-form-item label="备注"  prop="remark">
                    <el-input v-model="formData.remark" type="textarea" :rows="8" class="w-[480px]" />
                </el-form-item>

            </el-form>
        </popup>
    </div>
</template>

<script lang='ts' setup>
import * as gameManage from "@/api/gameManage"
import Popup from '@/components/popup/index.vue'
import feedback from '@/utils/feedback'
import type { FormInstance } from 'element-plus'
import { requestGameManageInfo, financeApi } from "@/api/finance";
const emit = defineEmits(['success', 'close'])
const formRef = shallowRef<FormInstance>()
const popupRef = shallowRef<InstanceType<typeof Popup>>()
const mode = ref('add')
const fcMerchantLists = ref<responseDataType[gameManage.gameManageApi.fcMerchantFindPage][]>([]);
const selectedRole = ref<string[]>([]);
const requsetType = ref<number>(0)
const requsetOtherType = ref<number>(0)
const checked2 = ref(true)
const dateRange = ref<[Date | null, Date | null]>([null, null]);

const popupTitle = computed(() => {
    return '财务汇款申请审核'
})

const formData = reactive<requsetDataType[financeApi.fcOrderWithdrawPaymentOutUpWithdrawStats]>({
    id: "",//	ID
    withdraw_status: "",//	打款状态（0 未打款；2 已打款
    remark: "",//	备注
})

const formRules = reactive({
})
const handleSubmit = async () => {
    await formRef.value?.validate()
    if (mode.value == 'edit') {
        await requestGameManageInfo(financeApi.fcOrderWithdrawPaymentOutUpWithdrawStats, formData);
    }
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
    // for (const key in formData) {
    //     if (data[key] != null && data[key] != undefined) {
    //         //@ts-ignore
    //         formData[key] = data[key]
    //     }
    // }
    formData.id = data.id;
}

defineExpose({
    open,
    setFormData
})

onMounted(() => {
});
</script>
