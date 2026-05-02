<template>
    <div class="sendMessage" hegiht="100%">
        <div class="mr-4">
            <el-form ref="formRef" :model="formData" :label-position="labelPosition" label-width="auto"
                :rules='formRules' >
                <el-form-item label="消息标题" prop="title" class="w-[480px]">
                    <el-input  v-model="formData.title" placeholder="消息标题" clearable />
                </el-form-item>
                <el-form-item label="消息类型" prop="cron_type" class="w-[480px]">
                    <el-select  v-model="formData.msg_type">
                        <el-option label="普通信息" :value="1" />
                        <!-- <el-option label="赛事" :value="2" />
                        <el-option label="充值" :value="3" />
                        <el-option label="提款" :value="4" />
                        <el-option label="红利" :value="5" /> -->
                    </el-select>
                </el-form-item>
                <el-form-item label="消息内容" prop="content" class="flex justify-center w-[480px]" >
                    <el-input  v-model="formData.content" :autosize="{ minRows: 2, maxRows: 15 }"
                        type="textarea" placeholder="请输入内容  最多五百字" />
                </el-form-item>
                <el-form-item label="发送商户" prop="merchant_code" class="w-[480px]">
                    <el-select  v-model="formData.merchant_code" >
                        <el-option label="全部商户" value=" " />
                        <el-option v-for="option in arrayData" :key="option.merchant_code" :label="option.merchant_name"
                            :value="option.merchant_code" />
                    </el-select>
                    （选择全部商户，发送对象默认为全部玩家）
                </el-form-item>
                <el-form-item label="接受对象" v-if="formData.merchant_code !== ' '" prop="accept">
                    <el-input class="w-[480px]" v-model="formData.user_ids" :rows="6" type="textarea"
                        placeholder="不填信息默认发送对象为全体玩家，输入玩家ID发送到指定玩家，以逗号分隔" />
                </el-form-item>
                <el-button type="primary" @click="onSubmit" class="ml-[400px]"
                    v-perms="['activity:shortMessageManagement:add']">发送</el-button>
                <el-form-item label="发送状态" class="w-[480px] mt-3">
                    <el-tag :type="sendStatusType">{{ sendStatusText }}</el-tag>
                </el-form-item>
            </el-form>
        </div>
        <div class="ml-8">
            <el-text class="mx-1" size="large">模板:</el-text>
        </div>
        <div class="ml-8 ">
            <div class="mt-4 mt-[-2px]">
                <el-table ref="tableRef" :data="pager.lists" size="large">
                    <el-table-column label="邮件标题" prop="title" width="180" />
                    <el-table-column label="邮件内容" prop="content" width="380" />
                    <el-table-column label="操作" width="250" fixed="right" align="center">
                        <template #default="{ row }">
                            <el-button type="success" size="small" @click="handleSelect(row)">
                                选择模板
                            </el-button>
                        </template>
                    </el-table-column>
                </el-table>
            </div>
            <div class="flex mt-4 justify-end">
                <pagination v-model="pager" @change="getLists" />
            </div>
        </div>
    </div>
</template>

<script lang="ts" setup>
import { activityApi, requestGameManageInfo } from "@/api/activity";
import { gameManageApi, requestGameManageInfo as requestMerchantInfo } from "@/api/gameManage";
import { usePaging } from "@/hooks/usePaging";
import feedback from "@/utils/feedback";
import type { FormInstance, FormProps } from 'element-plus';
import { onMounted, reactive, ref } from 'vue';

const formRef = ref<FormInstance>();
const arrayData = ref<responseDataType[gameManageApi.fcMerchantFindPage][]>([])
const labelPosition = ref<FormProps['labelPosition']>('right')
const requsetType = ref<number>(0)
const sendStatusText = ref('未发送')
const sendStatusType = ref<'info' | 'success' | 'warning' | 'danger'>('info')

const formData = reactive<requsetDataType[activityApi.fcSiteMessageSave]>({
    title: "",//	标题
    content: "",//	内容
    msg_id_type: 1,//	消息 id 类型, 1: 人工全局消息，2:模板消息id
    msg_type: 1,//	消息类型 1 普通信息 2 赛事 3 充值 4提款 5 红利
    notify_type: 1,//	通知类型 1 全局消息 2 部分通知
    user_ids: "",//	user_id 多个用, 隔开
    merchant_code: " ",//	商户号
});

const formRules: any = reactive({
    title: [
        { required: true, message: '请输入消息标题', trigger: 'blur' }
    ],
    content: [
        { required: true, message: '请输入消息内容', trigger: 'blur' },
        { max: 500, message: '消息内容最多500字', trigger: 'blur' }
    ],
    msg_type: [
        { required: true, message: '请选择消息类型', trigger: 'change' }
    ]
})

const { pager, getLists } = usePaging({
    fetchFun: (data) => requestGameManageInfo(activityApi.mailTemplateFindPage, data),
    params: {}
});

const onSubmit = async () => {
    if (!formRef.value) return;
    await formRef.value.validate();
    try {
        sendStatusText.value = '发送中...'
        sendStatusType.value = 'warning'
        formData.notify_type = formData.user_ids ? 2 : 1
        const res: any = await requestGameManageInfo(activityApi.fcSiteMessageSave, formData)

        formData.title = "";
        formData.content = "";
        formData.msg_id_type = 1;
        formData.msg_type = 1;
        formData.notify_type = 1;
        formData.user_ids = "";
        formData.merchant_code = " ";

        sendStatusText.value = `发送成功${res?.msg ? `：${res.msg}` : ''}`
        sendStatusType.value = 'success'
        feedback.msgSuccess(res?.msg || '邮件发送成功')
    } catch (error: any) {
        sendStatusText.value = `发送失败${error?.msg ? `：${error.msg}` : ''}`
        sendStatusType.value = 'danger'
    }
}

const handleSelect = async (data: any) => {
    formData.title = data.title;
    formData.content = data.content;
};

const getFcMerchantLists = async () => {
    const res = await requestMerchantInfo(gameManageApi.fcMerchantFindPage, { current: 1, pageSize: 500 })
    arrayData.value = res?.data || []
}

// 定义组件名称
defineOptions({
    name: "SendMessage"
});

onMounted(async () => {
    getFcMerchantLists();
    getLists();
})
</script>