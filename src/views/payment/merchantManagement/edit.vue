<template>
    <div class='edit-popup'>
        <popup ref='popupRef' :title='popupTitle' :async='true' width='900px' @confirm='handleSubmit'
            @close='handleClose'>
            <el-form ref='formRef' :model='formData' label-width="auto" :rules='formRules'>
                <el-row>
                    <el-col :span="12">
                        <el-form-item label="支付渠道" class="w-[380px]">
                            <el-select  @change="handleVenueChange" v-model="formData.channel_code" class="w-[280px]" placeholder="请输入支付渠道名称">
                                <el-option v-for="option in payChannelSumLists" :key="option.channel_code"
                                    :label="option.channel_name" :value="option.channel_code" />
                            </el-select>
                        </el-form-item>
                    </el-col>
                    <el-col :span="12">
                        <el-form-item label="商户选择" class="w-[380px]">
                            <el-select  :disabled="isMerchantCodeDisabled" class="w-[280px]"
                                v-model="formData.merchant_code" placeholder="商户code选择">
                                <el-option v-for="item in fcMerchantLists" :key="item.id" :label="item.merchant_name"
                                    :value="item.merchant_code" />
                            </el-select>
                        </el-form-item>
                    </el-col>
                </el-row>
                <el-row>
                    <el-col :span="12">
                        <el-form-item label="支付通道名称" class="w-[380px]">
                            <el-select  v-model="formData.payment_name" @change="handleChange" placeholder="渠道名称" class="w-[280px]">
                                <el-option v-for="option in paymentSumLists" :key="option.payment_name"
                                    :label="option.payment_name" :value="option.payment_name" />
                            </el-select>
                        </el-form-item>
                    </el-col>
                    <el-col :span="12">
                        <el-form-item label="支付通道code" class="w-[380px]">
                            <el-input  disabled v-model='formData.payment_code' />
                        </el-form-item>
                    </el-col>
                </el-row>
                <el-form-item label="支付通道别名" prop="pay_alias_name" class="w-[380px]">
                    <el-input v-model='formData.pay_alias_name' />
                </el-form-item>
                <el-form-item label="产品ID" prop="pay_id" class="w-[380px]">
                    <el-input  v-model='formData.pay_id' placeholder="请输入产品ID" clearable />
                </el-form-item>
                <el-row>
                    <el-col :span="12">
                        <el-form-item label="最小金额" class="w-[380px]">
                            <el-input  :disabled="isMerchantCodeDisabled"
                                v-model.number='formData.min_amount' placeholder="请输入最小金额" clearable />
                        </el-form-item>
                    </el-col>
                    <el-col :span="12">
                        <el-form-item label="最大金额" class="w-[380px]">
                            <el-input  :disabled="isMerchantCodeDisabled"
                                v-model.number='formData.max_amount' placeholder="请输入最大金额" clearable />
                        </el-form-item>

                    </el-col>
                </el-row>

                <el-row>
                    <el-col :span="12">
                        <el-form-item label="最小VIP等级" prop="min_amount" class="w-[380px]">
                            <el-input  v-model.number='formData.min_level' placeholder="请输入最小金额"
                                clearable />
                        </el-form-item>
                    </el-col>
                    <el-col :span="12">
                        <el-form-item label="最大VIP等级" prop="max_amount" class="w-[380px]">
                            <el-input  v-model.number='formData.max_level' placeholder="请输入最大金额"
                                clearable />
                        </el-form-item>
                    </el-col>
                </el-row>

                <el-row>
                    <el-col :span="12">
                        <el-form-item label="优惠比例" prop="bonus_rate" class="w-[380px]">
                            <el-input  v-model='formData.bonus_rate' placeholder="请输入优惠比例" clearable />
                        </el-form-item>
                    </el-col>
                    <el-col :span="12">
                        <el-form-item label="每日最大充值金额" class="w-[380px]">
                            <el-input  placeholder="请输入每日最大充值金额" clearable />
                        </el-form-item>
                    </el-col>
                </el-row>
                <el-row>
                    <el-col :span="12">
                        <el-form-item label="通道排序" class="w-[380px]">
                            <el-input  v-model.number='formData.sort' placeholder="请输入排序号" clearable />
                        </el-form-item>
                    </el-col>
                    <el-col :span="12">
                        <el-form-item label="通道状态" class="w-[380px]">
                            <el-switch class="ml-2" inline-prompt
                                style="--el-switch-on-color: #13ce66; --el-switch-off-color: #ff4949" active-text="启用"
                                inactive-text="禁用" :active-value="1" :inactive-value="2" v-model="formData.status" />
                        </el-form-item>
                    </el-col>
                </el-row>
                <el-form-item label="固定区间" prop="amount_range" class="w-[380px]">
                    <el-input v-model='formData.amount_range' placeholder="逗号分隔(1,2,3,4)" clearable />
                </el-form-item>
                <el-form-item label="备注" prop="remarks" class="w-[810px]">
                        <el-input v-model="formData.remark" placeholder="请输入备注" clearable />
                    </el-form-item>
            </el-form>
        </popup>
    </div>
</template>
<script lang='ts' setup>
import * as gameManage from "@/api/gameManage";
import { paymentManageApi, requestGameManageInfo } from "@/api/payment";
import Popup from '@/components/popup/index.vue';
import feedback from '@/utils/feedback';
import type { FormInstance } from 'element-plus';

const emit = defineEmits(['success', 'close'])
const formRef = shallowRef<FormInstance>()
const popupRef = shallowRef<InstanceType<typeof Popup>>()
const mode = ref('add')
const payChannelSumLists = ref<responseDataType[paymentManageApi.fcPayChannelSumFindPage][]>([]);
const paymentSumLists = ref<responseDataType[paymentManageApi.fcPaymentSumFindPage][]>([]);
const fcMerchantLists = ref<responseDataType[gameManage.gameManageApi.fcMerchantFindPage][]>([]); // 新增变量
const isMerchantCodeDisabled = ref(false);

const popupTitle = computed(() => {
    return mode.value == 'edit' ? '编辑支付通道' : '新增支付通道'
})

const formData = reactive<requsetDataType[paymentManageApi.fcPaymentUpdate]>({
    id: "",//	id
    channel_name: "",//	支付渠道名称
    channel_code: "",//	支付渠道code
    payment_name: "",//	支付通道名称
    pay_alias_name: "",//	支付通道别名
    bonus_rate: 0,//	优惠比例
    payment_code: "",//	支付通道code
    pay_id: "",//产品id
    status: 0,//	状态 1:正常 2: 禁止
    sort: 0,//	值越大越靠前
    min_amount: 0,//	最小金额
    max_amount: 0,//	最大金额
    min_level: 0,//	最小vip等级
    max_level: 0,//	最大vip等级
    merchant_code: "",//	商户code
    fee_rate: 0,//	费率
    amount_range: "",//	固定金额框，多个金额用,隔开
    create_time: "",//	创建时间
    create_by: "",//	创建人
    update_time: "",//	更新时间
    update_by: "",//	更新人
    remark: ""//	备注

});

const handleSubmit = async () => {
    await formRef.value?.validate()
    formData.bonus_rate = +formData.bonus_rate; // 将 bonus_rate 转换为数字
    if (mode.value == 'edit') {
        await requestGameManageInfo(paymentManageApi.fcPaymentUpdate, formData);
    } else {
        const { id, ...restData } = formData;
        await requestGameManageInfo(paymentManageApi.fcPaymentSave, restData);
    }
    feedback.msgSuccess('操作成功');
    popupRef.value?.close();
    emit('success')
}

const open = (type: string, payChannelSumArr: any[],
    paymentSumArr: any[],
    lists: any[]
) => {
    mode.value = type
    isMerchantCodeDisabled.value = type == "edit";
    payChannelSumLists.value = payChannelSumArr;
    paymentSumLists.value = paymentSumArr;
    fcMerchantLists.value = lists;
    popupRef.value?.open()
}


const handleChange = (value: string) => {
    const selected = paymentSumLists.value.find(item => item.payment_name === value)
    if (selected) {
        formData.payment_code = selected.payment_code
        formData.payment_name = selected.payment_name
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

const formRules: any = reactive({
    channel_name: [
        {
            required: true,
            message: '请输入支付渠道名称',
            trigger: ['blur']
        }
    ],
    channel_code: [
        {
            required: true,
            message: '请输入支付渠道编码',
            trigger: ['blur']
        }
    ],
    status: [
        {
            required: true,
            message: '请选择状态',
            trigger: ['blur']
        }
    ],
    min_amount: [
        {
            required: true,
            message: '请输入最小金额',
            trigger: ['blur']
        }
    ],
    max_amount: [
        {
            required: true,
            message: '请输入最大金额',
            trigger: ['blur']
        }
    ],
    bonus_rate: [
        {
            required: true,
            message: '请输入优惠比例',
            trigger: ['blur']
        },
        {
            validator: (rule: any, value: any, callback: any) => {
                if (value !== '' && !/^\d+(\.\d+)?$/.test(value)) {
                    callback(new Error('请输入有效的数字'));
                } else {
                    callback();
                }
            },
            trigger: ['blur']
        }
    ]
});


const handleVenueChange = (selectedValue: string) => {
    // 查找匹配的支付渠道
    const selectedVenue = payChannelSumLists.value.find(item => item.channel_code === selectedValue);
    if (selectedVenue) {
        formData.channel_name = selectedVenue.channel_name;
        formData.channel_code = selectedVenue.channel_code;
    }
};



const handleClose = () => {
    emit('close')
}

defineExpose({
    open,
    setFormData
})

onMounted(() => {
});
</script>