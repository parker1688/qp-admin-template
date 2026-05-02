<template>
    <div class='edit-popup'>
        <popup ref='popupRef' :title='popupTitle' :async='true' width='530px' @confirm='handleSubmit'
            @close='handleClose'>
            <el-form ref='formRef' v-if="IPType.valueOf() == 1" :model='formData' label-width="auto" :rules='formRules'>
                <el-form-item  label="IP黑名单" prop="value">
                    <el-input v-model='formData.value' class="w-[760px]" type='textarea' :autosize='{ minRows: 10 }'
                        placeholder='请输入黑名单' show-word-limit />
                </el-form-item>
            </el-form>
            <el-form ref='formRef' v-if="IPType.valueOf() == 2" :model='formData' label-width="auto" :rules='formRule'>
                <el-form-item  label="设备码黑名单" prop="value">
                    <el-input v-model='formData.value' class="w-[760px]" type='textarea' :autosize='{ minRows: 10 }'
                        placeholder='请输入设备码黑名单' show-word-limit />
                </el-form-item>
            </el-form>
        </popup>
    </div>
</template>
<script lang='ts' setup>
import { homeApi, requestGameManageInfo } from "@/api/home";
import Popup from '@/components/popup/index.vue';
import feedback from "@/utils/feedback";
import type { FormInstance, FormRules } from 'element-plus';
const emit = defineEmits(['success', 'close'])
const formRef = shallowRef<FormInstance>()
const popupRef = shallowRef<InstanceType<typeof Popup>>()
const mode = ref('add')
const IPType = ref(0)
const popupTitle = computed(() => {
    return mode.value == 'edit' ? '修改黑名单' : '添加黑名单'
})

const formData = reactive<requsetDataType[homeApi.blacklistUpdate]>({
    id: '',
    type: 0,//	类型（1 ip；2 设备码）
    value: ""//	数据值

});

const handleSubmit = async () => {
    await formRef.value?.validate()
    formData.type = IPType.value;
    if (mode.value == 'edit') {
        await requestGameManageInfo(homeApi.blacklistUpdate, formData);
    } else {
        const { id, ...restData } = formData;
        await requestGameManageInfo(homeApi.blacklistSave, restData);
    }
    feedback.msgSuccess('操作成功');
    popupRef.value?.close();
    emit('success')
}

const open = (type: string, reqType: number) => {
    mode.value = type
    IPType.value = reqType;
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
    value: [
        { required: true, message: '请输入黑名单地址', trigger: 'blur' },
        {
            pattern:  /^((25[0-5]|2[0-4]\d|[01]?\d\d?)\.){3}(25[0-5]|2[0-4]\d|[01]?\d\d?)$/,
            message: '请输入有效的IP地址格式',
            trigger: 'blur'
        }
    ]
});

const formRule: any = reactive({
    value: [
        { required: true, message: '请输入设备码黑名单', trigger: 'blur' }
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