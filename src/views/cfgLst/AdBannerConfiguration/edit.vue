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
                <el-form-item prop="key" label="广告栏key">
                    <el-input class="w-[280px]" v-model="formData.key" placeholder="广告栏key" />
                </el-form-item>
                <el-form-item prop="name" label="广告栏中文名">
                    <el-input class="w-[280px]" v-model="formData.name" placeholder="广告栏中文名" />
                </el-form-item>
                <el-form-item prop="sort" label="排序">
                    <el-input class="w-[280px]" v-model.number="formData.sort" placeholder="广告栏key" />
                </el-form-item>
                <el-form-item label="图标" prop="sources">
                    <upload @change="(url: string) => handleUploadChange(url, 1)" v-model="formData.sources"
                        type="image" :limit="1" :showProgress="false" :multiple="false" />
                </el-form-item>
				<el-form-item label="跳转活动" prop="sources">
				    <el-select v-model="formData.jumpto" filterable placeholder="输入关键词查询活动">
				        <el-option v-for="item in actArr" :key="item.id" :label="item.title"
				            :value="item.promotion_img" />
				    </el-select>
				</el-form-item>
                <el-form-item label="状态" prop="is_carousel">
                    <el-switch class="ml-2" inline-prompt v-model="formData.is_carousel"
                        style="--el-switch-on-color: #13ce66; --el-switch-off-color: #ff4949" active-text="启用"
                        inactive-text="禁用" :active-value="1" :inactive-value="0" />
                </el-form-item>
            </el-form>
        </popup>
    </div>
</template>
<script lang='ts' setup>
import { cfgListApi, requestGameManageInfo, } from "@/api/cfgList";
import { requestGameManageInfo as requestGameManageInfo2, activityApi } from "@/api/activity";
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

const formData = reactive<requsetDataType[cfgListApi.adsCarouselUpdate]>({
    id: "",//	ID
    merchant_code: "",//	商户code
    key: "",//	广告栏key
    name: "",//	广告栏名称
    is_carousel: 0,//	是否轮播（0 否；1 是）
    sources: "",//	图片集数据
    status: 1,
	jumpto:"",
    sort:0,
});
const actArr=ref()
const handleSubmit = async () => {
    await formRef.value?.validate()
    if (mode.value == 'edit') {
        await requestGameManageInfo(cfgListApi.adsCarouselUpdate, formData);
    } else {
        const { id, ...restData } = formData;
        await requestGameManageInfo(cfgListApi.adsCarouselSave, restData);
    }
    feedback.msgSuccess('操作成功');
    popupRef.value?.close();
    emit('success')
}


const handleUploadChange = (url: string, type: number) => {
    formData.sources = url || "";
}
const getAct=async()=>{
	const res = await requestGameManageInfo2(activityApi.fcPromotionInfoFindPage, 
	{current:1,pageSize:999} as any)
	actArr.value = res.data.filter((i)=>i.title&&i.promotion_img)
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
onMounted(()=>{
	getAct()
})
defineExpose({
    open,
    setFormData
})
</script>