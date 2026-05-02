<template>
    <div class='edit-popup'>
        <popup ref='popupRef' :title='popupTitle' :async='true' width='600px' @confirm='handleSubmit'
            @close='handleClose'>
            <el-form ref='formRef' :model='formData' label-width="auto" :rules='formRules'>
                <!-- <el-form-item label="场馆名" prop="merchant_code">
                    <el-select class="w-[280px]" disabled placeholder="商馆选择" v-model="formData">
                        <el-option v-for="item in fcMerchantLists" :key="item.merchant_code" :label="item.merchant_name"
                            :value="item.merchant_code" />
                    </el-select>
                </el-form-item> -->
                <el-form-item label="交易类型名称" prop="title">
                    <el-input v-model='title' disabled class="w-[380px]" placeholder='请输入活动名称' clearable />
                </el-form-item>
                <el-form-item label="交易类型ID" prop="bonus_type">
                    <el-input v-model='formData.bonus_type' disabled class="w-[380px]" placeholder='请输入活动名称' clearable />
                </el-form-item>
                <el-form-item label="福利倍数" prop="flow_multiple">
                    <el-input class="w-[280px]" v-model.number="formData.flow_multiple" />
                </el-form-item>
            </el-form>
        </popup>
    </div>
</template>

<script lang='ts' setup>
import { activityApi, requestGameManageInfo } from "@/api/activity";
import * as gameManage from "@/api/gameManage";
import Popup from '@/components/popup/index.vue';
import feedback from "@/utils/feedback";
import type { FormInstance } from 'element-plus';
const emit = defineEmits(['success', 'close'])
const formRef = shallowRef<FormInstance>()
const popupRef = shallowRef<InstanceType<typeof Popup>>()
const mode = ref('add')
const title = ref('')
const fcMerchantLists = ref<responseDataType[gameManage.gameManageApi.fcMerchantFindPage][]>([]);
const seachLists = ref<responseDataType[activityApi.fcWelfareManageFindPage][]>([]);

const popupTitle = computed(() => {
    return mode.value == 'edit' ? '编辑福利' : '添加福利'
})

const formData = reactive<requsetDataType[activityApi.fcWelfareManageUpdateFlowMultiple]>({
    id: "",//	id
    bonus_type: "",//	交易类型标志, cj1 - 6: 彩金活动1 - 6，cz1 - 6: 充值活动1 - 6
    flow_multiple: 1,
})

const formRules: any = reactive({
    bonus_type: [
        { required: true, message: '交易类型ID不能为空', trigger: 'blur' }
    ],
    flow_multiple: [
        { required: true, message: '福利倍数不能为空', trigger: 'blur' },
        { type: 'number', min: 0, message: '福利倍数必须为非负数', trigger: 'blur' }
    ]
});
const handleSubmit = async () => {
    await formRef.value?.validate()
    await requestGameManageInfo(activityApi.fcWelfareManageUpdateFlowMultiple, formData);
    popupRef.value?.close()
    feedback.msgSuccess('操作成功')
    emit('success')
}

const open = (type = 'add', lists: any[]) => {
    mode.value = type;
    seachLists.value = lists;
    console.log(seachLists.value);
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
    title.value = seachLists.value.find(item => item.bonus_type == formData.bonus_type)?.title ?? '';
}

const getfcMerchantLists = async () => {
    await gameManage.requestGameManageInfo(gameManage.gameManageApi.fcMerchantFindPage, {}).then((res) => {
        fcMerchantLists.value = res.data;
    });
}

defineExpose({
    open,
    setFormData
})

onMounted(() => {
    // getfcMerchantLists();
});
</script>
