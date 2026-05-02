<template>
    <div class='edit-popup'>
        <popup ref='popupRef' :title='popupTitle' :async='true' width='530px' @confirm='handleSubmit'
            @close='handleClose'>
            <el-form ref='formRef' :model='formData' label-width="auto" :rules='formRules'>
                <el-form-item label="IP白名单" prop="ip_addr">
                    <el-input v-model='formData.ip_addr' class="w-[760px]" type='textarea' :autosize='{ minRows: 10 }'
                        placeholder='请输入IP白名单' show-word-limit />
                </el-form-item>
            </el-form>
        </popup>
    </div>
</template>
<script lang='ts' setup>
import { homeApi, requestGameManageInfo } from "@/api/home";
import Popup from '@/components/popup/index.vue';
import feedback from "@/utils/feedback";
import type { FormInstance } from 'element-plus';
const emit = defineEmits(['success', 'close'])
const formRef = shallowRef<FormInstance>()
const popupRef = shallowRef<InstanceType<typeof Popup>>()
const mode = ref('add')
const popupTitle = computed(() => {
    return mode.value == 'edit' ? '修改白名单' : '添加白名单'
})

const formData = reactive<requsetDataType[homeApi.whiteIpUpdate]>({
    id: "",//
    ip_addr: "",//	ip地址
    remarks: "",//	备注
    create_by: "",//	创建人
    update_by: "",//	修改人

});

const handleSubmit = async () => {
    await formRef.value?.validate()
    if (mode.value == 'edit') {
        await requestGameManageInfo(homeApi.whiteIpUpdate, formData);
    } else {
        const { id, ...restData } = formData;
        await requestGameManageInfo(homeApi.whiteIpSave, restData);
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
    ip_addr: [
        { required: true, message: '请输入IP白名单地址', trigger: 'blur' },
        {
            pattern: /^((25[0-5]|2[0-4]\d|[01]?\d\d?)\.){3}(25[0-5]|2[0-4]\d|[01]?\d\d?)$/,
            message: '请输入有效的IP地址格式',
            trigger: 'blur'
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