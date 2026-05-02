<template>
    <div class='edit-popup'>
        <popup ref='popupRef' :title='popupTitle' :async='true' width='500px' height='800px' @confirm='handleSubmit'
            @close='handleClose'>
            <el-form v-if="selectRoleShow" ref='formRef' :model='formData' label-width="auto" :rules='formRules'>
                <el-form-item label="用户名称" prop="username">
                    <el-input class="w-[380px]" v-model="formData.user_name" placeholder="请输入用户名称"
                        :disabled="mode.valueOf() == 'edit'" clearable />
                </el-form-item>
                <el-form-item label="密码" :prop="mode == 'edit' ? '' : 'pwd'">
                    <el-input class="w-[380px]" v-model="formData.pwd" :disabled="isPasswordDisabled" type="password"
                        :show-password="true" placeholder="请输入密码" clearable />
                </el-form-item>
                <el-form-item label="账号类型" prop="account_type">
                    <el-select class="w-[380px]" :disabled="mode == 'edit'" v-model="formData.account_type">
                        <el-option label="超级管理员" :disabled="(useUserStore() as any).accountType > 1"
                            :value="UserLevelrEnum.SUPERTUBE" />
                        <el-option label="商户管理员" :disabled="(useUserStore() as any).accountType > 1"
                            :value="UserLevelrEnum.MANAGE" />
                        <el-option label="普通账号" :disabled="(useUserStore() as any).accountType > 2"
                            :value="UserLevelrEnum.ORDINARY" />
                    </el-select>
                </el-form-item>
                <el-form-item label="用户昵称" prop="user_nick">
                    <el-input class="w-[380px]" :disabled="mode.valueOf() == 'edit'" v-model="formData.user_nick"
                        placeholder="请输入用户昵称" clearable />
                </el-form-item>
                <el-form-item label="状态" prop="status">
                    <el-select class="w-[380px]" v-model="formData.status"
                        :disabled="mode == 'edit' && (useUserStore() as any).accountType > formData.account_type">
                        <el-option label="启用" :value="1" />
                        <el-option label="停用" :value="0" />
                    </el-select>
                </el-form-item>
                <div class="text-right">
                    当前已用额度:{{ formData.cur_amount ? formData.cur_amount : 0 }}/{{ formData.total_amount ? formData.total_amount : 0 }}
                </div>

                <el-form-item label="总额度" prop="total_amount">
                    <el-input class="w-[380px]" type="text" v-model="formData.total_amount"
                        :disabled="(useUserStore() as any).accountType > 2" placeholder="请输入总额度"
                        clearable />
                </el-form-item>
                <el-form-item label="单次限额" prop="limit_pertime_amount">
                    <el-input class="w-[380px]" type="text" v-model="formData.limit_pertime_amount"
                        :disabled="(useUserStore() as any).accountType > 2" placeholder="请输入单次限额"
                        clearable />
                </el-form-item>

                <el-form-item label="商户Code" prop="merchant_codes">
                    <!-- <el-select class="w-[380px]" v-model="formData.merchant_codes">
                        <el-option label="请选择" :value="0" />
                        <el-option v-for="option in arrayData" :key="option.merchant_code" :label="option.merchant_code"
                            :value="option.merchant_code" /> -->
                    <!-- </el-select> -->
                    <PulldownCheckbox :options="arrayData" v-model="selcetArr"
                        :disabled="mode == 'edit' && (useUserStore() as any).accountType == 3"
                        :keysValueLabel="['merchant_code', 'merchant_code', 'merchant_name']" placeholder="商户选择" />
                </el-form-item>
                <el-form-item prop="remarks">
                    <el-input v-model="formData.remarks" class="w-[800px]" :rows="6" type="textarea"
                        placeholder="请输入备注" />
                </el-form-item>
            </el-form>
            <!-- <el-form v-else ref='formRef' :model='formData' label-width="auto" :rules='formRules'>
                <el-form-item label="账号类型">
                    <el-radio-group v-model="formData.account_type">
                        <el-radio :label="UserLevelrEnum.SUPERTUBE">超级管理员</el-radio>
                        <el-radio :label="UserLevelrEnum.MANAGE">商户管理员</el-radio>
                        <el-radio :label="UserLevelrEnum.ORDINARY">普通账号</el-radio>
                    </el-radio-group>
                </el-form-item>
            </el-form> -->
        </popup>
    </div>
</template>

<script lang='ts' setup>
import * as gameManage from "@/api/gameManage"
import * as systemManage from "@/api/systemManage"
import Popup from '@/components/popup/index.vue'
import PulldownCheckbox from '@/components/pulldown-checkbox/index.vue'
import { UserLevelrEnum } from '@/enums/appEnums'
import useUserStore from "@/stores/modules/user"
import feedback from '@/utils/feedback'
import { formMetaProps, type CheckboxValueType, type FormInstance, type FormRules } from 'element-plus'
const emit = defineEmits(['success', 'close'])
const formRef = shallowRef<FormInstance>()
const popupRef = shallowRef<InstanceType<typeof Popup>>()
const mode = ref('');
const selcetArr = ref<CheckboxValueType[]>([])
const arrayData = computed(() => (useUserStore() as any).merchantLists)
const popupTitle = computed(() => {
    return mode.value == 'edit' ? '编辑设置' : '新增设置'
})
const formData = reactive<requsetDataType[systemManage.systemManageApi.adminUserUpdate]>({
    id: "",//	id
    user_name: "",//	用户名
    account_type: 3,//	账号类型 1:超级管理员 2:商户管理员 3: 普通账号
    pwd: "",//	密码，为空则不修改
    user_nick: "",//	昵称
    remarks: "",//	备注
    merchant_codes: "",
    status: 1,//	状态: 1 启用 0: 停用
    total_amount: "",
    limit_pertime_amount: "",
    cur_amount: "0",
})

const handleCheck = () => {
    return (useUserStore() as any).accountType
}

const formRules: any = reactive({
    user_name: [
        {
            required: true,
            message: '请输入用户名称',
            trigger: ['blur']
        }, {
            pattern: /^[a-zA-Z0-9\u4e00-\u9fa5]+$/,
            message: '名称不能包含特殊字符',
            trigger: ['blur']
        }
    ],
    pwd: [
        {
            required: true,
            message: '请输入密码',
            trigger: ['blur']
        }
    ],
    account_type: [
        {
            required: true,
            message: '请选择账号类型',
            trigger: ['change']
        }
    ],
    user_nick: [
        {
            required: true,
            message: '请输入用户昵称',
            trigger: ['blur']
        }, {
            pattern: /^[a-zA-Z0-9\u4e00-\u9fa5]+$/,
            message: '昵称不能包含特殊字符',
            trigger: ['blur']
        }
    ],
    status: [
        {
            required: true,
            message: '请输入游戏英文名',
            trigger: ['change']
        }
    ],
    total_amount: [
        {
            required: true,
            message: '请输入总额度',
            trigger: ['change']
        },
        {
            pattern: /^-?\d+\.?\d*$/,  // 允许整数或小数
            message: '请输入有效数字',
            trigger: ['blur', 'change']
        }
    ],
    limit_pertime_amount: [
        {
            required: true,
            message: '请输入单次限额',
            trigger: ['change']
        },
        {
            pattern: /^-?\d+\.?\d*$/,  // 允许整数或小数
            message: '请输入有效数字',
            trigger: ['blur', 'change']
        }
    ],

})

const handleSubmit = async () => {
    await formRef.value?.validate();
    formData.merchant_codes = selcetArr.value.join(',');
    formData.total_amount = parseFloat(formData.total_amount)
    formData.limit_pertime_amount = parseFloat(formData.limit_pertime_amount)
    let data;
    if (mode.value == 'edit') {
        data = await systemManage.requestGameManageInfo(systemManage.systemManageApi.adminUserUpdate, formData);
    } else {
        let { id, ...params } = formData;
        data = await systemManage.requestGameManageInfo(systemManage.systemManageApi.adminUserSave, params);
    }
    popupRef.value?.close()
    feedback.msgSuccess(data.msg || '操作成功');
    emit('success')
}

const open = (type: string) => {
    mode.value = type
    console.log(type)
    popupRef.value?.open()
}

const handleClose = () => {
    emit('close')
}

const setFormData = async (data: any) => {
    for (const key in formData) {
        if (data[key] != null && data[key] != undefined) {
            if (mode.value == 'merchant_codes') {
                //@ts-ignore
                formData[key] = + data[key]
            } else if (mode.value == 'edit' && key == 'pwd') {
                //@ts-ignore
                formData[key] = ''
            } else {
                //@ts-ignore
                formData[key] = data[key]
            }
        }
    }
    formData.total_amount = String(formData.total_amount)
    formData.limit_pertime_amount = String(formData.limit_pertime_amount)
    selcetArr.value = data.merchant_codes.split(',');
}

const selectRoleShow = ref(true)
const SelectRole = async (data: any) => {
    selectRoleShow.value = data
}

defineExpose({
    open,
    setFormData,
    SelectRole
})

onMounted(async () => {
})

const isPasswordDisabled = computed(() => {
    const userStore = useUserStore() as any;
    return mode.value === 'edit' &&
        (userStore.accountType > formData.account_type ||
            (userStore.accountType === formData.account_type && formData.id !== userStore.id));
});

</script>
