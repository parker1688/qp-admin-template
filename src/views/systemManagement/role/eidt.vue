<template>
    <div class='edit-popup'>
        <popup ref='popupRef' :title='popupTitle' :async='true' width='500px' @confirm='handleSubmit'
            @close='handleClose'>
            <el-form ref='formRef' label-width="auto" :model='formData' :rules='formRules'>
                <el-form-item label="用户名称" prop="role_name">
                    <el-input class="w-[380px]" v-model="formData.role_name" placeholder="请输入名称" clearable />
                </el-form-item>
                <el-form-item label="排序" prop="sort">
                    <el-input class="w-[380px]" v-model.number="formData.sort" placeholder="请输入排序" clearable />
                </el-form-item>
                <el-form-item label="备注" prop="remarks">
                    <el-input class="w-[380px]" v-model="formData.remarks" placeholder="请输入备注" clearable />
                </el-form-item>
                <el-form-item label="状态" prop="status">
                    <el-select class="w-[380px]" v-model="formData.status">
                        <el-option label="启用" :value="1" />
                        <el-option label="停用" :value="0" />
                    </el-select>
                </el-form-item>
            </el-form>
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
    return mode.value == 'edit' ? '修改角色' : '新建角色'
})
const formData = reactive<requsetDataType[systemManageApi.roleUpdate]>({
    id: "",
    role_name: '',
    meus_ids: '',
    remarks: '',
    sort: 0,
    status: 0
})

const formRules: FormRules = {
    role_name: [
        {
            required: true,
            message: '请输入用户名称',
            trigger: 'blur'
        },
        {
            pattern: /^[a-zA-Z0-9\u4e00-\u9fa5]+$/,
            message: '名称不能包含特殊字符',
            trigger: 'blur'
        }
    ],
    sort: [
        {
            required: true,
            message: '请输入排序',
            trigger: 'blur'
        },
        {
            pattern: /^\d+$/,
            message: '排序必须为数字',
            trigger: 'blur'
        }
    ],
    remarks: [
        {
            required: false,
            message: '请输入备注',
            trigger: 'blur'
        },
        {
            pattern: /^[a-zA-Z0-9\u4e00-\u9fa5]+$/,
            message: '备注不能包含特殊字符',
            trigger: ['blur']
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
    let data;
    if (mode.value == 'edit') {
        data = await requestGameManageInfo(systemManageApi.roleUpdate, formData);
    } else {
        let { id, ...params } = formData;
        data = await requestGameManageInfo(systemManageApi.roleSave, params);
    }
    popupRef.value?.close()
    feedback.msgSuccess(data.msg || '操作成功');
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
