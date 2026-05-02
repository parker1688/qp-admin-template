<template>
    <div class='edit-popup'>
        <popup ref='popupRef' :title='popupTitle' :async='true' width='500px' @confirm='handleSubmit'
            @close='handleClose'>
            <el-form ref='formRef' :model='formData' label-width="auto" :rules='formRules'>
                <el-form-item label="备注" prop="solve_remark">
                    <el-input v-model="formData.solve_remark" class="w-[800px]" :rows="6" type="textarea"
                        placeholder="请输入备注" />
                </el-form-item>
            </el-form>
        </popup>
    </div>
</template>

<script lang='ts' setup>
import { activityApi, requestGameManageInfo } from "@/api/activity";
import Popup from '@/components/popup/index.vue';
import feedback from '@/utils/feedback';
import type { FormInstance } from 'element-plus';
const emit = defineEmits(['success', 'close'])
const formRef = shallowRef<FormInstance>()
const popupRef = shallowRef<InstanceType<typeof Popup>>()

const popupTitle = computed(() => {
    return '备注'
})

const formData = reactive<requsetDataType[activityApi.fcCustomerOrderUpdateStatus]>({
    id: "",//	工单id
    status: 0,//	状态 1:待处理 2：拒绝 3：解决
    solve_remark: ""//	解决备注
})

const formRules = reactive({
   
});

const handleSubmit = async () => {
    try {
        await formRef.value?.validate();
        await requestGameManageInfo(activityApi.fcCustomerOrderUpdateStatus, formData);
        popupRef.value?.close();
        feedback.msgSuccess('操作成功');
        emit('success');
    } catch (error) {
        console.error('提交失败:', error);
        feedback.msgError('提交失败，请重试');
    }
};

const open = (type:number) => {
    formData.status = type;
    popupRef.value?.open()
}

const handleClose = () => {
    emit('close')
}

const setFormData = (id: string) => {
    formData.id = id;
}

defineExpose({
    open,
    setFormData
})

onMounted(() => {

});
</script>