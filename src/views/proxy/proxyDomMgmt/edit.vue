<template>
    <div class='edit-popup'>
        <popup ref='popupRef' :title='popupTitle' :async='true' width='500px' @confirm='handleSubmit'
            @close='handleClose'>
            <el-form ref='formRef' :model='formData' label-width="auto" :rules='formRules'>
                <el-form-item label="类型" prop="type" class="w-[280px]">
                    <el-select v-model="formData.type" placeholder="类型">
                        <el-option label="官网" :value="1" />
                        <el-option label="推广" :value="2" />
                    </el-select>
                </el-form-item>
                <el-form-item label='商户名' prop="merchant_code">
                    <el-select placeholder="商户名" class="w-[600px]" v-model="formData.merchant_code"
                        @change="getGroupList">
                        <el-option v-for="item in fcMerchantLists" :key="item.merchant_code" :label="item.merchant_name"
                            :value="item.merchant_code" />
                    </el-select>
                </el-form-item>
                <el-form-item label="代理ID" v-if="formData.type == 1" prop="agent_id">
                    <el-input placeholder="请输入代理ID" class="w-[600px]" disabled v-model="formData.agent_id" />
                </el-form-item>
                <el-form-item v-if="formData.type == 2" label="推广ID" prop="invite_code">
                    <el-select placeholder="推广ID" class="w-[600px]" v-model="formData.invite_code">
                        <el-option v-for="item in groupIDLists" :key="item.invite_code" :label="item.invite_code"
                            :value="item.invite_code" />
                    </el-select>
                </el-form-item>
                <el-form-item label="客服地址" prop="customer_link">
                    <el-input v-model="formData.customer_link" disabled class="w-[280px]" />
                </el-form-item>
                <el-form-item label="代理专属域名" prop="domain">
                    <el-input-tag v-model="formData.domain" class="w-[600px]"
                        placeholder="按Enter回车键添加输入内容为标签"></el-input-tag>
                </el-form-item>
                <el-form-item label="域名短码" prop="short_link">
                    <el-input v-model="formData.short_link" class="w-[280px]" />
                </el-form-item>
                <el-form-item label="跳转后域名" prop="jump_link">
                    <el-input-tag v-model="formData.jump_link" class="w-[600px]"
                        placeholder="按Enter回车键添加输入内容为标签"></el-input-tag>
                </el-form-item>
                <el-form-item label="状态" prop="status">
                    <el-switch class="ml-2" inline-prompt
                        style="--el-switch-on-color: #13ce66; --el-switch-off-color: #ff4949" active-text="启用"
                        inactive-text="禁用" :active-value="1" :inactive-value="2" v-model.number="formData.status" />
                </el-form-item>
                <el-form-item v-if="formData.type == 1" label="安卓下载地址" prop="android_link">
                    <el-input v-model="formData.android_link" class="w-[280px]" />
                </el-form-item>
                <el-form-item v-if="formData.type == 1" label="安卓备用下载地址" prop="android_link2">
                    <el-input v-model="formData.android_link2" class="w-[280px]" />
                </el-form-item>
                <el-form-item v-if="formData.type == 1" label="IOS下载地址" prop="ios_link">
                    <el-input v-model="formData.ios_link" class="w-[280px]" />
                </el-form-item>
                <el-form-item v-if="formData.type == 1" label="IOS备用下载地址" prop="ios_link2">
                    <el-input v-model="formData.ios_link2" class="w-[280px]" />
                </el-form-item>
            </el-form>
        </popup>
    </div>
</template>

<script lang='ts' setup>
import Popup from '@/components/popup/index.vue';
import feedback from '@/utils/feedback';
import type { FormInstance } from 'element-plus';
import * as proxy from "@/api/proxy";
import { proxyApi, requestGameManageInfo } from "@/api/proxy";
import useUserStore from "@/stores/modules/user";

const fcMerchantLists = computed(() => (useUserStore() as any).merchantLists)
const groupIDLists = ref<responseDataType[proxy.proxyApi.fcAgentFindPage][]>([])
const emit = defineEmits(['success', 'close'])
const formRef = shallowRef<FormInstance>()
const popupRef = shallowRef<InstanceType<typeof Popup>>()
const mode = ref('add')
const H5LinkList = ref<string[]>()
const H5JumpLinkList = ref<string[]>()

const popupTitle = computed(() => {
    return mode.value == 'edit' ? '编辑代理域名' : '添加代理域名'
})

const formData = reactive<requsetDataType[proxyApi.fcAgentDomainUpdate]>({
    id: "",
    agent_id: "",
    invite_code: NaN,
    status: 1,
    domain: [],
    short_link: "",
    jump_link: [],
    type: undefined,
    customer_link: "",
    ios_link: "",
    android_link: "",
    banner_img: "",
    logo_img: "",
    merchant_code: "",
    android_link2: "",
    ios_link2: "",
})

const formRules: any = reactive({
    merchant_code: [
        { required: true, message: '商户名不能为空', trigger: 'change' }
    ],
    invite_code: [
        { required: true, message: '推广ID不能为空', trigger: 'blur' },
        { type: 'number', min: 10000, max: 99999, message: '状态必须为数字不能小于10000，不能大于99999', trigger: 'blur' }
    ],
    short_link: [
        { required: true, message: '域名短码不能为空', trigger: 'blur' },
        { max: 50, message: '域名短码长度不能超过50个字符', trigger: 'blur' }
    ],
    status: [
        { required: true, message: '状态不能为空', trigger: 'change' },
        { type: 'number', message: '状态必须为数字', trigger: 'change' }
    ],
});

const handleSubmit = async () => {
    await formRef.value?.validate()
    if (H5LinkList.value?.length != H5JumpLinkList.value?.length) {
        feedback.msgError('长度不对应！')
        return
    }

    const param = {
        ...formData,
        domain: formData.domain?.join(",") || "",
        jump_link: formData.jump_link?.join(",") || "",
    }

    if (mode.value == 'edit') {
        await requestGameManageInfo(proxyApi.fcAgentDomainUpdate, param)
    } else {
        if (formData.type == 1) formData.invite_code = +formData.agent_id;
        const { id, ...params } = formData;
        params.domain = formData.domain?.join(",") || ""
        params.jump_link = formData.jump_link?.join(",") || ""
        await requestGameManageInfo(proxyApi.fcAgentDomainSave, params)
    }

    popupRef.value?.close()
    feedback.msgSuccess('操作成功')
    emit('success')
}

const open = (type = 'add') => {
    mode.value = type
    popupRef.value?.open()
}

const handleClose = () => {
    emit('close')
}

const getGroupList = async (selectedValue: string) => {
    if (!formData.type) return

    await proxy.requestGameManageInfo(proxyApi.fcAgentDomainTypeOptions, { current: 1, pageSize: 100, type: formData.type, merchant_code: formData.merchant_code }).then((res: any) => {
        formData.agent_id = String(res.data[0].id);
        formData.customer_link = String(res.data[0].customer_link);
        formData.short_link = String(res.data[0].short_link);
        formData.jump_link = res.data[0].jump_link.split(",") || []
        formData.domain = res.data[0].domain.split(",") || []
    });

    await proxy.requestGameManageInfo(proxy.proxyApi.fcAgentFindPage, { current: 1, pageSize: 100, merchant_code: selectedValue }).then((res) => {
        groupIDLists.value = res.data;
    });
}

const setFormData = (data: any) => {
    for (const key in formData) {
        if (data[key] != null && data[key] != undefined) {
            // @ts-ignore
            formData[key] = data[key]
        }
    }
    formData.domain = data.domain.split(",");
    formData.jump_link = data.jump_link.split(",");
}

defineExpose({
    open,
    setFormData
})
</script>
