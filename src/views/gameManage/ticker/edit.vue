<template>
    <div class='edit-popup'>
        <popup ref='popupRef' :title='popupTitle' :async='true' width='900px' @confirm='handleSubmit'
            @close='handleClose'>
            <el-form ref='formRef' :model='formData' label-width="auto" :rules='formRules'>
                <el-row>
                    <el-col :span="8">
                        <el-form-item label="状态" prop="status">
                            <el-select class="w-[200px]" v-model="formData.status">
                                <el-option label="启用" :value="1" />
                                <el-option label="关闭" :value="2" />
                            </el-select>
                        </el-form-item>
                    </el-col>
                    <el-col :span="8">
                        <el-form-item label="商户名称" prop="merchant_code">
                            <el-select class="w-[200px]" placeholder="商户选择" v-model="formData.merchant_code">
                                <el-option v-for="item in fcMerchantLists" :key="item.id" :label="item.merchant_name"
                                    :value="item.merchant_code" />
                            </el-select>
                        </el-form-item>
                    </el-col>
                    <el-col :span="8">
                        <el-form-item label="跑马灯频率" prop="frequency">
                            <el-input class="w-[200px]" v-model.number="formData.frequency" />
                            <template #suffix>
                                s
                            </template>
                        </el-form-item>
                    </el-col>
                </el-row>
                <el-form-item label="消息内容" prop="content">
                    <el-input class="w-[500px]" type="textarea" maxlength="200" show-word-limit
                        v-model="formData.content" :autosize="{ minRows: 8 }" />
                </el-form-item>
            </el-form>
        </popup>
    </div>
</template>

<script lang='ts' setup>
import { gameManageApi, requestGameManageInfo } from "@/api/gameManage"
import Popup from '@/components/popup/index.vue'
import useUserStore from "@/stores/modules/user"
import feedback from '@/utils/feedback'
import type { FormInstance, FormRules } from 'element-plus'
const emit = defineEmits(['success', 'close'])
const formRef = shallowRef<FormInstance>()
const popupRef = shallowRef<InstanceType<typeof Popup>>()
const mode = ref('add')
const fcMerchantLists = computed(() => (useUserStore() as any).merchantLists)

const popupTitle = computed(() => {
    return mode.value == 'edit' ? '编辑跑马灯' : '添加跑马灯'
})

const formData = reactive<requsetDataType[gameManageApi.fcSiteNotifyMarqueeUpdate]>({
    id: "",
    merchant_code: "",//	包网商户code
    status: 1,//	状态 1:开启 2: 关闭
    frequency: 5,//	频率 单位（秒）
    content: "",//	内容
})

const formRules: FormRules = {
    status: [
        { required: true, message: '请选择状态', trigger: 'change' }
    ],
    merchant_code: [
        { required: true, message: '请选择商户名称', trigger: 'change' }
    ],
    frequency: [
        { required: true, message: '请输入跑马灯频率', trigger: 'blur' },
        {
            validator: (rule: any, value: any, callback: any) => {
                if (!/^\d+$/.test(value)) {
                    callback(new Error('频率必须为数字'));
                } else if (Number(value) < 1) {
                    callback(new Error('频率必须大于0'));
                } else if (Number(value) > 5) {
                    callback(new Error('频率必须小于或等于5'));
                } else {
                    callback();
                }
            },
            trigger: 'blur'
        }
    ],
    content: [
        { required: true, message: '请输入消息内容', trigger: 'blur' },
        { min: 1, max: 30, message: '消息内容长度必须在1到30个字符之间', trigger: 'blur' }
    ]
}

const handleSubmit = async () => {
    await formRef.value?.validate()
    if (mode.value == 'edit') {
        await requestGameManageInfo(gameManageApi.fcSiteNotifyMarqueeUpdate, formData);
    } else {
        let { id, ...params } = formData;
        await requestGameManageInfo(gameManageApi.fcSiteNotifyMarqueeSave, params);
    }
    popupRef.value?.close()
    feedback.msgSuccess('操作成功')
    emit('success')
}


const open = (type = 'add') => {
    mode.value = type
    console.log(type)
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