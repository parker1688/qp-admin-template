<template>
    <div class='edit-popup'>
        <popup ref='popupRef' :title='popupTitle' :async='true' width='530px' @confirm='handleSubmit'
            @close='handleClose'>
            <el-form ref='formRef' :model='formData' label-width="auto" :rules='formRules'>
                <el-form-item prop='merchant_code' label="商户" class="w-[280px]">
                    <el-select v-model="formData.merchant_code" placeholder="商户选择">
                        <el-option v-for="item in fcMerchantVenueLists" :key="item.id" :label="item.merchant_name"
                            :value="item.merchant_code" />
                    </el-select>
                </el-form-item>
                <!-- <el-form-item label="logo" prop="sources">
                    <upload @change="(url: string) => handleUploadChange(url, 1)" v-model="formData.sources"
                        type="image" :limit="1" :showProgress="false" :multiple="false" />
                </el-form-item>
                <el-form-item label="banner" prop="sources">
                    <upload @change="(url: string) => handleUploadChange(url, 1)" v-model="formData.sources"
                        type="image" :limit="1" :showProgress="false" :multiple="false" />
                </el-form-item> -->
                <el-form-item label="底图" prop="screen_img">
                    <upload @change="(url: string) => handleUploadChange(url, 1)" v-model="formData.screen_img"
                        type="image" :limit="1" :showProgress="false" :multiple="false" />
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
import useUserStore from "@/stores/modules/user";
import { number } from "echarts";
const emit = defineEmits(['success', 'close'])
const formRef = shallowRef<FormInstance>()
const popupRef = shallowRef<InstanceType<typeof Popup>>()
const mode = ref('add')
const fcMerchantVenueLists = computed(() => (useUserStore() as any).merchantLists)
const popupTitle = computed(() => {
    return mode.value == 'edit' ? '编辑广告栏' : '新增广告栏'
})

const formData = reactive<requsetDataType[cfgListApi.splashScreenUpdate]>({
    id: "",//	ID
    merchant_code: "",//	商户code
    logo_img: "",//	logo图片
    banner_img: "",//	banner图片
    screen_img: "",//	开屏图片（底图）
});

const handleSubmit = async () => {
    await formRef.value?.validate()
    if (mode.value == 'edit') {
        await requestGameManageInfo(cfgListApi.splashScreenUpdate, formData);
    } else {
        const { id, ...restData } = formData;
        await requestGameManageInfo(cfgListApi.splashScreenSave, restData);
    }
    feedback.msgSuccess('操作成功');
    popupRef.value?.close();
    emit('success')
}


const handleUploadChange = (url: string, type: number) => {
    formData.screen_img = url || "";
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
    merchant_code: [
        { required: true, message: '请选择商户', trigger: 'change' }
    ],
    key: [
        { required: true, message: '请输入广告栏key', trigger: 'blur' },
        { min: 1, max: 50, message: '长度在1到50个字符', trigger: 'blur' }
    ],
    name: [
        { required: true, message: '请输入广告栏中文名', trigger: 'blur' },
        { min: 1, max: 50, message: '长度在1到50个字符', trigger: 'blur' }
    ],
});

const handleClose = () => {
    emit('close')
}

defineExpose({
    open,
    setFormData
})
</script>