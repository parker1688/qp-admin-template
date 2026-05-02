<template>
    <div class='edit-popup'>
        <popup ref='popupRef' :title='popupTitle' :async='true' width='550px' @confirm='handleSubmit'
            @close='handleClose'>
            <el-form ref='formRef' :model='formData' label-width="auto" :rules='formRules'>
                <el-form-item label="商户名称" prop="merchant_code">
                    <el-select class="w-[280px]" placeholder="商户选择"
                        v-model="formData.merchant_code">
                        <el-option v-for="item in fcMerchantLists" :key="item.id" :label="item.merchant_name"
                            :value="item.merchant_code" />
                    </el-select>
                </el-form-item>
                <el-form-item label="分组名称" prop="group_name">
                    <el-input v-model.number="formData.group_name" class="w-[280px]" :min="1" :max="100" />
                </el-form-item>
                <el-form-item label="用户ID" prop="data">
                    <el-input-tag v-model="permsList" class="w-[380px]" @change="permsChange"
                        placeholder="按Enter回车键添加输入" />
                </el-form-item>
            </el-form>
        </popup>
    </div>
</template>
<script lang='ts' setup>
import Popup from '@/components/popup/index.vue';
import feedback from '@/utils/feedback';
import { type FormInstance } from 'element-plus';
import useUserStore from "@/stores/modules/user";
import { statisticsApi, requestGameManageInfo } from "@/api/statistics";
const emit = defineEmits(['success', 'close'])
const formRef = shallowRef<FormInstance>()
const popupRef = shallowRef<InstanceType<typeof Popup>>()
const fcMerchantLists = computed(() => (useUserStore() as any).merchantLists)
const mode = ref('add')
const permsList = ref([])
const popupTitle = computed(() => {
    return mode.value == 'edit' ? '编辑玩家分组' : '新增玩家分组'
})

const formData = reactive<requsetDataType[statisticsApi.userGroupUpdate]>({
    id: 0,//	ID
    group_name: "",//	分组名称
    data: "",//	用户id数据
    merchant_code: "",//	商户code

});


const permsChange = (it: any) => {
    formData.data = JSON.stringify(it)
}

const handleSubmit = async () => {
    await formRef.value?.validate()
    if (mode.value == 'edit') {
        await requestGameManageInfo(statisticsApi.userGroupUpdate, formData);
    } else {
        const { id, ...restData } = formData;
        await requestGameManageInfo(statisticsApi.userGroupSave, restData);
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
    permsList.value = JSON.parse(formData.data);
}

const formRules: any = reactive({
    merchant_code: [
        { required: true, message: '请选择商户', trigger: 'change' }
    ],
    group_name: [
        { required: true, message: '请输入分组名称', trigger: 'blur' },
        { min: 2, max: 20, message: '长度在 2 到 20 个字符', trigger: 'blur' }
    ],
    data: [
        { 
            validator: (_:any, value:any, callback:any) => {
                try {
                    const ids = JSON.parse(value)
                    if (!ids || ids.length === 0) {
                        callback(new Error('至少需要添加一个用户ID'))
                    } else {
                        callback()
                    }
                } catch {
                    callback(new Error('用户ID数据格式不正确'))
                }
            },
            trigger: 'change'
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