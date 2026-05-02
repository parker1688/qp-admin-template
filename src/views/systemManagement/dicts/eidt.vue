<template>
    <div class='edit-popup'>
        <popup ref='popupRef' :title='popupTitle' :async='true' width='800px' @confirm='handleSubmit'
            @close='handleClose'>
            <el-card class="mb-[20px]">
                <el-form ref='formRef' :model='formData' :rules='formRules'>
                    <el-form-item label="字典名称" prop="dicts_name">
                        <el-input class="w-[380px]" v-model="formData.dicts_name" placeholder="请输入字典名称" clearable />
                    </el-form-item>
                    <el-form-item label="英文标识" prop="dicts_type_code">
                        <el-input class="w-[380px]" v-model="formData.dicts_type_code" placeholder="请输入英文标识" clearable />
                    </el-form-item>
                    <el-form-item label="备注" prop="remarks">
                        <el-input class="w-[380px]" v-model="formData.remarks" placeholder="请输入备注" clearable />
                    </el-form-item>
                </el-form>
            </el-card>
        </popup>
    </div>
</template>

<script lang='ts' setup>
import { requestGameManageInfo, systemManageApi } from "@/api/systemManage";
import Popup from '@/components/popup/index.vue';
import feedback from '@/utils/feedback';
import type { FormInstance } from 'element-plus';
const emit = defineEmits(['success', 'close'])
const formRef = shallowRef<FormInstance>()
const popupRef = shallowRef<InstanceType<typeof Popup>>()
const mode = ref('')
const popupTitle = computed(() => {
    return mode.value == 'edit' ? '修改字典' : '新建字典'
})
const formData = reactive<requsetDataType[systemManageApi.dictsUpdate]>({
    id: "",//	id
    dicts_name: "",//	字典名称
    dicts_type_code: "",//	字典英文标识 code， System_Settings: 系统基本功能 Cilent_System_Settings: 客户端统一配置 status_code: 状态管理 menus_show: 显示状态 hot: 置顶状态 playGameCondition: 老虎机阀值 AutoReview: 自动参数
    remarks: "",//	备注
})

const formRules = reactive({
    role_name: [
        {
            required: true,
            message: '请输入用户名称',
            trigger: ['blur']
        }
    ],
    dicts_type_code: [
        {
            required: true,
            message: '请输入英文标识',
            trigger: ['blur']
        }
    ]
})

const handleSubmit = async () => {
    await formRef.value?.validate()
    if (mode.value == 'edit') {
        await requestGameManageInfo(systemManageApi.dictsUpdate, formData);
    } else {
        let { id, ...params } = formData;
        await requestGameManageInfo(systemManageApi.dictsSave, params);
    }
    popupRef.value?.close()
    feedback.msgSuccess('操作成功')
    emit('success')
}

const open = (type: string) => {
    mode.value = type
    console.log(type)
    popupRef.value?.open()
}

const handleClose = () => {
    emit('close')
}

const setFormData = async (data: any) => {
    for (const key in formData) {
        if (data[key] != null && data[key] != undefined) {
            //@ts-ignore
            formData[key] = data[key]
        }
    }
}

defineExpose({
    open,
    setFormData
})
</script>