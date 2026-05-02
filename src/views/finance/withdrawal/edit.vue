<template>
    <div class='edit-popup'>
        <popup ref='popupRef' :title='popupTitle' :async='true' width='500px' @confirm='handleSubmit'
            @close='handleClose' :confirmButtonText="false" :cancelButtonText="false">
            <el-timeline>
                <el-timeline-item timestamp="提现审核" size="large" placement="top">
                    <el-form ref='formRef' :model='formData' label-width="auto" label-position="left">
                        <el-form-item label="真实姓名" prop="user_name">
                            <el-text>{{ formData.account_holder }}</el-text>
                            <el-button type="primary" size="small" @click="handleCopySecret(formData.account_holder)">
                                复制
                            </el-button>
                        </el-form-item>
                        <el-form-item label="订单号" prop="">
                            <el-text>{{ formData.order_sn }}</el-text>
                            <el-button type="primary" size="small" @click="handleCopySecret(formData.order_sn)">
                                复制
                            </el-button>
                        </el-form-item>
                        <el-form-item label="玩家账户" prop="user_id">
                            <el-text>{{ formData.user_name }}</el-text>
                        </el-form-item>
                        <el-form-item label="玩家角色id" prop="user_id">
                            <el-text>{{ formData.user_id }}</el-text>
                        </el-form-item>
                        <el-form-item label="申请时间" prop="create_time">
                            <el-text>{{ formData.create_time }}</el-text>
                        </el-form-item>
                        <el-form-item label="提现类型" prop="">
                            <el-text>{{ formData.account_bank_type }}</el-text>
                        </el-form-item>
                        <el-form-item label="提现账号" prop="">
                            <el-text>{{ formData.account_number }}</el-text>
                            <el-button type="primary" size="small" @click="handleCopySecret(formData.account_number)">
                                复制
                            </el-button>
                        </el-form-item>
                        <el-form-item label="申请金额" prop="amount">
                            <el-text>{{ formData.amount }}</el-text>
                        </el-form-item>
                        <el-form-item label="实际打款" prop="pre_amount">
                            <el-text type="success">{{ formData.pre_amount }}</el-text>
                        </el-form-item>
                        <el-form-item label="申请提现金额" prop="">
                            <el-text>{{ formData.amount }}</el-text>
                        </el-form-item>
                    </el-form>
                </el-timeline-item>
                <el-timeline-item timestamp="审核" placement="top">
                    <div class="mt-10 ml-8">
                        <el-button type="success" @click="handleSubmit(1)" v-if="formData.status == 0">
                            通过
                        </el-button>
                        <!-- <el-button size="defult" type="primary"
                            :disabled="formData.status.valueOf() == 2 || formData.status.valueOf() == 3"
                            @click="handleSubmit(3)" v-if="formData.status == 1">
                            申请代付
                        </el-button>
                        <el-button size="defult" type="primary"
                            :disabled="formData.status.valueOf() == 2 || formData.status.valueOf() == 3"
                            @click="handleSubmit(4)" v-if="formData.status == 1">
                            已出款
                        </el-button> -->
                        <el-button type="danger" @click="handleSubmit(2)">
                            拒绝
                        </el-button>
                    </div>
                    <div class="mt-10">
                        备注：<el-input v-model="formData.remark" type="textarea" :rows="8" class="w-[420px]" />
                    </div>
                </el-timeline-item>
            </el-timeline>
        </popup>
    </div>
</template>

<script lang='ts' setup>
import { financeApi, requestGameManageInfo } from "@/api/finance";
import Popup from '@/components/popup/index.vue';
import feedback from '@/utils/feedback';
import { ElMessage, type FormInstance } from 'element-plus';
const emit = defineEmits(['success', 'close'])
const formRef = shallowRef<FormInstance>()
const popupRef = shallowRef<InstanceType<typeof Popup>>()
const mode = ref('add')
const typeNum = ref(1)
const notInput = ref(false)
const dateRange = ref<[Date | null, Date | null]>([null, null]);

const popupTitle = computed(() => {
    return '提现审核'
})

const formData = reactive<responseDataType[financeApi.fcOrderWithdrawFindPage]>({
    id: "",//	ID
    order_sn: "",//	提款单号
    user_name: "",//	账号
    user_id: "",//	用户编码
    order_type: "",//	订单类型 1 银行卡 3 虚拟币 4 支付宝微信提款
    amount: NaN,//	申请金额
    pre_amount: NaN,//	出款金额
    account_bank_type: "",//	提款类型
    account_holder: "",//	真实姓名
    account_number: "",//	银行卡或者支付宝账号
    create_time: "",//	申请时间
    auth_time: "",//	审核时间
    auth_by: "",//	审核人
    remark: "",//	备注
    another_pay_time: "",//	代付时间
    status: NaN,//	状态 0: 待审核 1:等待出款 2:拒绝 3:已完成 4:取消订单
    deposit_withdraw_sub_amount: NaN,//	财务输赢（存提差）
    another_pay_status: NaN,//	0 无代付 1 代付中 2 代付失败 3 代付成功
    virtual_address: "",//	虚拟币地址
    virtual_type: "",//	通道，虚拟币类型
    merchant_code: "",//	商户code
    withdraw_status: NaN,//	0 未打款；2 已打款
    callback_remark: "",
    update_time: "",
    update_by: "",
})

const handleSubmit = async (type: number) => {
    await formRef.value?.validate()
    switch (type) {
        case 1:
            await requestGameManageInfo(financeApi.fcOrderWithdrawAudit, { id: formData.id, remark: formData.remark });
            break;
        case 2:
            await requestGameManageInfo(financeApi.fcOrderWithdrawNo, { id: formData.id, remark: formData.remark });
            break;
        // case 3:
        //     await requestGameManageInfo(financeApi.fcOrderWithdrawAnotherPay, { id: formData.id, remark: formData.remark });
        //     break;
        // case 4:
        //     await requestGameManageInfo(financeApi.fcOrderWithdrawYes, { id: formData.id, remark: formData.remark });
        //     break;
    }
    feedback.msgSuccess('操作成功')
    popupRef.value?.close()
    emit('success')
}

const handleCopySecret = (str: string) => {
    navigator.clipboard.writeText(str)
        .then(() => {
            ElMessage.success('复制成功');
        })
        .catch(() => {
            ElMessage.error('复制失败');
        });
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
