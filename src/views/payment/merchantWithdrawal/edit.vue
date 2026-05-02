<template>
    <div class='edit-popup'>
        <popup ref='popupRef' :title='popupTitle' :async='true' width='850px' @confirm='handleSubmit'
            @close='handleClose'>
            <el-form ref='formRef' :model='formData' label-width="auto" :rules='formRules'>
                <el-row>
                    <el-col :span="12">
                        <el-form-item label="支付类型">
                            <el-select class="w-[280px]" v-model="formData.channel_type">
                                <el-option label="微信" :value="1" />
                                <el-option label="银行卡" :value="2" />
                                <el-option label="支付宝" :value="3" />
                                <el-option label="钱包" :value="4" />
                                <el-option label="数字人民币" :value="5" />
                                <el-option label="数字货币" :value="6" />
                            </el-select>
                        </el-form-item>
                    </el-col>
                    <el-col :span="12">
                        <el-form-item label="支付渠道名称">
                            <el-select class="w-[280px]" v-model="formData.channel_name" @change="handleChange"  placeholder="渠道名称">
                        <el-option v-for="option in channelList" :key="option.channel_name" :label="option.channel_name"
                            :value="option.channel_name" />
                    </el-select>
                        </el-form-item>
                    </el-col>
                </el-row>
                <el-row>
                    <el-col :span="12">
                        <el-form-item label="支付渠道编码">
                            <el-input class="w-[280px]" disabled v-model='formData.channel_code' placeholder="请输入支付渠道编码"
                                clearable />
                        </el-form-item>
                    </el-col>
                    <el-col :span="12">
                        <el-form-item label="商户名称">
                            <el-select class="w-[280px]" v-model="formData.merchant_code" placeholder="商户名称">
                                <el-option v-for="option in arrayData" :key="option.merchant_code"
                                    :label="option.merchant_name" :value="option.merchant_code" />
                            </el-select>
                        </el-form-item>
                    </el-col>
                </el-row>
                <el-row>
                    <el-col :span="12">
                        <el-form-item label="最小VIP等级">
                            <el-input class="w-[180px]" v-model.number="formData.min_level" placeholder="请输入最小等级"
                                clearable />
                        </el-form-item>
                    </el-col>
                    <el-col :span="12">
                        <el-form-item label="最大VIP等级">
                            <el-input class="w-[180px]" v-model.number="formData.max_level" placeholder="请输入最大等级"
                                clearable />
                        </el-form-item>
                    </el-col>
                </el-row>
                <el-row>
                    <el-col :span="12">
                        <el-form-item label="最小金额" prop="min_amount">
                            <el-input class="w-[180px]" v-model.number='formData.min_amount' placeholder="请输入最小金额"
                                clearable />
                        </el-form-item>
                    </el-col>
                    <el-col :span="12">
                        <el-form-item label="最大金额" prop="max_amount">
                            <el-input class="w-[180px]" v-model.number='formData.max_amount' placeholder="请输入最大金额"
                                clearable />
                        </el-form-item>
                    </el-col>
                </el-row>
                <el-form-item label="状态">
                    <el-switch class="ml-2" inline-prompt
                        style="--el-switch-on-color: #13ce66; --el-switch-off-color: #ff4949" active-text="启用"
                        inactive-text="禁用" :active-value="1" :inactive-value="2" v-model="formData.status" />
                </el-form-item>
                <el-form-item label="推荐">
                    <el-switch class="ml-2" inline-prompt
                        style="--el-switch-on-color: #13ce66; --el-switch-off-color: #ff4949" active-text="启用"
                        inactive-text="禁用" :active-value="1" :inactive-value="0" v-model="formData.hot" />
                </el-form-item>
                <el-form-item label="排序号">
                    <el-input class="w-[280px]" v-model.number='formData.sort' placeholder="请输入排序号" clearable />
                </el-form-item>
                <el-form-item label="支付策略">
                    <div class="w-full mb-2" v-for="(item, index) in formData.strategy" :key="index">
                        <el-input class="w-[60px] mr-1" v-model.number='item.time' placeholder="分钟" clearable /><span class="mr-3">分钟内</span>
                        <el-input class="w-[60px] mr-1" v-model.number='item.num' placeholder="单数" clearable /><span class="mr-3">单未成功,跳转支付客服。</span> 
                        <el-button type="danger" @click="removeNavItem(index)">删除</el-button>
                    </div>
                    <el-button type="primary" @click="addNavItem(formData.strategy.length)" :disabled="formData.strategy.length >= 5"
						style="margin-bottom: 20px">
						添加策略 ({{ formData.strategy.length }}/5)
					</el-button>
                </el-form-item>
           
            </el-form>
        </popup>
    </div>
</template>
<script lang='ts' setup>
import * as gameManage from "@/api/gameManage";
import { paymentManageApi, requestGameManageInfo } from "@/api/payment";
import Popup from '@/components/popup/index.vue';
import feedback from '@/utils/feedback';
import type { FormInstance } from 'element-plus';
const emit = defineEmits(['success', 'close'])
const formRef = shallowRef<FormInstance>()
const popupRef = shallowRef<InstanceType<typeof Popup>>()
const mode = ref('add')
const arrayData = ref<responseDataType[gameManage.gameManageApi.fcMerchantFindPage][]>([]);
const channelList = ref<responseDataType[paymentManageApi.fcPayChannelSumFindPage][]>([]);
const popupTitle = computed(() => {
    return mode.value == 'edit' ? '编辑支付渠道' : '新增支付渠道'
})

const formData = reactive<requsetDataType[paymentManageApi.fcPayChannelUpdate]>({
    id: "",//	id
    channel_name: "",//	支付渠道名称
    channel_code: "",//	支付渠道code
    channel_type: 1,//	支付渠道类型 1:微信 2:银行卡 3:支付宝 4:钱包 5:数字人民币 6: 数字货币
    status: 1,//	状态 1:正常 2: 禁止
    sort: 0,//	值越大越靠前
    icon: "",//	图标
    min_amount: 0,//	最小金额
    max_amount: 0,//	最大金额
    amount_range: "",//	固定金额框，多个金额用, 隔开
    min_level: 0,//	最低VIP等级
    max_level: 0,//	最高VIP等级
    hot: 1,//	推荐显示 1 显示 0 不显示
    input_amount_display: 0,//	输入金额是否显示 1 显示 0 不显示
    input_name_display: 0,//	输入存款姓名是否显示 1 显示 0 不显示
    input_virtual_pay_address: 0,//	输入虚拟币地址是否显示 1 显示 0 不显示
    input_virtual_pay_show: 0,//	虚拟本地币选择显示 1 显示 0 不显示
    merchant_code: "",
    strategy:[],
});
const addNavItem = (level: number) => {
	if (formData.strategy.length >= 5) {
		feedback.msgError('最多只能添加5个导航项')
		return
	}
	formData.strategy.push({
		time: "",
		num: ""
	})
}
const removeNavItem = (index: number) => {
	formData.strategy.splice(index, 1)
}
const handleSubmit = async () => {
    await formRef.value?.validate()
	// 检查策略数据是否完整
	    if (formData.strategy.some(item => !item.time || !item.num)) {
	        feedback.msgError('请完善所有支付策略信息')
	        return
	    }    
    const str= JSON.stringify(formData.strategy)
    const data:any = {...formData,strategy:str}
    if (mode.value == 'edit') {
        await requestGameManageInfo(paymentManageApi.fcPayChannelUpdate, data);
    } else {
        const { id, ...restData } = data;
        await requestGameManageInfo(paymentManageApi.fcPayChannelSave, restData);
    }
    feedback.msgSuccess('操作成功');
    popupRef.value?.close();
    emit('success')
}

const handleChange = (value: string) => {
  const selected = channelList.value.find(item => item.channel_name === value)
  if (selected) {
    formData.channel_code = selected.channel_code
    formData.channel_name = selected.channel_name
  }
}

const open = (type: string, lists: any[], chanelArr: any[]) => {
    mode.value = type
    arrayData.value = lists;
    channelList.value = chanelArr;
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
    channel_type: [
        {
            required: true,
            message: '请选择支付类型',
            trigger: ['change']
        }
    ],
    channel_name: [
        {
            required: true,
            message: '请输入支付渠道名称',
            trigger: ['blur']
        }
    ],
    channel_code: [
        {
            required: true,
            message: '请输入支付渠道编码',
            trigger: ['blur']
        }
    ],
    status: [
        {
            required: true,
            message: '请选择状态',
            trigger: ['blur']
        }
    ],
    min_amount: [
        {
            required: true,
            message: '请输入最小金额',
            trigger: ['blur']
        }
    ],
    max_amount: [
        {
            required: true,
            message: '请输入最大金额',
            trigger: ['blur']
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