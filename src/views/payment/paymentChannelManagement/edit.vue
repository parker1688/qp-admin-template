<template>
    <div class='edit-popup'>
        <popup ref='popupRef' :title='popupTitle' :async='true' width='900px' @confirm='handleSubmit'
            @close='handleClose'>
            <el-form ref='formRef' :model='formData' label-width="auto" :rules='formRules'>
                <el-row>
                    <el-col :span="12">
                        <el-form-item label="代付渠道名称" prop="channel_name">
                            <el-input class="w-[280px]" v-model="formData.channel_name" placeholder="请输入代付渠道名称"
                                clearable />
                        </el-form-item>
                    </el-col>
                    <el-col :span="12">
                        <el-form-item label="代付渠道code" prop="channel_code">
                            <el-input class="w-[280px]" v-model="formData.channel_code" placeholder="请输入代付渠道code"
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
                </el-row>

                <el-row>
                    <el-col :span="12">
                        <el-form-item label="最小金额" prop="min_amount">
                            <el-input class="w-[280px]" v-model.number="formData.min_amount" placeholder="请输入最小金额"
                                clearable />
                        </el-form-item>
                    </el-col>
                    <el-col :span="12">
                        <el-form-item label="最大金额" prop="max_amount">
                            <el-input class="w-[280px]" v-model.number="formData.max_amount" placeholder="请输入最大金额"
                                clearable />
                        </el-form-item>
                    </el-col>
                </el-row>

                <el-form-item label="提现手续费：" prop="fee_rate">
                    <el-input class="w-[280px]" v-model.number="formData.fee_rate" placeholder="请输入备注" clearable>
                        <template #append>%</template>
                    </el-input>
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
const popupTitle = computed(() => {
    return mode.value == 'edit' ? '编辑代付渠道' : '新增代付渠道'
})

const arrayData = ref([]);

const formData = reactive<requsetDataType[paymentManageApi.fcPayChannelOutUpdate]>({
    id: "",//	id
    channel_name: "",//	渠道名称
    channel_code: "",//	渠道code
    status: 1,//	状态1:正常 2:禁止
    sort: 0,//	排序 值越大越靠前
    fee_rate: 0,//	手续费
    min_amount: 0,//	最小值
    max_amount: 0,//	最大值
});

const handleSubmit = async () => {
    await formRef.value?.validate()
    if (mode.value == 'edit') {
        await requestGameManageInfo(paymentManageApi.fcPayChannelOutUpdate, formData);
    } else {
        const { id, ...restData } = formData;
        await requestGameManageInfo(paymentManageApi.fcPayChannelOutSave, restData);
    }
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
    channel_name: [
        { required: true, message: '请输入代付渠道名称', trigger: 'blur' }
    ],
    channel_code: [
        { required: true, message: '请输入代付渠道code', trigger: 'blur' }
    ],
    status: [
        { required: true, message: '请选择状态', trigger: 'change' }
    ],
    sort: [
        { required: true, message: '请输入排序号', trigger: 'blur' },
        { type: 'number', message: '排序号必须为数字', trigger: 'blur' }
    ],
    fee_rate: [
        { required: true, message: '请输入提现手续费', trigger: 'blur' },
        { type: 'number', message: '提现手续费必须为数字', trigger: 'blur' }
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