<template>
	<div class="edit-popup">
		<popup ref="popupRef" :title="popupTitle" :async="true" width="700px" @confirm="handleSubmit"
			@close='handleClose'>
			<el-form ref="formRef" :model="formData" label-width="120px">
				<el-form-item label="入口key" prop="key" :rules="[{ required: true, message: '请选择入口key' }]">
					<el-select v-model="formData.key" placeholder="请选择">
						<el-option label="guide" value="guide" />
						<el-option label="introduce" value="introduce" />
						<el-option label="support" value="support" />
						<el-option label="bet_guide" value="bet_guide" />
						<el-option label="bet_introduce" value="bet_introduce" />
					</el-select>
				</el-form-item>

				<el-form-item label="入口中文名" prop="name" :rules="[{ required: true, message: '请输入入口中文名' }]">
					<el-input v-model="formData.name" placeholder="请输入" />
				</el-form-item>

				<el-form-item label="导航栏配置">

					<div v-for="(item, index) in formData.navItems" :key="index" class="nav-item">
						<el-input v-model="item.name" :placeholder="`${['一', '二', '三', '四', '五'][index]}级导航`"
							style="width: 200px" />
						<Upload v-if="formData.key!='introduce'" v-model="item.image" type="image" :limit="1" :showProgress="false" :multiple="false"
							@change="(url: string) => {
								item.image = url
								item.image_path = url
							}" />
						<el-button type="danger" @click="removeNavItem(index)">删除</el-button>
					</div>
					<el-button type="primary" @click="addNavItem(formData.navItems.length)" :disabled="formData.navItems.length >= 5"
						style="margin-bottom: 20px">
						添加导航 ({{ formData.navItems.length }}/5)
					</el-button>
				</el-form-item>

				<el-form-item label="详情文本">
					<Editor v-model="formData.content"></Editor>
				</el-form-item>
			</el-form>
		</popup>
	</div>
</template>

<script lang="ts" setup>
import { ref, computed, nextTick } from 'vue'
import { cfgListApi, requestGameManageInfo } from "@/api/cfgList";

import Popup from '@/components/popup/index.vue'
import feedback from '@/utils/feedback'
import Editor from '@/components/rich-text/index.vue'


interface NavItem {
	level: number
	name: string
	image: string
	image_path: string
}

interface FormData {
	name: string;
	key: string;
	navItems: NavItem[];
	content: string;
	[key: string]: any; // Add index signature
}

const emit = defineEmits(['success', 'close'])

const popupRef = ref<InstanceType<typeof Popup>>()
const formRef = ref()
const mode = ref<'add' | 'edit'>('add')
const popupTitle = computed(() => {
	return mode.value == 'edit' ? '编辑导航配置' : '新增导航配置'
})

const formData = ref<FormData>({
	id: "",
	key: '',
	name: '',
	navItems: [],
	content: ''
})

const open = (type: 'add' | 'edit') => {
	mode.value = type
	popupRef.value?.open()
}

const setFormData = (data: Partial<FormData>) => {
	for (const key in data) {
		if (data[key] != null && data[key] !== undefined) {
			formData.value[key as keyof FormData] = data[key]!
		}
	}
}

const handleClose = () => {
	emit('close')
}

const addNavItem = (level: number) => {
	if (formData.value.navItems.length >= 5) {
		feedback.msgError('最多只能添加5个导航项')
		return
	}
	formData.value.navItems.push({
		level,
		name: '',
		image: '',
		image_path: ''
	})
}

const removeNavItem = (index: number) => {
	formData.value.navItems.splice(index, 1)
}

const handleSubmit = async () => {
	await formRef.value?.validate()
	const data = {
		id: formData.value.id,
		key: formData.value.key,
		name: formData.value.name,
		data: JSON.stringify({
			navList: formData.value.navItems,
			content: formData.value.content
		})
	}
	if (mode.value == 'edit') {
		await requestGameManageInfo(cfgListApi.editNavConfig, data);
	} else {
		await requestGameManageInfo(cfgListApi.addNavConfig, data);
	}
	feedback.msgSuccess('操作成功');
	popupRef.value?.close();
	emit('success')

}

defineExpose({
	open,
	setFormData
})
</script>

<style scoped>
.nav-item {
	margin-bottom: 10px;
	display: flex;
	width: 100%;
	align-items: center;
	gap: 10px;
}
</style>
