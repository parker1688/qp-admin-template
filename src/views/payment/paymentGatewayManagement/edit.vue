<template>
    <div class='edit-popup'>
        <popup ref='popupRef' :title='popupTitle' :async='true' width='900px' @confirm='handleSubmit'
            @close='handleClose'>
            <el-form ref='formRef' :model='formData' label-width="auto" :rules='formRules'>
                <el-row>
                    <el-col :span="12">
                        <el-form-item label="代付渠道" prop="channel_name">
                            <el-select class="w-[280px]" v-model="formData.channel_name" @change="handleChange">
                                <el-option v-for="option in arrayData" :key="option.channel_code"
                                    :label="option.channel_name" :value="option.channel_code"  />
                            </el-select>
                        </el-form-item>
                    </el-col>
                    <el-col :span="12">
                        <el-form-item label="代付渠道名称" prop="channel_code">
                            <el-input class="w-[280px]" v-model="formData.channel_code" disabled placeholder="代付渠道名称"
                                clearable />
                        </el-form-item>
                    </el-col>
                </el-row>
                <el-row>
                    <el-col :span="12">
                        <el-form-item label="代付通道名称" prop="payment_name">
                            <el-input class="w-[280px]" v-model="formData.payment_name" placeholder="请输入代付通道名称"
                                clearable />
                        </el-form-item>
                    </el-col>
                    <el-col :span="12">
                        <el-form-item label="代付通道code" prop="payment_code">
                            <el-input class="w-[280px]" v-model="formData.payment_code" placeholder="请输入代付通道code"
                                clearable />
                        </el-form-item>
                    </el-col>
                </el-row>
                <el-row>
                    <el-col :span="12">
                        <el-form-item label="状态" prop="status">
                            <el-switch v-model="formData.status" class="ml-2" inline-prompt
                                style="--el-switch-on-color: #13ce66; --el-switch-off-color: #ff4949" active-text="启用"
                                inactive-text="禁用" :active-value="1" :inactive-value="2" />
                        </el-form-item>
                    </el-col>
                    <el-col :span="12">
                        <el-form-item label="排序号" prop="sort">
                            <el-input class="w-[280px]" v-model.number="formData.sort" placeholder="请输入排序号" clearable />
                        </el-form-item>
                    </el-col>
                    <el-form-item label="三方code" prop="third_code">
                        <el-input class="w-[280px]" v-model.number="formData.third_code" placeholder="请输入三方code" clearable />
                    </el-form-item>
                </el-row>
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
const arrayData = ref<responseDataType[paymentManageApi.fcPayChannelOutFindPage][]>([]);
const mode = ref('add')
const popupTitle = computed(() => {
    return mode.value == 'edit' ? '编辑代付通道' : '新增代付通道'
})


const formData = reactive<requsetDataType[paymentManageApi.fcPaymentOutUpdate]>({
    id: "",//	id
    payment_name: "",//	代付通道名称
    payment_code: "",//	代付通道code
    channel_name: "",//	代付渠道名称
    channel_code: "",//	代付渠道code
    status: 1,//	状态 1:正常 2:禁止
    sort: 0,//	排序：值越大越靠前
    icon: "",//	图片
    third_code:""
});

const handleSubmit = async () => {
    await formRef.value?.validate()
    if (mode.value == 'edit') {
        await requestGameManageInfo(paymentManageApi.fcPaymentOutUpdate, formData);
    } else {
        const { id, ...restData } = formData;
        await requestGameManageInfo(paymentManageApi.fcPaymentOutSave, restData);
    }
    feedback.msgSuccess('操作成功');
    popupRef.value?.close();
    emit('success')
}

const open = (type: string, data: any[]) => {
    mode.value = type
    arrayData.value = data;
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
    channel_name: [
        { required: true, message: '请选择代付渠道', trigger: 'change' }
    ],
    payment_name: [
        { required: true, message: '请输入代付通道名称', trigger: 'blur' }
    ],
    status: [
        { required: true, message: '请选择状态', trigger: 'change' }
    ],
    sort: [
        { required: true, message: '请输入排序号', trigger: 'blur' },
        { type: 'number', message: '排序号必须为数字', trigger: 'blur' }
    ],
    icon: [
        { required: true, message: '请上传图片', trigger: 'change' }
    ]
});

const handleChange = (value: string) => {
  const selected = arrayData.value.find(item => item.channel_code === value)
  if (selected) {
    formData.channel_code = selected.channel_code
    formData.channel_name = selected.channel_name
  }
}

const handleUploadChange = (url: string, type: number) => {
    formData.icon = url || "";
}

const handleClose = () => {
    emit('close')
}

defineExpose({
    open,
    setFormData
})
</script>