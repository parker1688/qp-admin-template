<template>
    <div class='edit-popup'>
        <popup ref='popupRef' :title='popupTitle' :async='true' width='900px' @confirm='handleSubmit'
            @close='handleClose'>
            <el-form ref='formRef' :model='formData' label-width="auto" :rules='formRules'>
                <el-form-item label="支付渠道" class="w-[380px]">
                    <el-select class="w-[280px]" v-model="formData.channel_code" @change="handleVenueChange"
                        placeholder="请选择支付渠道名称">
                        <el-option v-for="option in pagerLists" :key="option.channel_code" :label="option.channel_name"
                            :value="option.channel_code" />
                    </el-select>
                </el-form-item>
                <el-form-item label="支付通道名称" class="w-[380px]">
                    <el-input  v-model='formData.payment_name' placeholder="请输入支付通道名称" clearable />
                </el-form-item>
                <el-form-item label="支付通道code" class="w-[380px]">
                    <el-input  v-model='formData.payment_code' placeholder="请输入支付通道名称" clearable />
                </el-form-item>
                <el-form-item label="支付通道别名" prop="pay_alias_name" class="w-[380px]">
                    <el-input  v-model='formData.pay_alias_name' placeholder="请输入支付通道名称" clearable />
                </el-form-item>
                <el-form-item label="产品ID" prop="pay_id" class="w-[380px]">
                    <el-input  v-model='formData.pay_id' placeholder="请输入产品ID" clearable />
                </el-form-item>
                <el-row>
                    <el-col :span="12">
                        <el-form-item label="最小金额" prop="min_amount" class="w-[380px]">
                            <el-input  v-model.number='formData.min_amount' placeholder="请输入最小金额" clearable />
                        </el-form-item>
                    </el-col>
                    <el-col :span="12">
                        <el-form-item label="最大金额" prop="max_amount" class="w-[380px]">
                            <el-input  v-model.number='formData.max_amount' placeholder="请输入最大金额" clearable />
                        </el-form-item>
                    </el-col>
                </el-row>
                <el-row>
                    <el-col :span="12">
                        <el-form-item label="最小VIP等级" prop="min_level" class="w-[380px]">
                            <el-input  v-model.number='formData.min_level' placeholder="请输入最小金额" clearable />
                        </el-form-item>
                    </el-col>
                    <el-col :span="12">
                        <el-form-item label="最大VIP等级" prop="max_level" class="w-[380px]">
                            <el-input v-model.number='formData.max_level' placeholder="请输入最大金额" clearable />
                        </el-form-item>
                    </el-col>
                </el-row>

                <el-row>
                    <el-col :span="12">
                        <el-form-item label="优惠比例" prop="bonus_rate" class="w-[380px]">
                            <el-input v-model='formData.bonus_rate' placeholder="请输入优惠比例" clearable />
                        </el-form-item>
                    </el-col>
                    <el-col :span="12">
                        <el-form-item label="排序号" class="w-[380px]">
                            <el-input  v-model.number='formData.sort' placeholder="请输入排序号" clearable />
                        </el-form-item>
                    </el-col>
                </el-row>
                <el-row>
                    <el-col :span="12">
                        <el-form-item label="每日最大充值金额" class="w-[380px]">
                            <el-input  placeholder="请输入最大金额" clearable />
                        </el-form-item>
                    </el-col>
                    <el-col :span="12">
                        <el-form-item label="状态" class="w-[380px]">
                            <el-switch class="ml-2" inline-prompt
                                style="--el-switch-on-color: #13ce66; --el-switch-off-color: #ff4949" active-text="启用"
                                inactive-text="禁用" :active-value="1" :inactive-value="2" v-model="formData.status" />
                        </el-form-item>
                    </el-col>
                </el-row>

                <el-row>
                    <el-col :span="12">
                        <el-form-item label="单笔区间" class="w-[380px]">
                            <el-input  v-model='formData.amount_range' placeholder="逗号分隔(1,2,3,4)" clearable />
                        </el-form-item>
                    </el-col>
                    <el-col :span="12">
                        <el-form-item label="金额可输入开关" class="w-[380px]">
                            <el-select class="w-[280px]">
                                <el-option label="开启" :value="1" />
                                <el-option label="关闭" :value="2" />
                            </el-select>
                        </el-form-item>
                    </el-col>
                </el-row>
                <el-form-item label='备注' prop='remark'>
                    <el-input v-model='formData.remark' class="w-[760px]" type='textarea'
                        :autosize='{ minRows: 4, maxRows: 6 }' placeholder='请输入备注' maxlength='200' show-word-limit />
                </el-form-item>
            </el-form>
        </popup>
    </div>
</template>
<script lang='ts' setup>
import { paymentManageApi, requestGameManageInfo } from "@/api/payment";
import Popup from '@/components/popup/index.vue';
import feedback from '@/utils/feedback';
import type { FormInstance } from 'element-plus';
const emit = defineEmits(['success', 'close'])
const formRef = shallowRef<FormInstance>()
const popupRef = shallowRef<InstanceType<typeof Popup>>()
const mode = ref('add')
const pagerLists = ref<responseDataType[paymentManageApi.fcPayChannelSumFindPage][]>([]);

const popupTitle = computed(() => {
    return mode.value == 'edit' ? '编辑支付通道' : '新增支付通道'
})

const formData = reactive<requsetDataType[paymentManageApi.fcPaymentSumUpdate]>({
    id: "",//	id
    channel_name: "",//	支付渠道名称
    channel_code: "",//	支付渠道code
    payment_name: "",//	支付通道名称
    payment_code: "",//	支付通道code
    pay_alias_name: "",//	支付通道别名
    pay_id: "",//产品id
    bonus_rate: 0,//	优惠比例
    status: 0,//	状态 1:正常 2:禁止
    sort: 0,//	值越大越靠前
    min_amount: 0,//	最小金额
    max_amount: 0,//	最大金额
    min_level: 0,//	最小vip等级
    max_level: 0,//	最大vip等级
    fee_rate: 0,//	费率
    amount_range: "",//	固定金额框，多个金额用,隔开
    remark: "",
});

const handleSubmit = async () => {
    await formRef.value?.validate()
    formData.bonus_rate = +formData.bonus_rate; // 将 bonus_rate 转换为数字
    if (mode.value == 'edit') {
        await requestGameManageInfo(paymentManageApi.fcPaymentSumUpdate, formData);
    } else {
        const { id, ...restData } = formData;
        await requestGameManageInfo(paymentManageApi.fcPaymentSumSave, restData);
    }
    feedback.msgSuccess('操作成功');
    popupRef.value?.close();
    emit('success')
}

const open = (type: string, lists: any[]) => {
    mode.value = type
    pagerLists.value = lists;
    popupRef.value?.open()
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
    channel_code: [
        {
            required: true,
            message: '请选择支付渠道code',
            trigger: ['blur', 'change']
        }
    ],
    payment_name: [
        {
            required: true,
            message: '请输入支付通道名称',
            trigger: ['blur']
        }
    ],
    payment_code: [
        {
            required: true,
            message: '请输入支付通道code',
            trigger: ['blur']
        }
    ],
    status: [
        {
            required: true,
            message: '请选择状态',
            trigger: ['change']
        }
    ],
    min_amount: [
        {
            required: true,
            message: '请输入最小金额',
            trigger: ['blur']
        },
        {
            type: 'number',
            message: '最小金额必须为数字',
            trigger: ['blur']
        }
    ],
    max_amount: [
        {
            required: true,
            message: '请输入最大金额',
            trigger: ['blur']
        },
        {
            type: 'number',
            message: '最大金额必须为数字',
            trigger: ['blur']
        }
    ],
    sort: [
        {
            required: true,
            message: '请输入排序号',
            trigger: ['blur']
        },
        {
            type: 'number',
            message: '排序号必须为数字',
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
    const selectedVenue = pagerLists.value.find(item => item.channel_code === selectedValue);
    if (selectedVenue) {
        formData.channel_name = selectedVenue.channel_name;
    } else {
        formData.channel_name = ''; // 未找到时清空名称
        formData.channel_code = ''; // 未找到时清空 code
    }
};


const handleClose = () => {
    emit('close')
}

defineExpose({
    open,
    setFormData
})
</script>