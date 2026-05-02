<template>
    <div class='edit-popup'>
        <popup ref='popupRef' :title='popupTitle' :async='true' width='530px' @confirm='handleSubmit'
            @close='handleClose'>
            <el-form ref='formRef' :model='formData' label-width="auto" :rules='formRules'>
                <el-form-item label="vip等级" prop="vip_name">
                    <el-input class="w-[380px]" v-model='formData.vip_name' placeholder="请输入vip等级" clearable />
                </el-form-item>
                <el-form-item label="vip层级" prop="level">
                    <el-input class="w-[380px]" v-model.number='formData.level' placeholder="请输入vip层级" clearable />
                </el-form-item>
                <el-form-item label="晋级打码数量" prop="min_bet_amount">
                    <el-input class="w-[380px]" v-model.number='formData.min_bet_amount' placeholder="请输入打码数量"
                        clearable />
                </el-form-item>
                <el-form-item label="晋级奖励（元）" prop="upgrade_gift">
                    <el-input class="w-[380px]" v-model='formData.upgrade_gift' placeholder="晋级奖励（元）" clearable />
                </el-form-item>
                <el-form-item label="周俸禄（元）" prop="weekly_gift">
                    <el-input class="w-[380px]" v-model='formData.weekly_gift' placeholder="周俸禄（元）" clearable />
                </el-form-item>
                <el-form-item label="月俸禄（元）" prop="monthly_gift">
                    <el-input class="w-[380px]" v-model='formData.monthly_gift' placeholder="请输入月俸禄（元）" clearable />
                </el-form-item>
            </el-form>
        </popup>
    </div>
</template>
<script lang='ts' setup>
import { requestGameManageInfo, userManageApi } from "@/api/userManage";
import Popup from '@/components/popup/index.vue';
import feedback from '@/utils/feedback';
import type { FormInstance } from 'element-plus';
const emit = defineEmits(['success', 'close'])
const formRef = shallowRef<FormInstance>()
const popupRef = shallowRef<InstanceType<typeof Popup>>()
const mode = ref('add')
const popupTitle = computed(() => {
    return mode.value == 'edit' ? '编辑VIP信息' : '新增VIP信息'
})

const formData = reactive<requsetDataType[userManageApi.fcVipUpdate]>({
    id: "",//	id
    vip_name: "",//	vip名称
    level: 0,//	vip等级
    min_bet_amount: 0,//	晋级打码流水
    upgrade_gift: 0,//	升级礼金
    weekly_gift: 0,//	周俸禄
    monthly_gift: 0,//	月俸禄
    yearly_gift: 0,//	年俸禄
    merchant_code: "",//	商户code
});

const handleSubmit = async () => {
    await formRef.value?.validate()
    if (mode.value == 'edit') {
        await requestGameManageInfo(userManageApi.fcVipUpdate, formData);
    } else {
        const { id, ...restData } = formData;
        await requestGameManageInfo(userManageApi.fcVipSave, restData);
    }
    feedback.msgSuccess('操作成功');
    popupRef.value?.close();
    emit('success')
}

const open = (type: string) => {
    mode.value = type
    popupRef.value?.open()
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
    vip_name: [
        { required: true, message: '请输入vip等级', trigger: 'blur' },
    ],
    level: [
        { required: true, message: '请输入vip层级', trigger: 'blur' },
        { type: 'number', message: 'vip等级必须为数字', trigger: 'blur' }
    ],
    min_bet_amount: [
        { required: true, message: '请输入晋级打码数量', trigger: 'blur' },
        { type: 'number', message: '晋级打码数量必须为数字', trigger: 'blur' }
    ],
    upgrade_gift: [
        { required: true, message: '请输入晋级奖励', trigger: 'blur' },
        { type: 'number', message: '晋级奖励必须为数字或小数', trigger: 'blur', transform: (value: string) => Number(value) },
        {
            validator: (rule: any, value: number, callback: any) => {
                if (value <0) {
                    callback(new Error('晋级奖励不能为负数'))
                } else {
                    callback()
                }
            },
            trigger: 'blur'
        }
    ],
    weekly_gift: [
        { required: true, message: '请输入周俸禄', trigger: 'blur' },
        { type: 'number', message: '周俸禄必须为数字或小数', trigger: 'blur', transform: (value: string) => Number(value) },
        {
            validator: (rule: any, value: number, callback: any) => {
                if (value < 0) {
                    callback(new Error('周俸禄不能为负数'))
                } else {
                    callback()
                }
            },
            trigger: 'blur'
        }
    ],
    monthly_gift: [
        { required: true, message: '请输入月俸禄', trigger: 'blur' },
        { type: 'number', message: '月俸禄必须为数字或小数', trigger: 'blur', transform: (value: string) => Number(value) },
        {
            validator: (rule: any, value: number, callback: any) => {
                if (value < 0) {
                    callback(new Error('月俸禄不能为负数'))
                } else {
                    callback()
                }
            },
            trigger: 'blur'
        }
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