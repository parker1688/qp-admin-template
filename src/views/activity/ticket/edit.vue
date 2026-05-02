<template>
    <div class='edit-popup'>
        <popup ref='popupRef' :title='popupTitle' :async='true' width='500px' @confirm='handleSubmit'
            @close='handleClose'>
            <el-form ref='formRef' :model='formData' label-width="auto" :rules='formRules'>
                <el-form-item label="玩家ID" prop="user_id">
                    <el-input class="w-[280px]" v-model="formData.user_id"
                        @input="getNameWithMerchant(formData.user_id)" />
                </el-form-item>
                <el-form-item label="商户名称" prop="merchant_name">
                    <el-input class="w-[280px]" :disabled="true" v-model="merchant_name" />
                </el-form-item>
                <el-form-item label="工单类型" prop="bonus_type">
                    <el-select class="w-[280px]" v-model="formData.bonus_type" @change="handleChange">
                        <el-option v-for="item in flagLists" :key="item.bonus_type" :label="item.title"
                            :value="item.bonus_type" />
                    </el-select>
                </el-form-item>
                <el-form-item label="流水倍数" prop="flow_multiple">
                    <el-input class="w-[280px]" disabled v-model.number="formData.flow_multiple" />
                </el-form-item>
                <el-form-item label="金额" prop="amount">
                    <el-input class="w-[280px]" v-model.number="formData.amount" />
                </el-form-item>
                <el-form-item label="备注" prop="remark">
                    <el-input class="w-[280px]" v-model="formData.remark" />
                </el-form-item>
            </el-form>
        </popup>
    </div>
</template>

<script lang='ts' setup>
import { activityApi, requestGameManageInfo } from "@/api/activity"
import * as gameManage from "@/api/gameManage"
import Popup from '@/components/popup/index.vue'
import feedback from '@/utils/feedback'
import type { FormInstance } from 'element-plus'
const emit = defineEmits(['success', 'close'])
const formRef = shallowRef<FormInstance>()
const popupRef = shallowRef<InstanceType<typeof Popup>>()
const mode = ref('add')
const merchant_name = ref('')
const fcMerchantLists = ref<responseDataType[gameManage.gameManageApi.fcMerchantFindPage][]>([]); // 新增变量
const flagLists = ref<responseDataType[activityApi.fcWelfareManageFindByKey][]>([]);

const popupTitle = computed(() => {
    return mode.value == 'edit' ? '编辑工单' : '添加工单'
})

const formData = reactive<requsetDataType[activityApi.fcCustomerOrderSave]>({
    bonus_type: 1,//	交易类型 1 充值自动优惠 6 VIP升级 30-35: 彩金活动1-彩金活动6 36-41 充值活动1-6 42 签到彩金 43 任务彩金 44 洗码
    title: "",//	工单类型名称
    user_id: "",//	用户id
    amount: 0,//	发放金额
    flow_multiple: 0,//	流水倍数
    remark: "",//	备注
    merchant_code: "",//	商户code
})

const formRules: any = reactive({
    user_id: [
        { required: true, message: '玩家ID不能为空', trigger: 'blur' },
    ],
    bonus_type: [
        { required: true, message: '请选择工单类型', trigger: 'change' }
    ],
    amount: [
        { required: true, message: '金额不能为空', trigger: 'blur' },
        { type: 'number', message: '金额必须为数字', trigger: 'blur' }
    ],
    remark: [
        { required: true, message: '备注不能为空', trigger: 'blur' },
        { max: 100, message: '备注长度不能超过100个字符', trigger: 'blur' }
    ]
});

const handleSubmit = async () => {
    await formRef.value?.validate()
    await requestGameManageInfo(activityApi.fcCustomerOrderSave, formData).then((res) => {
        popupRef.value?.close()
        feedback.msgSuccess(res.code == 200 ? '操作成功' : res.msg)
        emit('success')
    });
}


const getNameWithMerchant = async (uid: string) => {
    merchant_name.value = "";
    if (uid.length < 9) return;
    await requestGameManageInfo(activityApi.fcUserMaterialMerchant, { user_id: uid }).then((res) => {
        if (res.msg) {
            feedback.msgError(res.msg);
        } else {
            let _info = res.data as any as responseDataType[activityApi.fcUserMaterialMerchant];
            formData.merchant_code = _info.merchant_code;
            merchant_name.value = _info.merchant_name;
        }
    });
}


const open = (type = 'add', arr1: any[], arr2: any[]) => {
    fcMerchantLists.value = arr1;
    flagLists.value = arr2;
    mode.value = type;
    popupRef.value?.open()
}

const handleChange = (value: number) => {
    const selected = flagLists.value.find(item => item.bonus_type === value)
    if (selected) {
        formData.flow_multiple = selected.flow_multiple;
        formData.title = selected.title;
    }
}

const handleClose = () => {
    emit('close')
}


defineExpose({
    open
})

onMounted(() => {
});
</script>
