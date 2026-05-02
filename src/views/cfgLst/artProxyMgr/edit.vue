<template>
    <div class='edit-popup'>
        <popup ref='popupRef' :title='popupTitle' :async='true' width='530px' @confirm='handleSubmit'
            @close='handleClose'>
            <el-form ref='formRef' :model='formData' label-width="auto" :rules='formRules'>
                <el-form-item prop="game_type" label="代付渠道">
                    <el-select class="w-[280px]" v-model="formData.game_type" placeholder="游戏类型">
                    </el-select>
                </el-form-item>
                <el-form-item prop="game_type" label="代付通道名称">
                    <el-select class="w-[280px]" v-model="formData.game_type" placeholder="游戏类型">
                    </el-select>
                </el-form-item>
                <el-row>
                    <el-col :span="12">
                        <el-form-item label="图标" prop="promotion_img">
                            <upload @change="(url: string) => handleUploadChange(url, 1)"
                                v-model="formData.promotion_img" type="image" :limit="1" :showProgress="false"
                                :multiple="false" />
                        </el-form-item>
                    </el-col>
                    <el-col :span="12">
                        <el-form-item label="底图" prop="h5_img">
                            <upload @change="(url: string) => handleUploadChange(url, 2)" v-model="formData.h5_img"
                                type="image" :limit="1" :showProgress="false" :multiple="false" />
                        </el-form-item>
                    </el-col>
                </el-row>
                <el-row>
                    <el-col :span="12">
                        <el-form-item label="图片链接" prop="link">
                            <el-input class="w-[280px]" v-model="formData.link" />
                        </el-form-item>
                    </el-col>
                    <el-col :span="12">
                        <el-form-item label="底图链接" prop="h5_link">
                            <el-input class="w-[280px]" v-model="formData.h5_link" />
                        </el-form-item>
                    </el-col>
                </el-row>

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
    return mode.value == 'edit' ? '编辑代付美术资源' : '新增代付美术资源'
})

const formData = reactive<requsetDataType[cfgListApi.fcGameRebateUpdate] & {
    promotion_img: string
    h5_img: string
    link: string
    h5_link: string
}>({
    id: "",//	id
    game_type: "",//	游戏类型 chess 棋牌,elecgame 电游,live 真人,sport 体育,esport 电竞,lottery 彩票,fish 捕鱼
    bonus_rate: 0,//	返水比例
    min_bet_amount: 0,//	最少打码
    max_bet_amount: 0,//	最高打码
    describe: "",//	描述
    promotion_img: "",
    h5_img: "",
    link: "",
    h5_link: ""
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


const handleUploadChange = (url: string, type: number) => {
    // if (type == 1) {
    //     formData.promotion_img = url || "";
    // } else {
    //     formData.h5_img = url || "";
    // }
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

const handleBonusRateBlur = () => {
    // 将输入的值转换为数字
    const value = parseFloat(formData.bonus_rate.toString());
    if (!isNaN(value)) {
        formData.bonus_rate = value; // 更新为数字类型
    } else {
        formData.bonus_rate = 0; // 如果输入无效，重置为默认值
    }
};

const formRules = reactive({
   
});

const handleClose = () => {
    emit('close')
}

defineExpose({
    open,
    setFormData
})
</script>