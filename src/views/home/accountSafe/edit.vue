<template>
    <div class='edit-popup'>
        <popup ref='popupRef' :title='popupTitle' :async='true' width='450px' @confirm='handleSubmit'
            @close='handleClose'>
            <el-form ref='formRef' v-if="mode == 0" :model='formData' label-width="auto" :rules='formRules'>
                <el-form-item label="密码" prop="new_password">
                    <el-input class="w-[280px]" show-password v-model="formData.new_password" />
                </el-form-item>
                <el-form-item label="再次输入密码" prop="confirm_password">
                    <el-input class="w-[280px]" show-password v-model="formData.confirm_password" />
                </el-form-item>
            </el-form>
            <el-form ref='formRef' v-if="mode == 1" :model='formData' label-width="auto" :rules='formRulesMobile'>
                <el-form-item label="手机号" prop="mobile">
                    <el-input class="w-[280px]" v-model="formData.mobile" />
                </el-form-item>
                <el-form-item label="再次输入手机号" prop="confirm_mobile">
                    <el-input class="w-[280px]" v-model="formData.confirm_mobile" />
                </el-form-item>
            </el-form>
        </popup>
    </div>
</template>

<script lang='ts' setup>
import Popup from '@/components/popup/index.vue'
import feedback from '@/utils/feedback'
import type { FormInstance, FormRules } from 'element-plus'
import { requestGameManageInfo, userManageApi } from "@/api/userManage";
const emit = defineEmits(['success', 'close'])
const formRef = shallowRef<FormInstance>()
const popupRef = shallowRef<InstanceType<typeof Popup>>()
const mode = ref(0)

const popupTitle = computed(() => {
    return "提示"
})

const formData = reactive<requsetDataType[userManageApi.adminUserSecurity]>({
    mobile: "",//	手机号（仅更新联系方式有效）
    confirm_mobile: "",//	确认手机号（仅更新联系方式有效）
    new_password: "",//	新密码（仅更新密码有效）
    confirm_password: "",//	确认新密码（仅更新密码有效）
})

const regs = /^(?![0-9]+$)(?![a-zA-Z]+$)[0-9A-Za-z]{6,12}$/
const validatePassword = (rule: any, value: string, callback: any) => {
    if (!regs.test(value)) {
        return callback(new Error('密码由6-12位数字和字母的组合'));
    } else if (value !== formData.new_password) {
        callback(new Error('两次输入的密码不一致'))
    } else {
        callback()
    }
}

const validateMobile = (rule: any, value: string, callback: any) => {
    if (value !== formData.mobile) {
        callback(new Error('两次输入的联系方式不一致'))
    } else {
        callback()
    }
}

const formRules: any = reactive({
    new_password: [
        { required: true, message: '请输入密码', trigger: 'blur' }
    ],
    confirm_password: [
        { required: true, message: '请再次输入密码', trigger: 'blur' },
        { validator: validatePassword, trigger: 'blur' }
    ]
})

const formRulesMobile: any = reactive({
    mobile: [
        { required: true, message: '请输入手机号', trigger: 'blur' }
    ],
    confirm_mobile: [
        { required: true, message: '请再次输入手机号', trigger: 'blur' },
        { validator: validateMobile, trigger: 'blur' }
    ]
})

const handleSubmit = async () => {
    await formRef.value?.validate()
    let data = await requestGameManageInfo(userManageApi.adminUserSecurity, formData);
    popupRef.value?.close()
    if (!data.msg) {
        feedback.msgSuccess('操作成功')
    } else {
        feedback.msgError(data.msg)
    }
    emit('success')
}

const open = (type: number = 0) => {
    mode.value = type
    popupRef.value?.open()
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
}

defineExpose({
    open,
    setFormData
})

onMounted(() => {

});
</script>

<style scoped>
/* 添加自定义样式 */
.custom-upload {
    border: 2px dashed #409EFF;
    border-radius: 8px;
    padding: 10px;
}
</style>