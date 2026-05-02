<template>
    <div class='edit-popup'>
        <popup ref='popupRef' :title='popupTitle' :async='true' width='530px' @confirm='handleSubmit'
            @close='handleClose'>
            <el-form ref='formRef' :model='formData' label-width="auto" :rules='formRules'>
                <el-form-item label="商户名称" class="w-[380px]" prop="merchant_code">
                    <el-select v-model="formData.merchant_code" @change="handleChange" placeholder="商户选择"
                        class="w-[380px]">
                        <el-option v-for="item in fcMerchantLists" :key="item.merchant_code" :label="item.merchant_name"
                            :value="item.merchant_code" />
                    </el-select>
                </el-form-item>
                <el-form-item class="w-[380px]" label="别名" prop="alias">
                    <el-input v-model='formData.alias' placeholder="别名" clearable />
                </el-form-item>
                <el-form-item class="w-[380px]" label="网址" prop="link">
                    <el-input v-model='formData.link' placeholder="网址" clearable />
                </el-form-item>
                <el-form-item label="LOGO" prop="logo_img">
                    <upload @change="handleUploadChange" v-model="formData.logo_img" type="image" :limit="1"
                        :showProgress="false" :multiple="false" />
                </el-form-item>
                <el-form-item label="banner" prop="banner_img">
                    <upload @change="handleUploadBannerChange" v-model="formData.banner_img" type="image" :limit="1"
                        :showProgress="false" :multiple="false" />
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
import type { FormInstance, FormRules } from 'element-plus';

const emit = defineEmits(['success', 'close'])
const formRef = shallowRef<FormInstance>()
const popupRef = shallowRef<InstanceType<typeof Popup>>()
const mode = ref('add')
const popupTitle = computed(() => {
    return mode.value == 'edit' ? '编辑商户域名' : '新增商户域名'
})

const formData = reactive<requsetDataType[domainApi.fcMerchantLinkUpdate]>({
    id: "",//	id
    alias: "",//	别名
    link: "",//	网址
    merchant_code: "",//	商户code
    merchant_name: "",//	商户名称
    logo_img: "",
    banner_img: ""//	banner图片
});

const fcMerchantLists = ref<responseDataType[gameManage.gameManageApi.fcMerchantFindPage][]>([]);
const handleSubmit = async () => {
    await formRef.value?.validate()
    if (mode.value == 'edit') {
        await requestGameManageInfo(domainApi.fcMerchantLinkUpdate, formData);
    } else {
        const { id, ...restData } = formData;
        await requestGameManageInfo(domainApi.fcMerchantLinkSave, restData);
    }
    feedback.msgSuccess('操作成功');
    popupRef.value?.close();
    emit('success')
}

const open = (type: string, lists: any[]) => {
    mode.value = type;
    fcMerchantLists.value = lists;
    popupRef.value?.open()
}

const handleUploadChange = (url: string) => {
    formData.logo_img = url || "";
}
const handleUploadBannerChange = (url: string) => {
    formData.banner_img = url || "";
}
const handleChange = (value: string) => {
    const selected = fcMerchantLists.value.find(item => item.merchant_code === value)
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

const formRules: FormRules = {
    alias: [
        { required: true, message: '别名不能为空', trigger: 'blur' },
        { max: 50, message: '别名长度不能超过50个字符', trigger: 'blur' }
    ],
    link: [
        { required: true, message: '网址不能为空', trigger: 'blur' },
        {
            validator: (rule: any, value: string, callback: Function) => {
                const urlPattern = /^(https?:\/\/)?([a-zA-Z0-9-]+\.)+[a-zA-Z]{2,}(\/.*)?$|^[0-9]+\.[a-zA-Z]{2,}$/;
                if (!urlPattern.test(value)) {
                    callback(new Error('请输入有效的URL地址，支持短域名或纯数字域名'));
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
};

const handleClose = () => {
    emit('close')
}

defineExpose({
    open,
    setFormData
})
</script>