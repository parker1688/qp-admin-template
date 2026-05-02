<template>
    <div class='edit-popup'>
        <popup ref='popupRef' :title='popupTitle' :async='true' width='600px' @confirm='handleSubmit'
            @close='handleClose'>
            <el-form ref='formRef' :model='formData' label-width="auto" :rules='formRules'>
                <el-form-item label="代付渠道" prop="channel_name" class="w-[480px]">
                    <el-input v-model='formData.channel_name' disabled clearable />
                </el-form-item>
                <el-form-item label="代付渠道code" prop="channel_code" class="w-[480px]">
                    <el-input v-model='formData.channel_code' disabled clearable />
                </el-form-item>
                <el-form-item label="代付通道名称" prop="payment_name" cclass="w-[480px]">
                    <el-select v-if="typeNum.valueOf() === 1" class="w-[380px]" v-model="formData.payment_name"
                        @change="handleChange" placeholder="渠道名称">
                        <el-option v-for="option in fcPaymentOutLists" :key="option.payment_name"
                            :label="option.payment_name" :value="option.payment_name" />
                    </el-select>
                    <el-input class="w-[380px]" v-model='formData.payment_name' v-if="typeNum.valueOf() != 1"
                        clearable />
                </el-form-item>
                <el-form-item label="代付渠道code" prop="payment_code" class="w-[480px]">
                    <el-input v-model='formData.payment_code' :disabled="isMerchantCodeDisabled"
                        clearable />
                </el-form-item>
                <el-form-item label="排序号" prop="sort" class="w-[480px]">
                    <el-input v-model.number='formData.sort' placeholder="请输入排序号" clearable />
                </el-form-item>
                <el-form-item label="图片" prop="icon">
                    <upload @change="(url: string) => handleUploadChange(url, 1)" v-model="formData.icon" type="image"
                        :limit="1" :showProgress="false" :multiple="false" />
                </el-form-item>
                <el-form-item label="图片链接" prop="icon_path" class="w-[480px]">
                    <el-input  disabled v-model="formData.icon_path" />
                </el-form-item>
                <el-form-item label="底图" prop="img">
                    <upload @change="(url: string) => handleUploadChange(url, 2)" v-model="formData.img" type="image"
                        :limit="1" :showProgress="false" :multiple="false" />
                </el-form-item>
                <el-form-item label="底图链接" prop="img_path" class="w-[480px]">
                    <el-input  disabled v-model="formData.img_path" />
                </el-form-item>
            </el-form>
        </popup>
    </div>
</template>
<script lang='ts' setup>
import { paymentManageApi, requestGameManageInfo } from "@/api/payment";
import Popup from '@/components/popup/index.vue';
import { PayType } from "@/utils/constant";
import feedback from '@/utils/feedback';
import { type FormInstance, type FormRules } from 'element-plus';
const emit = defineEmits(['success', 'close'])
const formRef = shallowRef<FormInstance>()
const popupRef = shallowRef<InstanceType<typeof Popup>>()
const mode = ref('add')
const typeNum = ref(0)
const popupTitle = computed(() => {
    return mode.value == 'edit' ? '编辑代付图标' : '新增代付图标'
})
const isMerchantCodeDisabled = ref(false);

const fcPayChannelOutLists = ref<responseDataType[paymentManageApi.fcPayChannelOutFindPage][]>([]);
const fcPaymentOutLists = ref<responseDataType[paymentManageApi.fcPaymentOutFindPage][]>([]);

const formData = reactive<requsetDataType[paymentManageApi.fcChannelBankImgUpdate]>({
    id: "",//	id
    status: 1,//	状态 1：启动 2 关闭
    channel_code: "",//	渠道code
    payment_code: "",//	通道code
    channel_name: "",//	渠道名称
    payment_name: "",//	通道名称
    icon: "",//	图片
    icon_path: "",//	图片路径
    img: "",//	底图
    img_path: "",//	底图路径
    sort: 0,//	排序
});

const handleSubmit = async () => {
    await formRef.value?.validate()
    if (mode.value == 'edit') {
        await requestGameManageInfo(paymentManageApi.fcChannelBankImgUpdate, formData);
    } else {
        const { id, ...restData } = formData;
        await requestGameManageInfo(paymentManageApi.fcChannelBankImgSave, restData);
    }
    feedback.msgSuccess('操作成功');
    popupRef.value?.close();
    emit('success')
}

const open = (type: string, num: number) => {
    mode.value = type
    typeNum.value = num;
    popupRef.value?.open();
}

const setFormData = (data: any) => {
    for (const key in formData) {
        if (data[key] != null && data[key] != undefined) {
            //@ts-ignore
            formData[key] = data[key]
        }
    }
}

const formRules: FormRules = {
    sort: [
        { required: true, message: '请输入排序号', trigger: 'blur' },
        { type: 'number' as const, message: '排序号必须为数字', trigger: 'blur' }
    ]
};

const handleUploadChange = (url: string, type: number) => {
    if (type == 1) {
        formData.icon = url || "";
        formData.icon_path = url || "";
    } else {
        formData.img = url || "";
        formData.img_path = url || "";
    }
}

const handleVenueChange = (selectedValue: string) => {
    // 查找匹配的支付渠道
    const selectedVenue = fcPayChannelOutLists.value.find(item => item.channel_code === selectedValue);
    if (selectedVenue) {
        formData.channel_name = selectedVenue.channel_name;
        formData.channel_code = selectedVenue.channel_code;
    }
};

const handleChange = (value: string) => {
    const selected = fcPaymentOutLists.value.find(item => item.payment_name === value)
    if (selected) {
        formData.payment_code = selected.payment_code
        formData.payment_name = selected.payment_name
    }
}

const handleClose = () => {
    emit('close')
}

defineExpose({
    open,
    setFormData
})


onMounted(async () => {
    await requestGameManageInfo(
        paymentManageApi.fcPayChannelOutFindPage,
        {}
    ).then((res) => {
        fcPayChannelOutLists.value = res.data;
    })

    await requestGameManageInfo(
        paymentManageApi.fcPaymentOutFindPage,
        { current: 1, pageSize: 100 }
    ).then((res) => {
        fcPaymentOutLists.value = res.data;
        fcPaymentOutLists.value = fcPaymentOutLists.value.filter(item => item.channel_code == PayType.Virtual);
    });

    let item;
    switch (typeNum.value) {
        case 1:
            item = fcPayChannelOutLists.value.find(item => item.channel_code == PayType.Virtual);
            formData.channel_code = item?.channel_code ?? "";
            formData.channel_name = item?.channel_name ?? "";
            break
        case 2:
            item = fcPayChannelOutLists.value.find(item => item.channel_code == PayType.AliPay);
            formData.channel_code = item?.channel_code ?? "";
            formData.channel_name = item?.channel_name ?? "";
            break
        case 3:
            item = fcPayChannelOutLists.value.find(item => item.channel_code == PayType.Bank);
            formData.channel_code = item?.channel_code ?? "";
            formData.channel_name = item?.channel_name ?? "";
            break
    }

    isMerchantCodeDisabled.value = typeNum.value == 1;
});
</script>