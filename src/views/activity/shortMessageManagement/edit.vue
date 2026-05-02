<template>
    <div class='edit-popup'>
        <popup ref='popupRef' :title='popupTitle' :async='true' width='500px' @confirm='handleSubmit'
            @close='handleClose'>
            <el-form ref='formRef' :model='formData' label-width="auto" :rules='formRules'>
                <!-- <el-form-item label="类型标识" prop="notify_flag">
                    <el-select class="w-[280px]" v-model="formData.notify_flag">
                        <el-option label="充值成功" value="depositSuccess" />
                        <el-option label="提现成功" value="WithdrawSuccess" />
                        <el-option label="提现失败" value="WithdrawFail" />
                    </el-select>
                </el-form-item> -->
                <el-form-item label="模板标题" prop="title">
                    <el-input v-model="formData.title" class="w-[280px]" />
                </el-form-item>
                <el-form-item label="模板内容" prop="template_content">
                    <el-input class="w-[480px]" v-model="formData.content" :autosize="{ minRows: 2, maxRows: 15 }" type="textarea"
                    placeholder="请输入内容  最多五百字" />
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
const emit = defineEmits(['success', 'close'])
const formRef = shallowRef<FormInstance>()
const popupRef = shallowRef<InstanceType<typeof Popup>>()
const mode = ref('add')

const popupTitle = computed(() => {
    return mode.value == 'edit' ? '编辑模板' : '添加模板'
})

const formData = reactive<requsetDataType[activityApi.mailTemplateUpdate]>({
    id: "",//	id
    title: "",//	标题
    content: "",//	模板内容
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
        await requestGameManageInfo(activityApi.mailTemplateUpdate, formData);
    } else {
        let { id, ...params } = formData;
        await requestGameManageInfo(activityApi.mailTemplateSave, params);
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

const gameTypeMap: { [key: string]: string } = {
    "chess": '棋牌',
    "elecgame": '电游',
    "live": '真人',
    "sport": '体育',
    "esport": '电竞',
    "lottery": '彩票',
    "fish": '捕鱼',
};

const gameTypeMapKey: { [key: string]: string } = {
    "棋牌": 'chess',
    "电游": 'elecgame',
    "真人": 'live',
    "体育": 'sport',
    "电竞": 'esport',
    "彩票": 'lottery',
    "捕鱼": 'fish',
};

defineExpose({
    open,
    setFormData
})

onMounted(() => {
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