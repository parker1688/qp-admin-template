<template>
    <div class="manualDeposit">
        <el-form :label-position="labelPosition" label-width="auto">
            <el-form-item label="扣款角色ID" prop="user_id">
                <el-input class="w-[480px]" v-model='formData.user_id' placeholder="请输入角色ID" clearable />
            </el-form-item>
            <el-form-item label="扣款类型" prop="trs_type">
                <el-select class="w-[480px]" v-model="formData.trs_type">
                    <el-option label="一般扣除" :value="40" />
                    <el-option label="福利扣除" :value="41" />
                </el-select>
            </el-form-item>
            <el-form-item label="扣款金额" prop="amount">
                <el-input class="w-[480px]" v-model.number='formData.amount' placeholder="请输入交易金额" clearable />
            </el-form-item>
            <el-form-item label="备注" prop="remarks">
                <el-input v-model="formData.remarks" class="w-[480px]" :rows="6" type="textarea" />
            </el-form-item>
            <div class="flex mt-2 justify-center">
                <el-button type="primary" size="large" v-perms="['finance:manualDepositWithdrawal:add']" @click="onSubmit">保存</el-button>
            </div>
        </el-form>
    </div>
</template>

<script lang="ts" setup>
import { financeApi, requestGameManageInfo } from "@/api/finance";
import feedback from "@/utils/feedback";
import type { FormProps } from 'element-plus';
const labelPosition = ref<FormProps['labelPosition']>('right')
const requsetType = ref<number>(0)
const requsetOtherType = ref<number>(0)

const formData = reactive<requsetDataType[financeApi.fcUserWalletManagerOpt]>({
    user_id: "",//	用户id
    amount: 0,//	用户金额
    trs_type: 40,//	交易类型 30 官方赠送 31 客服补偿 1:人工存款-微信 2:人工存款-银行卡 3:人工存款-支付宝 4:人工存款-钱包 5:人工存款-数字人民币 6:人工存款-数字货币U 40 一般扣除 41 福利扣除
    score_type: 2,//	分类型 1 上分 2 下分
    flow_multiple: 1,//	流水倍数
    remarks: "",//	备注
});

const onSubmit = async () => {
    await feedback.confirm("扣款确认？");
    try {
        const res: any = await requestGameManageInfo(financeApi.fcUserWalletManagerOpt, formData);
        if (res?.success === false) {
            feedback.alert(res.msg || '操作失败');
            return;
        }
        feedback.msgSuccess(res?.msg || '操作成功');
        formData.user_id = "";//	用户id
        formData.amount = 0;//	用户金额
        formData.trs_type = 40;//	交易类型 30 官方赠送 31 客服补偿 1:人工存款-微信 2:人工存款-银行卡 3:人工存款-支付宝 4:人工存款-钱包 5:人工存款-数字人民币 6:人工存款-数字货币U 40 一般扣除 41 福利扣除
        formData.score_type = 2;//	分类型 1 上分 2 下分
        formData.flow_multiple = 1;//	流水倍数
        formData.remarks = "";//	备注
    } catch (error) {
        // 错误提示由请求拦截器统一处理，这里避免重复弹窗
    }
}

// 定义组件名称
defineOptions({
    name: "ManualWithdrawal"
});

onMounted(async () => {

})
</script>