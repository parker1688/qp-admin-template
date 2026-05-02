<template>
	<div class="edit-popup">
		<popup ref="popupRef" :title="popupTitle" :async="true" width="900px" @confirm="handleSubmit"
			@close='handleClose'>
			<el-form ref="formRef" :model="formData" label-width="120px">
				<el-form-item label="商户名称" class="w-[280px]">
					<el-select placeholder="商户选择" v-model="formData.merchant_code">
						<el-option v-for="item in fcMerchantLists" :key="item.id" :label="item.merchant_name"
							:value="item.merchant_code" />
					</el-select>
				</el-form-item>
				<div v-for="(item, index) in formData.rewards" :key="index" class="reward-item">
					<el-form-item :label="`天数：`" :prop="'rewards.' + index + '.days'" label-position="left">
						<el-input-number v-model="item.days" :min="1" :max="maxDays" disabled
							controls-position="right"></el-input-number>
					</el-form-item>

					<el-form-item label="投注金额≥：" :prop="'rewards.' + index + '.amount'" label-position="left">
						<el-input-number v-model="item.amount" :min="0" controls-position="right"></el-input-number>
					</el-form-item>

					<el-form-item label="奖励金额：" :prop="'rewards.' + index + '.reward'" label-position="left">
						<el-input-number v-model="item.reward" :min="0" controls-position="right"></el-input-number>
					</el-form-item>

					<el-form-item label="其他奖励：" :prop="'rewards.' + index + '.extraReward'" label-position="left">
						<el-input-number v-model="item.extraReward" :min="0"
							controls-position="right"></el-input-number>
					</el-form-item>

					<el-form-item label="奖励图标：" label-position="left">
						<Upload v-model="item.icon" type="image" :limit="1"
							:showProgress="false" :multiple="false" @change="(url: string) => {
								item.icon = url
							}" />
					</el-form-item>

					<el-button v-if="index >= 7" @click="removeReward(index)" type="danger">删除</el-button>
				</div>
				<el-form-item>
					<el-button type="primary" @click="addReward"
						:disabled="formData.rewards.length >= maxDays">新增天数</el-button>
				</el-form-item>

			</el-form>
		</popup>
	</div>
</template>

<script lang="ts" setup>
import { ref, computed, nextTick, onMounted } from 'vue'
import { activityApi, requestGameManageInfo } from "@/api/activity";
import {
	requestGameManageInfo as requestMerchantInfo,
	gameManageApi
} from '@/api/gameManage'
import Popup from '@/components/popup/index.vue'
import feedback from '@/utils/feedback'
const fcMerchantLists = ref<responseDataType[gameManageApi.fcMerchantFindPage][]>([])
const now = new Date()
const maxDays = computed(() => new Date(now.getFullYear(), now.getMonth() + 1, 0).getDate())

interface Item {
	days: string;
	amount: string;
	reward: string;
	extraReward: string;
	icon: string;
}

interface FormData {
	id: string;
	merchant_code: string;
	rewards: Item[];
}

const emit = defineEmits(['success', 'close'])

const popupRef = ref<InstanceType<typeof Popup>>()
const formRef = ref()
const mode = ref<'add' | 'edit'>('add')
const popupTitle = computed(() => {
	return mode.value == 'edit' ? '编辑签到' : '新增签到'
})

const formData = ref({
	id: "",
	merchant_code: '',
	rewards: Array.from({ length: 7 }, (_, i) => ({
		days: i + 1,
		amount: 0,
		reward: 0,
		extraReward: 0,
		icon: ''
	}))
})
const removeReward = (index) => {
	formData.value.rewards.splice(index, 1)
}
const addReward = () => {
	if (formData.value.rewards.length < maxDays.value) {
		const lastDay = formData.value.rewards[formData.value.rewards.length - 1].days
		formData.value.rewards.push({
			days: lastDay + 1,
			amount: 0,
			reward: 0,
			extraReward: 0,
			icon: ''
		})
	}
}
const open = (type: 'add' | 'edit') => {
	mode.value = type
	popupRef.value?.open()
}

const getFcMerchantLists = async () => {
	const res = await requestMerchantInfo(gameManageApi.fcMerchantFindPage, { current: 1, pageSize: 500 })
	fcMerchantLists.value = res?.data || []
}

const setFormData = (data: any) => {
	
	for (const key in data) {
		if (data[key] != null && data[key] !== undefined) {
			formData.value[key as keyof FormData] = data[key]!
		}
	}
}

const handleClose = () => {
	emit('close')
}




const handleSubmit = async () => {
	await formRef.value?.validate()
	const data = {
		id: formData.value.id,
		merchant_code: formData.value.merchant_code,
		bonus: JSON.stringify(formData.value.rewards)
	}

	if (mode.value == 'edit') {
		await requestGameManageInfo(activityApi.editCheckIn, data);
	} else {
		await requestGameManageInfo(activityApi.saveCheckIn, data);
	}
	feedback.msgSuccess('操作成功');
	popupRef.value?.close();
	emit('success')

}

defineExpose({
	open,
	setFormData
})

onMounted(() => {
	getFcMerchantLists()
})
</script>

<style lang="scss" scoped>
.nav-item {
	margin-bottom: 10px;
	display: flex;
	width: 100%;
	align-items: center;
	gap: 10px;
}

.reward-item {
	display: flex;
	flex-wrap: wrap;
	align-items: center;
	margin-bottom: 10px;
	padding: 10px;
	border:1px solid #ddd;
	border-radius: 4px;
	position: relative;

	.el-form-item {
		display: flex;
		margin-right: 5px;
		margin-bottom: 0;
		flex-direction: column;
		align-items: flex-start;

		/* 左对齐 */
		.el-input-number {
			width: 90px !important;
		}
	}

}
</style>
