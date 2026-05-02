<template>
    <div class='edit-popup'>
        <popup ref='popupRef' :title='popupTitle' :async='true' width='800px' @confirm='handleSubmit'
            @close='handleClose'>
            <el-form ref='formRef' :model='formData' label-width="auto" :rules='formRules'>
                <el-form-item class="w-[280px]" label="商户选择">
                    <el-select placeholder="商户选择" v-model="formData.merchant_code">
                        <el-option v-for="item in fcMerchantLists" :key="item.merchant_code" :label="item.merchant_name"
                            :value="item.merchant_code" />
                    </el-select>
                </el-form-item>
                <el-form-item label="标签名称" prop="min_bet_amount">
                    <el-input class="w-[380px]" v-model.number='formData.min_bet_amount' placeholder="请输入打码数量"
                        clearable />
                </el-form-item>
                <el-form-item label="玩家ID集合" prop="min_bet_amount">
                    <el-input-tag v-model="permsList" class="w-[380px]" @change="permsChange" placeholder="玩家ID集合" />
                </el-form-item>
                <el-form-item label="颜色" prop="level">
                    <EnhancedColorPicker class="w-[380px]" :options="statusOptions" shape="circle"
                        @option-selected="handleStatusSelected" />
                </el-form-item>
                <el-form-item label="标签条件：" prop="">
                    <RangeInput style="margin-bottom: 15px;" titleLabel="1.过去90天总充值：" :min-limit="0" :max-limit="10000"
                        :required="true" @range-change="handleRangeChange"
                        @validation-change="handleValidationChange" />
                    <RangeInput style="margin-bottom: 15px;" titleLabel="2.过去30天平均单笔充值：" :min-limit="0"
                        :max-limit="10000" :required="true" @range-change="handleRangeChange"
                        @validation-change="handleValidationChange" />
                    <RangeInput style="margin-bottom: 15px;" titleLabel="3.最后登录时间：" :min-limit="0" :max-limit="10000"
                        :required="true" @range-change="handleRangeChange"
                        @validation-change="handleValidationChange" />
                    <RangeInput style="margin-bottom: 15px;" titleLabel="4.过去90天财务杀率：" :min-limit="0" :max-limit="10000"
                        :required="true" @range-change="handleRangeChange"
                        @validation-change="handleValidationChange" />
                    <RangeInput style="margin-bottom: 15px;" titleLabel="5.过去30天投注倍数：" :min-limit="0" :max-limit="10000"
                        :required="true" @range-change="handleRangeChange"
                        @validation-change="handleValidationChange" />
                    <RangeInput style="margin-bottom: 15px;" titleLabel="6.账号注册至今天数：" :min-limit="0" :max-limit="10000"
                        :required="true" @range-change="handleRangeChange"
                        @validation-change="handleValidationChange" />
                    <RangeInput style="margin-bottom: 15px;" titleLabel="7.过去30天福利占充值比：" :min-limit="0"
                        :max-limit="10000" :required="true" @range-change="handleRangeChange"
                        @validation-change="handleValidationChange" />
                    <RangeInput style="margin-bottom: 15px;" titleLabel="8.玩家重复：" :min-limit="0" :max-limit="10000"
                        :required="true" @range-change="handleRangeChange"
                        @validation-change="handleValidationChange" />
                </el-form-item>

                <el-form-item label="启用开关" prop="is_display" width="100" align="center">
                    <el-switch class="ml-2" inline-prompt
                        style="--el-switch-on-color: #13ce66; --el-switch-off-color: #ff4949" active-text="显示"
                        inactive-text="隐藏" :active-value="1" :inactive-value="2"  />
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
import useUserStore from "@/stores/modules/user";
// @ts-ignore
import EnhancedColorPicker from '@/components/color-list/index.vue';
// @ts-ignore
import RangeInput from '@/components/range-input/index.vue'

const currentRange = ref({ min: null, max: null })
const isValid = ref(false)

const handleRangeChange = (range: any) => {
    currentRange.value = range
}

const handleValidationChange = (valid: any) => {
    isValid.value = valid
}

const permsList = ref([]) //权限列表
const emit = defineEmits(['success', 'close'])
const formRef = shallowRef<FormInstance>()
const popupRef = shallowRef<InstanceType<typeof Popup>>()
const mode = ref('add')
const fcMerchantLists = computed(() => (useUserStore() as any).merchantLists)
const popupTitle = computed(() => {
    return mode.value == 'edit' ? '编辑标签' : '新增标签'
})

const statusOptions = [
    { color: '#FF5733', label: '高' },
    { color: '#FFC733', label: '中' },
    { color: '#33FF57', label: '低' },
    { color: '#3385FF', label: '无' },
]

const currentStatus = ref({})

const handleStatusSelected = (option: any) => {
    currentStatus.value = option
}

const formData = reactive<any>({

});


const permsChange = (it: any) => {

}

const handleSubmit = async () => {
    // await formRef.value?.validate()
    // if (mode.value == 'edit') {
    //     await requestGameManageInfo(userManageApi.fcVipUpdate, formData);
    // } else {
    //     const { id, ...restData } = formData;
    //     await requestGameManageInfo(userManageApi.fcVipSave, restData);
    // }
    // feedback.msgSuccess('操作成功');
    // popupRef.value?.close();
    // emit('success')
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