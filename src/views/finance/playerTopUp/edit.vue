<template>
    <div class='edit-popup'>
        <popup ref='popupRef' :title='popupTitle' :async='true' width='500px' @confirm='handleSubmit'
            @close='handleClose' :confirmButtonText="false" :cancelButtonText="false">
            <el-form ref='formRef' :model='formData' label-width="auto">
                <el-form-item label="订单编号" prop="order_sn">
                    <el-text>{{ formData.order_sn }}</el-text>
                </el-form-item>
                <el-form-item label="玩家ID" prop="user_id">
                    <el-text>{{ formData.user_id }}</el-text>
                </el-form-item>
                <el-form-item label="用户名" prop="user_name">
                    <el-text>{{ formData.user_name }}</el-text>
                </el-form-item>
                <el-form-item label="申请金额" prop="amount">
                    <el-text>{{ formData.amount }}</el-text>
                </el-form-item>
                <el-form-item label="实际金额" prop="fact_amount">
                    <el-text>{{ formData.fact_amount }}</el-text>
                </el-form-item>
                <el-form-item label="申请时间" prop="create_time">
                    <el-text>{{ formData.create_time }}</el-text>
                </el-form-item>
                <el-form-item class="ml-[50px]">
                    <el-button type="success" @click="() => handleSubmit(1)">
                        通过
                    </el-button>
                    <el-button type="danger" @click="() => handleCancle(2)">
                        拒绝
                    </el-button>
                </el-form-item>
            </el-form>

            <div class="mt-10">
                备注：<el-input v-model="formData.remark" :disabled="notInput.valueOf()" class="w-[280px]" />
            </div>
        </popup>
    </div>
</template>

<script lang='ts' setup>
import { financeApi, requestGameManageInfo } from "@/api/finance";
import Popup from '@/components/popup/index.vue';
import feedback from '@/utils/feedback';
import type { FormInstance } from 'element-plus';
const emit = defineEmits(['success', 'close'])
const formRef = shallowRef<FormInstance>()
const popupRef = shallowRef<InstanceType<typeof Popup>>()
const mode = ref('add')
const typeNum = ref(1)
const notInput = ref(false)
const dateRange = ref<[Date | null, Date | null]>([null, null]);

const popupTitle = computed(() => {
    return '充值审核'
})

const formData = reactive<responseDataType[financeApi.fcOrderDepositFindPage]>({
    id: "",//	id
    user_id: "",//	用户id
    user_name: "",//	用户名
    order_sn: "",//	订单号
    amount: 0,//	金额
    bonus_rate: 0,//	优惠比例
    bonus_amount: 0,//	优惠金额
    fact_amount: 0,//	实际金额
    sum_amount: 0,//	总充值金额
    fee_rate: 0,//	手续费比例
    fee: 0,//	手续费
    status: 0,//	1:待处理 2:拒绝 3:已通过 7: 待支付
    channel_code: "",//	支付渠道code
    order_type: 0,//	支付渠道类型 1:微信 2:银行卡 3:支付宝 4:钱包 5:数字人民币 6: 数字货币
    order_second_type: 0,
    payment_code: "",//	支付通道 code
    payment_name: "",//	支付通道名称
    pay_alias_name: "",//	支付通道名称别名
    payment_id: "",//	支付通道产品id
    auth_by: "",//	审核人员
    auth_time: "",//	审核时间
    remark: "",//	审核备注
    deposit_remark: "",//	存款备注
    merchant_code: "",//	商户号
    pay_time: "",//	支付时间
    create_time: "",//	创建时间
    create_by: "",//	创建人
    update_time: "",//	修改时间
    update_by: "",//	修改人
    ip: "",//
})

const handleSubmit = async (type: number) => {
    await formRef.value?.validate()
    await requestGameManageInfo(financeApi.fcOrderDepositYes, { id: formData.id, status: 3, remark: formData.remark });
    feedback.msgSuccess('操作成功')
    popupRef.value?.close()
    emit('success')
}
const handleCancle = async (type: number) => {
    await formRef.value?.validate()
    await requestGameManageInfo(financeApi.fcOrderDepositNo, { id: formData.id, status: 2, remark: formData.remark });
    feedback.msgSuccess('操作成功')
    popupRef.value?.close()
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
    for (const key in formData) {
        if (data[key] != null && data[key] != undefined) {
            //@ts-ignore
            formData[key] = data[key]
        }
    }
    notInput.value = !!formData.remark;
}

defineExpose({
    open,
    setFormData
})

onMounted(() => {
});
</script>
