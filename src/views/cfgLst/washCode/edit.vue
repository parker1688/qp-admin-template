<template>
    <div class='edit-popup'>
        <popup ref='popupRef' :title='popupTitle' :async='true' width='530px' @confirm='handleSubmit'
            @close='handleClose'>
            <el-form ref='formRef' :model='formData' label-width="auto" :rules='formRules'>
                <el-form-item prop="game_type" label="游戏类型">
                    <el-select class="w-[280px]" v-model="formData.game_type" placeholder="游戏类型">
                        <el-option label="棋牌" value="chess" />
                        <el-option label="电游" value="elecgame" />
                        <el-option label="真人" value="live" />
                        <el-option label="体育" value="sport" />
                        <el-option label="电竞" value="esport" />
                        <el-option label="彩票" value="lottery" />
                        <el-option label="捕鱼" value="fish" />
                    </el-select>
                </el-form-item>
                <el-form-item class=" ml-[20px]" label="下限区间" prop="min_bet_amount">
                    <el-input class="w-[380px]" v-model.number='formData.min_bet_amount' placeholder="下限区间" clearable />
                </el-form-item>
                <el-form-item class=" ml-[20px]" label="上限区间" prop="max_bet_amount">
                    <el-input class="w-[380px]" v-model.number='formData.max_bet_amount' placeholder="上限区间" clearable />
                </el-form-item>
                <el-form-item class=" ml-[20px]" label="返水比" prop="bonus_rate">
                    <el-input class="w-[380px]" v-model='formData.bonus_rate' type="text" placeholder="请按小数填写，如 1% 填 0.01"
                        @blur="handleBonusRateBlur" clearable />
                    <div class="text-[12px] text-[#909399] mt-[4px]">说明：按小数填写，1% = 0.01，0.5% = 0.005</div>
                </el-form-item>
            </el-form>
        </popup>
    </div>
</template>
<script lang='ts' setup>
import { cfgListApi, requestGameManageInfo } from "@/api/cfgList";
import Popup from '@/components/popup/index.vue';
import feedback from '@/utils/feedback';
import type { FormInstance } from 'element-plus';
const emit = defineEmits(['success', 'close'])
const formRef = shallowRef<FormInstance>()
const popupRef = shallowRef<InstanceType<typeof Popup>>()
const mode = ref('add')
const popupTitle = computed(() => {
    return mode.value == 'edit' ? '编辑洗码' : '新增洗码'
})

const formData = reactive<requsetDataType[cfgListApi.fcGameRebateUpdate]>({
    id: "",//	id
    game_type: "",//	游戏类型 chess 棋牌,elecgame 电游,live 真人,sport 体育,esport 电竞,lottery 彩票,fish 捕鱼
    bonus_rate: 0,//	返水比例
    min_bet_amount: 0,//	最少打码
    max_bet_amount: 0,//	最高打码
    describe: "",//	描述
});

const handleSubmit = async () => {
    await formRef.value?.validate()
    if (mode.value == 'edit') {
        await requestGameManageInfo(cfgListApi.fcGameRebateUpdate, formData);
    } else {
        const { id, ...restData } = formData;
        await requestGameManageInfo(cfgListApi.fcGameRebateSave, restData);
    }
    feedback.msgSuccess('操作成功');
    popupRef.value?.close();
    emit('success')
}

const open = (type: string) => {
    mode.value = type
    if (type === 'add') {
        formData.id = ""
        formData.game_type = ""
        formData.bonus_rate = 0
        formData.min_bet_amount = 0
        formData.max_bet_amount = 0
        formData.describe = ""
    }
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

const handleBonusRateBlur = () => {
    // 将输入的值转换为数字
    const value = parseFloat(formData.bonus_rate.toString());
    if (!isNaN(value)) {
        formData.bonus_rate = value; // 更新为数字类型
    } else {
        formData.bonus_rate = 0; // 如果输入无效，重置为默认值
    }
};

const formRules: any = reactive({
    game_type: [
        { required: true, message: '请选择游戏类型', trigger: 'change' }
    ],
    min_bet_amount: [
        { required: true, message: '请输入下限区间', trigger: 'blur' },
        { type: 'number', message: '下限区间必须为数字', trigger: 'blur' },
        {
            validator: (rule: any, value: number, callback: any) => {
                if (value <= 0) {
                    callback(new Error('下限区间不能为负数'));
                } else {
                    callback();
                }
            }, trigger: 'blur'
        }
    ],
    max_bet_amount: [
        { required: true, message: '请输入上限区间', trigger: 'blur' },
        { type: 'number', message: '上限区间必须为数字', trigger: 'blur' },
        {
            validator: (rule: any, value: number, callback: any) => {
                if (value <= 0) {
                    callback(new Error('上限区间不能为负数'));
                } else {
                    callback();
                }
            }, trigger: 'blur'
        }
    ],
    bonus_rate: [
        { required: true, message: '请输入返水比', trigger: 'blur' },
        {
            validator: (rule: any, value: any, callback: any) => {
                const numericValue = parseFloat(value);
                if (isNaN(numericValue)) {
                    callback(new Error('返水比必须为数字'));
                } else if (numericValue <= 0) {
                    callback(new Error('返水比不能为负数'));
                } else {
                    callback();
                }
            }, trigger: 'blur'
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