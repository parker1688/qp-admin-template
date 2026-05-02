<template>
    <div class='edit-popup'>
        <popup ref='popupRef' :title='popupTitle' :async='true' width='900px' @confirm='handleSubmit'
            @close='handleClose'>
            <el-form ref='formRef' :model='formData' label-width="auto" :rules='formRules'>
                <el-form-item label="场馆名" prop="merchant_code" class="w-[60%]">
                    <el-select class="w-[280px]" placeholder="商馆选择" v-model="formData.merchant_code"
                        @change="handleVenueChange">
                        <el-option v-for="item in fcMerchantLists" :key="item.merchant_code" :label="item.merchant_name"
                            :value="item.merchant_code" />
                    </el-select>
                </el-form-item>
                <el-form-item label="活动类型" prop="promotion_type" class="w-[60%]">
                    <el-select  v-model="formData.promotion_type">
                        <!-- <el-option label="限时活动" :value="1" />
                        <el-option label="存款活动" :value="2" />
                        <el-option label="日常活动" :value="3" /> -->
                        <el-option label="新会员专区" :value="4" />
                        <el-option label="热门活动" :value="5" />
                        <el-option label="电子优惠" :value="6" />
                        <el-option label="棋牌优惠" :value="7" />
                        <el-option label="捕鱼优惠" :value="8" />
                        <el-option label="视讯优惠" :value="9" />
                        <el-option label="安装引导" :value="10" />
						<el-option label="回血包" :value="11" />
						<el-option label="红包雨" :value="12" />
                    </el-select>
                </el-form-item>
                <el-form-item label="活动名称" prop="title" class="w-[60%]">
                    <el-input v-model='formData.title'  placeholder='请输入活动名称' clearable />
                </el-form-item>
                <el-form-item label="弹窗显示" prop="" v-if="formData.promotion_type<=10">
                    <el-checkbox-group :max="1">
                        <el-checkbox v-model="checked2">显示</el-checkbox>
                        <el-checkbox v-model="checked2">隐藏</el-checkbox>
                    </el-checkbox-group>
                </el-form-item>
                <el-form-item label="活动排序" prop="sort" class="w-[60%]">
                    <el-input  v-model.number="formData.sort" />
                </el-form-item>
                <el-row v-if="formData.promotion_type!=11">
                    <el-col :span="12">
                        <el-form-item label="活动图片" prop="promotion_img">
                            <upload @change="(url: string) => handleUploadChange(url, 1)"
                                v-model="formData.promotion_img" type="image" :limit="1" :showProgress="false"
                                :multiple="false" />
                        </el-form-item>
                    </el-col>
                    <el-col :span="12">
                        <el-form-item label="H5 banner图片" prop="h5_img">
                            <upload @change="(url: string) => handleUploadChange(url, 2)" v-model="formData.h5_img"
                                type="image" :limit="1" :showProgress="false" :multiple="false" />
                        </el-form-item>
                    </el-col>
                </el-row>
                <el-row v-if="formData.promotion_type==12">
                    <el-col :span="12">
                        <el-form-item label="活动图片链接" prop="link">
                            <el-input placeholder="请输入活动链接地址" class="w-[280px]" v-model="formData.link" />
                        </el-form-item>
                    </el-col>
                    <el-col :span="12">
                        <el-form-item label="H5 banner图片链接" prop="h5_link">
                            <el-input placeholder="请输入banner链接地址" class="w-[280px]" v-model="formData.h5_link" />
                        </el-form-item>
                    </el-col>
                </el-row>
                <el-row >
                    <el-col :span="formData.promotion_type>11?12:24"  >
                        <el-form-item  label="活动详情" prop="content" :class="{'w-[60%]':formData.promotion_type<=11}">
                            <el-input placeholder="请输入活动详情" v-model="formData.content" />
                        </el-form-item>
                    </el-col>
				
                    <el-col :span="12" v-if="formData.promotion_type==12">
                        <el-form-item label="H5 banner详情" prop="">
                            <el-input placeholder="banner详情" v-model="formData.h5_content"  class="w-[280px]" />
                        </el-form-item>
                    </el-col>
                </el-row>
				<el-form-item v-if="formData.promotion_type==11" label="阶段详情" prop="" class="w-[60%]">
				    <el-input  v-model="formData.stage_content" />
				</el-form-item>
				<div v-if="formData.promotion_type==11" class="w-[60%]">
					<el-form-item label="礼包样式" prop="">
					    <el-select v-model="formData.gift_style" >
					        <el-option label="样式一" :value="1" />
					        <el-option label="样式二" :value="2" />
					        <el-option label="样式三" :value="3" />
						</el-select>
					</el-form-item>
					<el-form-item label="充值余额比≤" prop="recharge_balance_ratio">
					    <el-input placeholder="请输入充值余额比，保留两位小数" v-model="formData.recharge_balance_ratio"/>
					</el-form-item>
					<el-form-item label="余额≤" prop="" >
					    <el-input  v-model.number="formData.balance" />
					</el-form-item>
					<el-form-item label="注册时间" prop="">
					    <el-date-picker  type="datetimerange" :shortcuts="shortcuts" start-placeholder="活动开始时间" end-placeholder="活动结束时间"
					        v-model="registTime" @change="handleDate2Change"  >
					        <template #range-separator>
					            <el-icon><arrow-right /></el-icon>
					        </template>
					    </el-date-picker>
					</el-form-item>
					<el-form-item label="首冲金额≥" prop="">
					    <el-input  v-model.number="formData.first_recharge_amount"/>
					</el-form-item>
					<el-form-item label="奖励金额" prop="">
					    <el-input  v-model.number="formData.bonus_amount"/>
					</el-form-item>
				</div>
					
				<div v-if="formData.promotion_type==12" class="borderbox pt-3 pr-3 mb-4" v-for="item,index in hdsjd" :key="index">
                <el-form-item :label="'活动时间段'+(index+1)" >
					<el-col :span="20">
						<el-time-picker  is-range value-format="HH:mm:ss" start-placeholder="活动开始时间" end-placeholder="活动结束时间"
						   v-model="hdsjd[index].sj">
						    <template #range-separator>
						        <el-icon><arrow-right /></el-icon>
						    </template>
						</el-time-picker>
					</el-col>
						<!-- <el-col :span="4"><el-form-item v-if="index>0" class="float-right"><el-button type="danger" >删除</el-button></el-form-item></el-col> -->
						
                </el-form-item>
				<div class="close" v-if="index>0" @click="removeTime(index)"><el-icon size="30" color="#f56c6c"><CircleCloseFilled /></el-icon></div>
				<el-row v-for="it,idx in item.other">
				    <el-col :span="12">
				        <el-form-item label="金额区间" >
							<el-row>
				            <el-input class="w-[120px]"  v-model="item.other[idx].area[0]"/>&nbsp;&nbsp;-&nbsp;&nbsp;
							 <el-input class="w-[120px]" v-model="item.other[idx].area[1]"/>
							 </el-row>
				        </el-form-item>
				    </el-col>
				    <el-col :span="8">
				        <el-form-item label="概率" >
							<el-row>
				            <el-input class="w-[100px]"  v-model.number="item.other[idx].trans">
								
							</el-input> <div class="ml-2">%</div>
							</el-row>
				        </el-form-item>
				    </el-col>
					<el-col :span="4"><el-form-item v-if="idx>0" class="float-right"><el-button plain type="danger" @click="removeMoney(item.other,idx)">删除</el-button></el-form-item></el-col>
				</el-row>
				<el-form-item label=" "><el-button type="primary" plain @click="addMoney(item)">插入金额/概率</el-button></el-form-item>
				</div>	
				<el-form-item label=" " v-if="formData.promotion_type==12"><el-button type="primary" @click="addTime">新增时间段</el-button></el-form-item>
				<el-row v-if="formData.promotion_type>=11">
					<el-form-item label="开启状态" prop="status">
					    <el-radio-group v-model="formData.status" >
					        <el-radio :value="1">开启</el-radio>
					        <el-radio :value="2">关闭</el-radio>
					    </el-radio-group>
					</el-form-item>
				</el-row>
				<el-form-item v-if="formData.promotion_type==11" label="活动周期" prop="status"  >
				    <el-radio-group  v-model="formData.cycle">
				        <el-radio :value="0">长期</el-radio>
				        <el-radio :value="1">自然日</el-radio>
						<el-radio :value="2">自然周</el-radio>
						<el-radio :value="3">自然月</el-radio>
				    </el-radio-group>
				</el-form-item>
				<el-form-item label="活动时间" prop="maintain_start" v-if="formData.promotion_type>=11" class="w-[60%]">
				    <el-date-picker  type="datetimerange" :shortcuts="shortcuts" start-placeholder="活动开始时间" end-placeholder="活动结束时间"
				        v-model="dateRange" @change="handleDateChange"  >
				        <template #range-separator>
				            <el-icon><arrow-right /></el-icon>
				        </template>
				    </el-date-picker>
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
import { formatDate,shortcuts,validateComplexRanges } from '@/utils/util'
import type { FormInstance } from 'element-plus'
const emit = defineEmits(['success', 'close'])
const formRef = shallowRef<FormInstance>()

const popupRef = shallowRef<InstanceType<typeof Popup>>()
const mode = ref('add')
const fcMerchantLists = ref<responseDataType[gameManage.gameManageApi.fcMerchantFindPage][]>([]);
const checked2 = ref(true)
const dateRange = ref<[Date | null, Date | null]>([null, null]);
const registTime = ref<[Date | null, Date | null]>([null, null]);

const it =()=>{
	 return{
		area:[0,0],
		trans:0
	}
		
	}
const popupTitle = computed(() => {
    return mode.value == 'edit' ? '编辑活动' : '添加活动'
})

const hdsjd=ref([{sj:["0,0,0","0,0,0"],other:[{...it()}]}])
const ejgl=ref([])
const formData = reactive<requsetDataType[activityApi.fcPromotionInfoUpdate]>({
    id: "",//	id
    title: "",//	活动名称，模糊查询
    content: "",//	活动内容
    promotion_type: 4,//	活动类型 1. 限时活动 2. 存款活动 3 日常活动
    status: 1,//	活动状态 1:开启 2: 关闭
    promotion_img: "",//	活动图片
    h5_img: "",//	h5图片
    link: "",//	web跳转链接
    h5_link: "",//	h5跳转链接
    sort: 0,//	排序，默认从大到小
    start_time: "",//	活动开始时间
    end_time: "",//	活动结束时间
    create_time: "",//	创建时间
    update_time: "",//	修改时间
    create_by: "",//	创建人
    update_by: "",//	修改人
    merchant_code: "",//	商户code
	h5_content:"", //活动h5详情
	gift_style:1, //礼包样式（1 样式1；2 样式2；3 样式3）
	stage_content:"",  //阶段详情
    recharge_balance_ratio:0, //充值余额比
	balance:0, //余额
	first_recharge_amount:0,//首充金额
	bonus_amount:0 ,//奖励金额
	reg_start_time:"",
	reg_end_time:"",
	cycle:0, //活动周期（0 永久；1 自然日；2 自然周；3 自然月）
	//date_range_data:"" //活动时间段（json字符串）
})

const formRules: any = reactive({
    title: [
        { required: true, message: '活动名称不能为空', trigger: 'blur' },
        { max: 11, message: '活动名称长度不能超过11个字符', trigger: 'blur' }
    ],
    merchant_code: [
        { required: true, message: '请选择场馆', trigger: 'change' }
    ],
    promotion_type: [
        { required: true, message: '请选择活动类型', trigger: 'change' }
    ],
    sort: [
        { required: true, message: '请输入活动排序', trigger: 'blur' },
        { type: 'number', min: 0, message: '福利倍数必须为非负数', trigger: 'blur' }
    ],
    content: [
        { required: true, message: '请输入活动详情', trigger: 'blur' }
    ],
	recharge_balance_ratio:[
		{ required: true, message: '请输入充值余额比', trigger: 'blur' },
		   { validator: (rule: any, value: any, callback: Function) => {
		         if (value === '' || value === null || value === undefined) {
		           callback();
		           return;
		         }
		         
		         // 检查是否为数字
		         if (isNaN(value)) {
		           callback(new Error('充值余额比应为数字'));
		           return;
		         }
		         
		         // 检查是否大于等于0
		         if (Number(value) < 0) {
		           callback(new Error('充值余额比不能小于0'));
		           return;
		         }
		         
		         // 检查是否有两位小数
		         const decimalPart = value.toString().split('.')[1];
		         if (decimalPart && decimalPart.length > 2) {
		           callback(new Error('充值余额比最多保留两位小数'));
		           return;
		         }
		         
		         callback();
		       },
		       trigger: 'blur'
		     }
	],
	
    // start_time: [
    //     { required: true, message: '请选择活动时间', trigger: 'change' }
    // ],
    // end_time: [
    //     { required: true, message: '请选择活动时间', trigger: 'change' }
    // ]
})

const handleSubmit = async () => {
	let data:any ={...formData}
	if(data.recharge_balance_ratio){
		data.recharge_balance_ratio=parseFloat(data.recharge_balance_ratio)
	}
    await formRef.value?.validate()
	if(formData.promotion_type==12){  //红包雨
		const res = validateComplexRanges(hdsjd.value)
		if(!res.isValid){
			feedback.alert(res.messages as any);
			return
		}else{
			data.date_range_data= JSON.stringify(hdsjd.value) 
		}
	}
	
    data.update_time =  formatDate(new Date());
    if (mode.value == 'edit') {
        await requestGameManageInfo(activityApi.fcPromotionInfoUpdate, data);
    } else {
        let { id, ...params } = data;
        await requestGameManageInfo(activityApi.fcPromotionInfoSave, params);
    }
    popupRef.value?.close()
    feedback.msgSuccess('操作成功')
    emit('success')
}

const addTime=()=>{
	hdsjd.value.push({sj:["0,0,0","0,0,0"],other:[{...it()}]})
}
const addMoney=(item:any)=>{
	item.other.push({...it,area:[]})
}
const removeTime = (index:any) => {
	hdsjd.value.splice(index, 1)
}
const removeMoney=(item:any,index:number)=>{
	item.splice(index, 1)
}
const handleUploadChange = (url: string, type: number) => {
    if (type == 1) {
        formData.promotion_img = url || "";
    } else {
        formData.h5_img = url || "";
    }
}

const handleDateChange = (val: Event | [Date, Date] | null | undefined) => {
    if (Array.isArray(val) && val[0] && val[1]) {
        formData.start_time = formatDate(val[0]);
        formData.end_time = formatDate(val[1]);
    } else {
        formData.start_time = '';
        formData.end_time = '';
    }
};
const handleDate2Change = (val: Event | [Date, Date] | null | undefined) => {
    if (Array.isArray(val) && val[0] && val[1]) {
        formData.reg_start_time = formatDate(val[0]);
        formData.reg_end_time = formatDate(val[1]);
    } else {
        formData.reg_start_time = '';
        formData.reg_end_time = '';
    }
};

const handleVenueChange = (selectedValue: string) => {
    const selectedVenue = fcMerchantLists.value.find(item => item.id === selectedValue);
    if (selectedVenue) {
        formData.merchant_code = selectedVenue.merchant_code;
    }
};

const open = (type = 'add') => {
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
    if (formData.start_time && formData.end_time) {
        dateRange.value = [new Date(formData.start_time), new Date(formData.end_time)];
    } else {
        dateRange.value = [null, null];
    }
	if (formData.reg_start_time && formData.reg_end_time) {
	    registTime.value = [new Date(formData.reg_start_time), new Date(formData.reg_end_time)];
	} else {
	    registTime.value = [null, null];
	}
		if(formData.promotion_type==12){
			hdsjd.value=JSON.parse(data.date_range_data)
		}
}

const getfcMerchantLists = async () => {
    await gameManage.requestGameManageInfo(gameManage.gameManageApi.fcMerchantFindPage, {}).then((res) => {
        fcMerchantLists.value = res.data;
    });
}

defineExpose({
    open,
    setFormData
})

onMounted(() => {
    getfcMerchantLists();
});
</script>
<style>
	.borderbox{
		border: 1px dashed #ddd;
		border-radius: 4px;
		position: relative;
	}
	.close{
		position: absolute;
		right:-12px;
		top:-12px;
		cursor: pointer;
	}
</style>
