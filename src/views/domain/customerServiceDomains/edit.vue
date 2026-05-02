<template>
    <div class='edit-popup'>
        <popup ref='popupRef' :title='popupTitle' :async='true' width='500px' @confirm='handleSubmit'
            @close='handleClose'>
            <el-form ref='formRef' :model='formData' label-width="auto" :rules='formRules'>
                <el-form-item label="名称" prop="name" class="w-[380px]">
                    <el-input v-model='formData.name' placeholder="请输入名称" clearable />
                </el-form-item>
                <el-form-item label="商户名称" class="w-[380px]">
                    <el-select class="w-[380px]" v-model="formData.merchant_code" @change="handleChange"
                        placeholder="商户名称">
                        <el-option v-for="option in fcMerchantList" :key="option.merchant_code"
                            :label="option.merchant_name" :value="option.merchant_code" />
                    </el-select>
                </el-form-item>
                <el-form-item label="网址" prop="link" class="w-[380px]">
                    <el-input v-model='formData.link' placeholder="请输入名称" clearable />
                </el-form-item>
                <el-form-item label="状态" prop="status">
                    <el-switch class="ml-2" inline-prompt
                        style="--el-switch-on-color: #13ce66; --el-switch-off-color: #ff4949" active-text="启用"
                        inactive-text="禁用" :active-value="1" :inactive-value="2" v-model="formData.status" />
                </el-form-item>
            </el-form>
        </popup>
    </div>
</template>
<script lang='ts' setup>
import { domainApi, requestGameManageInfo } from "@/api/domain";
import * as gameManage from "@/api/gameManage";
import Popup from '@/components/popup/index.vue';
import feedback from '@/utils/feedback';
import type { FormInstance } from 'element-plus';
const emit = defineEmits(['success', 'close'])
const formRef = shallowRef<FormInstance>()
const popupRef = shallowRef<InstanceType<typeof Popup>>()
const mode = ref('add')
const fcMerchantList = ref<responseDataType[gameManage.gameManageApi.fcMerchantFindPage][]>([]);

const popupTitle = computed(() => {
    return mode.value == 'edit' ? '编辑客服域名' : '新增客服域名'
})

const formData = reactive<requsetDataType[domainApi.fcCustomerLinkUpdate]>({
    id: "",//	id
    link: "",//	网址
    status: 1,//	状态：1正常 2禁止
    merchant_code: "",//	商户code
    merchant_name: "",//	商户名称
    name: "",//	名字
});

const handleSubmit = async () => {
    await formRef.value?.validate()
    if (mode.value == 'edit') {
        await requestGameManageInfo(domainApi.fcCustomerLinkUpdate, formData);
    } else {
        const { id, ...restData } = formData;
        await requestGameManageInfo(domainApi.fcCustomerLinkSave, restData);
    }
    feedback.msgSuccess('操作成功');
    popupRef.value?.close();
    emit('success')
}

const open = (type: string, lists: any[]) => {
    mode.value = type
    fcMerchantList.value = lists;
    popupRef.value?.open()
}

const handleChange = (value: string) => {
    const selected = fcMerchantList.value.find(item => item.merchant_code === value)
    if (selected) {
        formData.merchant_code = selected.merchant_code
        formData.merchant_name = selected.merchant_name
    }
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
    name: [
        { required: true, message: '名称不能为空', trigger: 'blur' },
        { max: 50, message: '名称长度不能超过50个字符', trigger: 'blur' }
    ],
    link: [
        { required: true, message: '网址不能为空', trigger: 'blur' },
        {
            validator: (rule: any, value: string, callback: Function) => {
                // 修改后的正则表达式，支持带端口号的IP地址和完整路径
                const urlPattern = /^(https?:\/\/)?(([a-zA-Z0-9-]+\.)+[a-zA-Z]{2,}|(\d{1,3}\.){3}\d{1,3})(:\d+)?(\/[^\s]*)?$/;
                if (!urlPattern.test(value)) {
                    callback(new Error('请输入有效的URL地址，支持IP地址、端口号和路径（如：https://20.255.216.206:8115/path）'));
                } else {
                    callback();
                }
            },
            trigger: 'blur'
        }
    ],
    status: [
        { required: true, message: '状态不能为空', trigger: 'change' }
    ],
    merchant_code: [
        { required: true, message: '商户名称不能为空', trigger: 'change' }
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