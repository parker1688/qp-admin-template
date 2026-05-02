<template>
    <div class='edit-popup'>
        <popup ref='popupRef' :title='popupTitle' :async='true' width='530px' @confirm='handleSubmit'
            @close='handleClose'>
            <el-form ref='formRef' :model='formData' label-width="auto" :rules='formRules'>
                <el-form-item label="支付渠道名称">
                    <el-input class="w-[380px]" v-model='formData.channel_name' placeholder="请输入支付渠道名称" clearable />
                </el-form-item>
                <el-form-item label="appid">
                    <el-input class="w-[380px]" v-model='formData.channel_name' placeholder="请输入appid" clearable />
                </el-form-item>
                <el-form-item label="商户号">
                    <el-input class="w-[380px]" v-model='formData.channel_name' placeholder="请输入商户号" clearable />
                </el-form-item>
                <el-form-item label="签名密钥">
                    <el-input class="w-[380px]" v-model='formData.channel_name' placeholder="请输入签名密钥" clearable />
                </el-form-item>
                <el-form-item label="RSA公钥">
                    <el-input class="w-[380px]" v-model='formData.channel_name' placeholder="请输入RSA公钥" clearable />
                </el-form-item>
                <el-form-item label="RSA私钥">
                    <el-input class="w-[380px]" v-model='formData.channel_name' placeholder="请输入RSA私钥" clearable />
                </el-form-item>
            </el-form>
        </popup>
    </div>
</template>
<script lang='ts' setup>
import Popup from '@/components/popup/index.vue';
import feedback from '@/utils/feedback';
import type { FormInstance } from 'element-plus';
const emit = defineEmits(['success', 'close'])
const formRef = shallowRef<FormInstance>()
const popupRef = shallowRef<InstanceType<typeof Popup>>()
const mode = ref('add')
const popupTitle = computed(() => {
    return mode.value == 'edit' ? '编辑支付渠道' : '新增支付渠道'
})

const formData = reactive({
    id: "",//	id
    channel_name: "",//	支付渠道名称
    channel_code: "",//	支付渠道code
    channel_type: 1,//	支付渠道类型 1:微信 2:银行卡 3:支付宝 4:钱包 5:数字人民币 6: 数字货币
    status: 1,//	状态 1:正常 2: 禁止
    sort: 0,//	值越大越靠前
    icon: "",//	图标
    min_amount: 0,//	最小金额
    max_amount: 0,//	最大金额
    amount_range: "",//	固定金额框，多个金额用, 隔开
    min_level: 0,//	最低VIP等级
    max_level: 0,//	最高VIP等级
    hot: 1,//	推荐显示 1 显示 0 不显示
    input_amount_display: 0,//	输入金额是否显示 1 显示 0 不显示
    input_name_display: 0,//	输入存款姓名是否显示 1 显示 0 不显示
    input_virtual_pay_address: 0,//	输入虚拟币地址是否显示 1 显示 0 不显示
    input_virtual_pay_show: 0,//	虚拟本地币选择显示 1 显示 0 不显示
});

const handleSubmit = async () => {
    await formRef.value?.validate()
    // if (mode.value == 'edit') {
    //     await requestGameManageInfo(paymentManageApi.fcPayListUpdate, formData);
    // } else {
    //     const { id, ...restData } = formData;
    //     await requestGameManageInfo(paymentManageApi.fcPayListSave, restData);
    // }
    feedback.msgSuccess('操作成功');
    popupRef.value?.close();
    emit('success')
}

const open = (type: string) => {
    mode.value = type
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
    channel_type: [
        {
            required: true,
            message: '请选择支付类型',
            trigger: ['change']
        }
    ],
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
    ]
});


const handleClose = () => {
    emit('close')
}

defineExpose({
    open,
    setFormData
})
</script>