<template>
    <div class='edit-popup'>
        <popup ref='popupRef' :title='popupTitle' :async='true' width='600px' @confirm='handleSubmit'
            @close='handleClose'>
            <el-form ref='formRef' :model='formData' label-width="auto" :rules='formRules'>
                <el-form-item label="公告类型" prop="bulletin_type">
                    <el-select class="w-[280px]" v-model="formData.bulletin_type">
                        <el-option label="常规" :value="1" />
                        <el-option label="临时维护" :value="2" />
                        <el-option label="节日定时" :value="3" />
                        <el-option label="活动" :value="4" />
                        <el-option label="其他" :value="5" />
                    </el-select>
                </el-form-item>
                <el-form-item label="排序号" prop="sort">
                    <el-input class="w-[280px]" v-model.number="formData.sort" />
                </el-form-item>
                <el-form-item label="商户名称" prop="merchant_code">
                    <el-select class="w-[280px]" placeholder="商户选择" v-model="formData.merchant_code">
                        <el-option v-for="item in fcMerchantLists" :key="item.id" :label="item.merchant_name"
                            :value="item.merchant_code" />
                    </el-select>
                </el-form-item>
                <el-form-item label="公告名称" prop="title">
                    <el-input class="w-[280px]" v-model="formData.title" />
                </el-form-item>
                <!-- <el-form-item label="公告时间">
                    <el-date-picker type="datetimerange" start-placeholder="开始时间" end-placeholder="结束时间"
                        v-model="dateOverRange" @change="handleOverDateChange"
                        :disabledDate="(date: Date) => date > new Date()">
                        <template #range-separator>
                            <el-icon><arrow-right /></el-icon>
                        </template>
                    </el-date-picker>
                </el-form-item> -->
                <el-form-item label="弹窗显示" prop="is_display">
                    <el-radio-group v-model="formData.is_display">
                        <el-radio :label="1">显示</el-radio>
                        <el-radio :label="2">隐藏</el-radio>
                    </el-radio-group>
                </el-form-item>
                <el-form-item label="公告底图" prop="bulletin_img">
                    <upload @change="handleUploadChange" type="image" v-model="formData.bulletin_img" :limit="1"
                        :showProgress="false" :multiple="false" class="custom-upload" />
                </el-form-item>
                <el-form-item label="图片链接" prop="bulletin_img">
                    <el-input class="w-[280px]" v-model="formData.bulletin_img" />
                </el-form-item>
                <el-form-item class="break-label" prop="content">
                    <el-text style="text-align: center; font-size: 12px;">公告内容<br>（PC、H5、WAP）</el-text>
                    <el-input class="w-[280px]" v-model="formData.content" />
                </el-form-item>
                <el-form-item label="内容类型" prop="content_type">
                    <el-radio-group v-model="formData.content_type">
                        <el-radio :label="1">文字</el-radio>
                        <el-radio :label="2">图片</el-radio>
                        <el-radio :label="3">文字 +图片</el-radio>
                    </el-radio-group>
                </el-form-item>
            </el-form>
        </popup>
    </div>
</template>

<script lang='ts' setup>
import { activityApi, requestGameManageInfo } from "@/api/activity"
import * as gameManage from "@/api/gameManage"
import Popup from '@/components/popup/index.vue'
import upload from '@/components/upload/index.vue'
import feedback from '@/utils/feedback'
import { formatDate } from '@/utils/util'
import type { FormInstance } from 'element-plus'
const emit = defineEmits(['success', 'close'])
const formRef = shallowRef<FormInstance>()
const popupRef = shallowRef<InstanceType<typeof Popup>>()
const mode = ref('add')
const fcMerchantLists = ref<responseDataType[gameManage.gameManageApi.fcMerchantFindPage][]>([])
const checked2 = ref(true)
const dateOverRange = ref<[Date | null, Date | null]>([null, null]);
const popupTitle = computed(() => {
    return mode.value == 'edit' ? '编辑公告' : '添加公告'
})

const formData = reactive<requsetDataType[activityApi.fcBulletinUpdate]>({
    id: "",//	id
    title: "",//	公告名称
    content: "",//	公告内容
    sort: 0,//	排序，默认从大到小
    is_display: 1,//	是否显示 1:显示 2: 不显示
    bulletin_type: 1,//	公告类型 1:常规 2:临时维护 3:节日定时 4:活动 5: 其它
    content_type: 1,//	内容类型 1:文字 2:图片 3: 文字 + 图片
    bulletin_img: "",//	公告图片
    start_time: "",//	活动开始时间
    end_time: "",//	活动结束时间
    create_by: "",//	创建人
    update_by: "",//	修改人
    create_time: "",//	创建时间
    update_time: "",//	修改时间
    merchant_code: "",//	商户code
})

const formRules: any = reactive({
    bulletin_type: [
        { required: true, message: '请选择公告类型', trigger: 'change' }
    ],
    sort: [
        { required: true, message: '排序号不能为空', trigger: 'blur' },
        { type: 'number', message: '排序号必须为数字', trigger: 'blur' }
    ],
    merchant_code: [
        { required: true, message: '请选择商户', trigger: 'change' }
    ],
    title: [
        { required: true, message: '公告名称不能为空', trigger: 'blur' }
    ],
    is_display: [
        { required: true, message: '请选择弹窗显示状态', trigger: 'change' }
    ],
    content: [
        { required: true, message: '公告内容不能为空', trigger: 'blur' }
    ],
    content_type: [
        { required: true, message: '请选择内容类型', trigger: 'change' }
    ]
});
const handleSubmit = async () => {
    await formRef.value?.validate()
    if (mode.value == 'edit') {
        await requestGameManageInfo(activityApi.fcBulletinUpdate, formData);
    } else {
        let { id, ...params } = formData;
        await requestGameManageInfo(activityApi.fcBulletinSave, params);
    }
    popupRef.value?.close()
    feedback.msgSuccess('操作成功')
    emit('success')
}

const handleOverDateChange = (val: [Date, Date] | null) => {
    if (val) {
        formData.start_time = formatDate(val[0]);
        formData.end_time = formatDate(val[1]);
    } else {
        formData.start_time = '';
        formData.end_time = '';
    }
};

const handleUploadChange = (url: string) => {
    formData.bulletin_img = url || "";
}

const open = (type = 'add') => {
    mode.value = type
    popupRef.value?.open()
}

const getFcMerchantLists = async () => {
    const res = await gameManage.requestGameManageInfo(gameManage.gameManageApi.fcMerchantFindPage, {
        current: 1,
        pageSize: 500
    })
    fcMerchantLists.value = res?.data || []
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
    if (formData.start_time && formData.end_time) {
        dateOverRange.value = [new Date(formData.start_time), new Date(formData.end_time)];
    } else {
        dateOverRange.value = [null, null];
    }
}

defineExpose({
    open,
    setFormData
})

onMounted(() => {
    getFcMerchantLists()
});
</script>

<style scoped>
/* 添加自定义样式 */
.custom-upload {
    border: 2px dashed #409EFF;
    border-radius: 8px;
    padding: 10px;
}

/* 强制换行 */
.break-label .el-form-item__label {
    white-space: normal;
    word-break: break-all;
    line-height: 0.5;
    /* 可选：调整行高 */
}
</style>