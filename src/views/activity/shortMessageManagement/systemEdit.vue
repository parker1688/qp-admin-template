<template>
    <div class='edit-popup'>
        <popup ref='popupRef' :title='popupTitle' :async='true' width='800px' @confirm='handleSubmit'
            @close='handleClose'>
            <el-form ref='formRef' :model='formData' label-width="auto" :rules='formRules'>
                <el-form-item label="商户名称" prop="merchant_name" class="w-[280px]">
                    <el-select placeholder="商户选择" v-model="formData.merchant_code">
                        <el-option v-for="item in fcMerchantLists" :key="item.id" :label="item.merchant_name"
                            :value="item.merchant_code" />
                    </el-select>
                </el-form-item>
                <el-form-item label="消息类型" prop="type" class="w-[280px]">
                    <el-select v-model="formData.type">
                        <el-option label="全部类型" :value="-1" />
                        <el-option label="首次登录" :value="1" />
                        <el-option label="充值成功" :value="2" />
                        <el-option label="提款失败" :value="3" />
                        <el-option label="提款成功" :value="4" />
                    </el-select>
                </el-form-item>
                <el-form-item label="状态" prop="status">
                    <el-switch v-model="formData.status" inline-prompt
                        style="--el-switch-on-color: #13ce66; --el-switch-off-color: #ff4949" active-text="开启"
                        inactive-text="关闭" :active-value="1" :inactive-value="0" />
                </el-form-item>
                <el-form-item label="是否弹窗" prop="is_popup">
                    <el-switch v-model="formData.is_popup" inline-prompt
                        style="--el-switch-on-color: #13ce66; --el-switch-off-color: #ff4949" active-text="开启"
                        inactive-text="关闭" :active-value="1" :inactive-value="0" />
                </el-form-item>
                <el-form-item label="是否保留" prop="is_keep">
                    <el-switch v-model="formData.is_keep" inline-prompt
                        style="--el-switch-on-color: #13ce66; --el-switch-off-color: #ff4949" active-text="开启"
                        inactive-text="关闭" :active-value="1" :inactive-value="0" />
                </el-form-item>
                <el-form-item label="发送玩家ID" prop="user_ids">
                    <el-input v-model="formData.user_ids" placeholder="请输入玩家ID，逗号分隔，不输入默认全部玩家" class="w-[480px]" />
                </el-form-item>
                <el-form-item label="标题" prop="title">
                    <el-input v-model="formData.title" placeholder="请输入标题" class="w-[480px]" />
                </el-form-item>
                <el-form-item label="内容" prop="content">
                    <el-input class="w-[480px]" v-model="formData.content" :autosize="{ minRows: 5, maxRows: 15 }"
                        type="textarea" placeholder="请输入内容  最多五百字" />
                </el-form-item>
            </el-form>
        </popup>
    </div>
</template>

<script lang='ts' setup>
import type { FormInstance } from 'element-plus'
import Popup from '@/components/popup/index.vue'
import feedback from '@/utils/feedback'
import { requestGameManageInfo, activityApi } from "@/api/activity";
import { gameManageApi, requestGameManageInfo as requestMerchantInfo } from '@/api/gameManage'
const fcMerchantLists = ref<responseDataType[gameManageApi.fcMerchantFindPage][]>([])
const emit = defineEmits(['success', 'close'])
const formRef = shallowRef<FormInstance>()
const popupRef = shallowRef<InstanceType<typeof Popup>>()
const mode = ref('add')

const popupTitle = computed(() => {
    return mode.value == 'edit' ? '编辑系统消息' : '添加系统消息'
})

const formData = reactive<requsetDataType[activityApi.fcSiteMessageSystemUpdate]>({
    id: "",
    merchant_code: "",//	商户code
    user_ids: "",//	用户id组（逗号分隔）
    type: -1,//	类型（1 首次登录; 2 充值成功; 3 提款失败; 4 提款成功）
    title: "",//	标题
    content: "",//	内容
    is_popup: "",//	是否弹窗（0 否；1 是）
    is_keep: "",//	是否保留（0 否；1 是）
    status: "",//	状态（0 关闭；1 开启）
})

const formRules: any = reactive({
    title: [
        { required: true, message: '请输入标题', trigger: 'blur' }
    ],
    content: [
        { required: true, message: '请输入短消息内容', trigger: 'blur' },
        { max: 500, message: '短消息内容最多500字', trigger: 'blur' }
    ]
})
const handleSubmit = async () => {
    await formRef.value?.validate()
    if (mode.value == 'edit') {
        await requestGameManageInfo(activityApi.fcSiteMessageSystemUpdate, formData);
    } else {
        let { id, ...params } = formData;
        await requestGameManageInfo(activityApi.fcSiteMessageSystemSave, params);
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

const setFormData = (data: any) => {
    for (const key in formData) {
        if (data[key] != null && data[key] != undefined) {
            //@ts-ignore
            formData[key] = data[key]
        }
    }
}

const getFcMerchantLists = async () => {
    const res = await requestMerchantInfo(gameManageApi.fcMerchantFindPage, { current: 1, pageSize: 500 })
    fcMerchantLists.value = res?.data || []
}

defineExpose({
    open,
    setFormData
})

onMounted(() => {
    getFcMerchantLists()
});
</script>

<style scoped>
/* 添加自定义样式 */
.custom-upload {
    border: 2px dashed #409EFF;
    border-radius: 8px;
    padding: 10px;
}
</style>