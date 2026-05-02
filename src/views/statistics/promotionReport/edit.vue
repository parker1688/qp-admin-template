<template>
    <div class='edit-popup'>
        <popup ref='popupRef' :title='popupTitle' :async='true' width='800px' @confirm='handleSubmit'
            @close='handleClose'>
            <el-form ref='formRef' :model='formData' label-width='150px' :rules='formRules'>
                <el-form-item label='推广组别名称' prop='group_name'>
                    <el-input v-model='formData.group_name' class="w-[600px]" placeholder='请输入推广组别名称' clearable />
                </el-form-item>
                <el-form-item label='商户名' >
                    <el-select placeholder="商馆选择" class="w-[600px]" v-model="formData.merchant_code" @change="getGroupList">
                        <el-option v-for="item in fcMerchantLists" :key="item.merchant_code" :label="item.merchant_name"
                            :value="item.merchant_code" />
                    </el-select>
                </el-form-item>
                <el-form-item label='推广ID'>
                    <!-- <el-input-tag v-model="inviteCodeList" class="w-[600px]"
                        placeholder="按Enter回车键添加输入内容为标签,推广ID必须为关联下的商户"></el-input-tag> -->
                    <PulldownCheckbox :options="groupIDLists" v-model="selcetArr"
                        :keysValueLabel="['invite_code', 'invite_code', 'invite_code']" placeholder="推广ID选择" />
                </el-form-item>
                <el-form-item label='开始日期'>
                    <el-date-picker type="date" class="w-[600px]" placeholder="日期" v-model="dateRange"
                        @change="handleDateChange" />
                </el-form-item>
            </el-form>
        </popup>
    </div>
</template>
<script lang='ts' setup>
import { requestGameManageInfo, statisticsApi } from "@/api/statistics";
import Popup from '@/components/popup/index.vue';
import feedback from "@/utils/feedback";
import { formatDate } from "@/utils/util";
import type { CheckboxValueType, FormInstance, FormRules } from 'element-plus';
import useUserStore from "@/stores/modules/user";
import * as proxy from "@/api/proxy";
const fcMerchantLists = computed(() => (useUserStore() as any).merchantLists)
const groupIDLists = ref<responseDataType[proxy.proxyApi.fcAgentFindPage][]>([])
const selcetArr = ref<CheckboxValueType[]>([])
const emit = defineEmits(['success', 'close'])
const formRef = shallowRef<FormInstance>()
const popupRef = shallowRef<InstanceType<typeof Popup>>()
const mode = ref('add')
const dateRange = ref<Date | null>(null);

const popupTitle = computed(() => {
    return mode.value == 'edit' ? '编辑' : '添加'
})
const inviteCodeList = ref<string[]>()
const formData = reactive<any>({
    invite_code: 0,
    group_name: "",//	组名
    create_time: "",//	启动时间
    merchant_code: "",
})

const formRules: FormRules = {
    group_name: [
        { required: true, message: '请输入推广组别名称', trigger: 'blur' },
        { min: 2, max: 20, message: '长度在 2 到 20 个字符', trigger: 'blur' }
    ],
    // inviteCodeList: [
    //       { required: true, message: '请输入推广ID', trigger: 'blur' }
    //   ]
}

const handleSubmit = async () => {
    await formRef.value?.validate()
    if (!selcetArr.value.length) feedback.msgSuccess('请输入推广ID')
     const resData=selcetArr.value.map(it=>{
       return {
         ...formData,
         invite_code: it,
       }
     })
    await requestGameManageInfo(statisticsApi.fcAgentGroupSave, { data: resData } as any);
      popupRef.value?.close()
      feedback.msgSuccess('操作成功')
      emit('success')


}

const getGroupList = async (selectedValue: string) => {
    await proxy.requestGameManageInfo(proxy.proxyApi.fcAgentFindPage, { current: 1, pageSize: 100, merchant_code: selectedValue }).then((res) => {
        groupIDLists.value = res.data;
    });
}
const fcAgentGroupSave = (num: number) => {

    requestGameManageInfo(statisticsApi.fcAgentGroupSave, {
        invite_code: num,
        group_name: formData.group_name,
        create_time: formData.create_time,
        merchant_code: formData.merchant_code
    })

}



const open = (type = 'add') => {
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

    if (formData.create_time) {
        dateRange.value = new Date(formData.create_time);
    } else {
        dateRange.value = null;
    }
}

const handleDateChange = (val: Event | Date | null | undefined) => {
    if (!(val instanceof Date)) {
        formData.create_time = '';
        return;
    }
    formData.create_time = formatDate(val);
}

const handleClose = () => {
    emit('close')
}

defineExpose({
    open,
    setFormData
})
</script>