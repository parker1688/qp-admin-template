<template>
    <div class='edit-popup'>
        <popup ref='popupRef' :title='popupTitle' :async='true' width='1230px' height='800px' @confirm='handleSubmit'
            @close='handleClose'>
            <el-card class="mb-[20px]">
                <el-form ref='formRef' :model='formData' :rules='formRules'>
                    <el-form-item label="部门名称" prop="department_name">
                        <el-input class="w-[380px]" v-model="formData.department_name" placeholder="请输入部门名称"
                            clearable />
                    </el-form-item>
                    <el-form-item label="上级部门id" prop="parent_id">
                        <el-input class="w-[380px]" v-model.number="formData.parent_id" placeholder="请输入上级部门id"
                            clearable />
                    </el-form-item>
                    <el-form-item label="菜单排序" prop="sort">
                        <el-input class="w-[380px]" v-model.number="formData.sort" placeholder="请输入菜单排序" clearable />
                    </el-form-item>
                    <el-form-item label="状态" prop="status">
                        <el-select class="w-[380px]" v-model="formData.status">
                            <el-option label="启用" :value="1" />
                            <el-option label="停用" :value="0" />
                        </el-select>
                    </el-form-item>
                    <el-form-item prop="remarks">
                        <el-input v-model="formData.remarks" class="w-[800px]" :rows="6" type="textarea"
                            placeholder="请输入备注" />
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
import type { FormInstance, FormRules } from 'element-plus';
const emit = defineEmits(['success', 'close'])
const formRef = shallowRef<FormInstance>()
const popupRef = shallowRef<InstanceType<typeof Popup>>()
const mode = ref('')
const popupTitle = computed(() => {
    return mode.value == 'edit' ? '编辑设置' : '新增设置'
})

const textarea = ref('');

const formData = reactive<requsetDataType[systemManageApi.departmentUpdate]>({
    id: "",
    department_name: "",//	部门名称
    parent_id: 0,//	上级部门id
    remarks: "",//	备注
    sort: 0,//	菜单排序
    status: 1,//状态: 1 启用 0: 停用
})

const formRules: FormRules = {
    department_name: [
        { required: true, message: '部门名称不能为空', trigger: 'blur' },
        {
            max: 10,
            message: '部门名称长度不能超过10个字符',
            trigger: 'blur'
        },
        {
            pattern: /^[\u4e00-\u9fa5a-zA-Z0-9_-]+$/, // 允许中文、字母、数字、下划线和短横线
            message: '不能包含特殊字符（除-_外）',
            trigger: 'blur'
        }
    ],
    parent_id: [
        {
            required: true,
            message: '请输入上级部门id',
            trigger: 'blur'
        },
        {
            type: 'number' as const,
            message: '上级部门id必须为数字',
            trigger: 'blur'
        }
    ],
    sort: [
        {
            required: true,
            message: '请输入菜单排序',
            trigger: 'blur'
        },
        {
            type: 'number' as const,
            message: '上级部门id必须为数字',
            trigger: 'blur'
        }
    ],
    status: [
        {
            required: true,
            message: '请选择状态',
            trigger: 'change'
        }
    ]
}

const handleSubmit = async () => {
    await formRef.value?.validate()
    if (mode.value == 'edit') {
        await requestGameManageInfo(systemManageApi.departmentUpdate, formData);
    } else {
        let { id, ...params } = formData;
        await requestGameManageInfo(systemManageApi.departmentSave, params);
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