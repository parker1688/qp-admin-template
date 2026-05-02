<template>
    <div class='edit-popup'>
        <popup ref='popupRef' :title='popupTitle' :async='true' width='800px' @confirm='handleSubmit'
            @close='handleClose'>
            <el-card class="mb-[20px]">
                <el-form ref='formRef' :model='formData' :rules='formRules'>
                    <el-form-item label="字典类型" prop="dicts_type_code">
                        <el-select class="w-[280px]" disabled v-model="formData.dicts_type_code" placeholder="字典类型">
                            <el-option v-for="item in dictsList" :key="item.dicts_type_code" :label="item.dicts_type_code"
                                :value="item.dicts_type_code" />
                        </el-select>
                    </el-form-item>
                    <el-form-item label="字典标签" prop="dicts_tag">
                        <el-input class="w-[380px]" v-model="formData.dicts_tag" placeholder="请输入字典标签" clearable />
                    </el-form-item>
                    <el-form-item label="字典值" prop="dicts_value">
                        <el-input class="w-[380px]" v-model="formData.dicts_value" placeholder="请输入字典值" clearable />
                    </el-form-item>
                    <el-form-item label="备注" prop="remarks">
                        <el-input class="w-[380px]" v-model="formData.remarks" placeholder="请输入备注" clearable />
                    </el-form-item>
                    <el-form-item label="状态" prop="status">
                        <el-select class="w-[280px]" v-model="formData.status">
                            <el-option label="禁用" :value="2" />
                            <el-option label="启用" :value="1" />
                        </el-select>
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
const dictsList = ref<responseDataType[systemManageApi.dictsFindPage][]>([])
const popupTitle = computed(() => {
    return mode.value == 'edit' ? '修改字典类型' : '新建字典类型'
})
const formData = reactive<requsetDataType[systemManageApi.dictsDetailUpdate]>({
    id: "",//	用户名
    dicts_type_code: "",//	字典Code码
    dicts_tag: "",//	字典标签
    dicts_value: "",//	字典值
    status: 1,//	状态 0禁用 1启用
    remarks: "",//	备注
})

const formRules: any = reactive({
    dicts_tag: [
        { required: true, message: '字典标签不能为空', trigger: 'blur' },
        { min: 1, max: 50, message: '字典标签长度应在1到50个字符之间', trigger: 'blur' }
    ],
    dicts_value: [
        { required: true, message: '字典值不能为空', trigger: 'blur' },
        { min: 1, max: 50, message: '字典值长度应在1到50个字符之间', trigger: 'blur' }
    ],
    status: [
        { required: true, message: '状态不能为空', trigger: 'change' },
        { type: 'number', validator: (rule:any, value:number) => {
            if (![1, 2].includes(value)) {
                return new Error('状态必须为1或2');
            }
            return true;
        }, trigger: 'change' }
    ],
    remarks: [
        { max: 200, message: '备注长度不能超过200个字符', trigger: 'blur' }
    ]
})

const handleSubmit = async () => {
    await formRef.value?.validate()
    if (mode.value == 'edit') {
        await requestGameManageInfo(systemManageApi.dictsDetailUpdate, formData);
    } else {
        let { id, ...params } = formData;
        await requestGameManageInfo(systemManageApi.dictsDetailSave, params);
    }
    popupRef.value?.close()
    feedback.msgSuccess('操作成功')
    emit('success')
}

const open = (type: string, code: string) => {
    mode.value = type
    popupRef.value?.open()
    console.log(code);
    formData.dicts_type_code = code;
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

const getListInfo = async () => {
    requestGameManageInfo(systemManageApi.dictsFindPage, { current: 1, pageSize: 100, dicts_name: "", dicts_type_code: "" }).then((res) => {
        dictsList.value = res.data;
    })
}

defineExpose({
    open,
    setFormData
})

onMounted(() => {
    getListInfo();
})


</script>