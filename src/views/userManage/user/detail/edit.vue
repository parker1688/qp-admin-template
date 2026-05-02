<template>
    <div class='edit-popup'>
        <popup ref='popupRef' :title='popupTitle' :async='true' width='530px' @confirm='handleSubmit'
            @close='handleClose'>
            <el-form ref='formRef' label-width="auto" :rules='formRules'>
                <el-form-item v-if="mode.valueOf() == 0" label="手机号" prop="str">
                    <el-input class="w-[380px]" v-model='str' placeholder="手机号" clearable />
                </el-form-item>
                <el-form-item v-if="mode.valueOf() == 1" label="真实姓名" prop="str">
                    <el-input class="w-[380px]" v-model='str' placeholder="真实姓名" clearable />
                </el-form-item>
                <el-form-item v-if="mode.valueOf() == 2" label="推广ID" prop="str">
                    <el-input class="w-[380px]" v-model.number='str' placeholder="推广ID" clearable />
                </el-form-item>
            </el-form>
        </popup>
    </div>
</template>
<script lang='ts' setup>
import { requestGameManageInfo, userManageApi } from "@/api/userManage";
import Popup from '@/components/popup/index.vue';
import feedback from '@/utils/feedback';
import type { FormInstance } from 'element-plus';
const emit = defineEmits(['success', 'close'])
const formRef = shallowRef<FormInstance>()
const popupRef = shallowRef<InstanceType<typeof Popup>>()
const mode = ref(0)
const popupTitle = computed(() => {
    return mode.value == 0 ? '修改手机号' : '修改姓名'
})

const userId = ref('')
const str = ref('')

const handleSubmit = async () => {
    await formRef.value?.validate()
    if (mode.value == 1) {
        await requestGameManageInfo(userManageApi.fcUserMaterialUpdateRealName, {
            user_id: userId.value,
            real_name: str.value
        });
    }else if (mode.value == 2) {
        await requestGameManageInfo(userManageApi.fcUserMaterialUpdate, {
            user_id: userId.value,
            agent_invite_code: Number(str.value)
        });
    }
    feedback.msgSuccess('操作成功');
    popupRef.value?.close();
    emit('success')
}

const open = (type: number, Id: string) => {
    mode.value = type;
    userId.value = Id;
    popupRef.value?.open()
}


const formRules: any = reactive({
    str: [
        { required: true, message: '请输入推广ID', trigger: 'blur' },
        { pattern: /^1[0-9]$/, message: '请输入正确的推广ID', trigger: 'blur' }
    ],
    realName: [
        { required: true, message: '请输入真实姓名', trigger: 'blur' },
        { min: 2, max: 20, message: '真实姓名长度应在2到20个字符之间', trigger: 'blur' }
    ]
});

const handleClose = () => {
    emit('close')
}

defineExpose({
    open
})
</script>