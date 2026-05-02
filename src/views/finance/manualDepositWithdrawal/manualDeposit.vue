<template>
    <div class="manualDeposit">
        <el-form :label-position="labelPosition" label-width="auto">
            <!-- <el-form-item label="信用额度" prop="amount">
                <el-text class="w-[480px]" v-model="formData.amount" />
            </el-form-item> -->
            <el-form-item label="角色ID" prop="user_id">
                <el-input class="w-[480px]" v-model='formData.user_id' placeholder="请输入角色ID" clearable />
            </el-form-item>
            <el-form-item label="交易类型" prop="trs_type">
                <el-select class="w-[480px]" v-model="formData.trs_type">
                    <el-option label="官方赠送" :value="30" />
                    <el-option label="客服补偿" :value="31" />
                    <el-option label="人工汇款 - 微信" :value="1" />
                    <el-option label="人工汇款 - 银行卡" :value="2" />
                    <el-option label="人工汇款 - 支付宝" :value="3" />
                    <el-option label="人工汇款 - 钱包" :value="4" />
                    <el-option label="人工汇款 - 数字人民币" :value="5" />
                    <el-option label="人工汇款 - 数字货币" :value="6" />
                </el-select>
            </el-form-item>
            <el-form-item label="流水倍数" prop="flow_multiple">
                <el-input class="w-[480px]" v-model.number='formData.flow_multiple' clearable />
            </el-form-item>
            <el-form-item label="交易金额" prop="amount">
                <el-input class="w-[480px]" v-model.number='formData.amount' placeholder="请输入交易金额" clearable />
            </el-form-item>
            <el-form-item label="备注" prop="remarks">
                <el-input v-model="formData.remarks" class="w-[480px]" :rows="6" type="textarea" />
            </el-form-item>
            <el-button type="primary" @click="onSubmit" v-perms="['finance:manualDepositWithdrawal:add']">保存</el-button>
        </el-form>
    </div>
</template>

<script lang="ts" setup>
import { financeApi, requestGameManageInfo } from "@/api/finance";
import feedback from "@/utils/feedback";
import { type FormProps } from 'element-plus';
const labelPosition = ref<FormProps['labelPosition']>('right')
const requsetType = ref<number>(0)
const requsetOtherType = ref<number>(0)

const formData = reactive<requsetDataType[financeApi.fcUserWalletManagerOpt]>({
    user_id: "",//	用户id
    amount: 0,//	用户金额
    trs_type: 30,
    score_type: 1,//	分类型 1 上分 2 下分
    flow_multiple: 0,//	流水倍数
    remarks: "",//	备注
});

const onSubmit = async () => {
    await feedback.confirm("存款确认？");
    try {
        const res: any = await requestGameManageInfo(financeApi.fcUserWalletManagerOpt, formData);
        if (res?.success === false) {
            feedback.alert(res.msg || '操作失败');
            return;
        }
        feedback.msgSuccess(res?.msg || '操作成功');
        formData.user_id = "";//	用户id
        formData.amount = 0;//	用户金额
        formData.trs_type = 30;
        formData.score_type = 1;//	分类型 1 上分 2 下分
        formData.flow_multiple = 0;//	流水倍数
        formData.remarks = "";//	备注
    } catch (error) {
        // 错误提示由请求拦截器统一处理，这里避免重复弹窗
    }
}

// 定义组件名称
defineOptions({
    name: "manualDeposit"
});

onMounted(async () => {
})
</script>