<template>
	<div class="app-container">
		<el-card shadow="never">
			<div class="search-wrap">
				<el-form :inline="true" :model="searchForm" >
					<el-form-item label="商户名称" class="w-[280px]">
						<el-select placeholder="商户选择" v-model="formData.merchant_code">
                        <el-option v-for="item in fcMerchantLists" :key="item.id" :label="item.merchant_name"
                            :value="item.merchant_code" />
                    </el-select>
					</el-form-item>

					<el-form-item>
						<el-button type="primary" @click="getLists">搜索</el-button>
						<el-button type="primary" @click="handleRestParams">重置</el-button>
						<el-button type="primary" @click="handleAdd" v-perms="['activity:checkIn:add']">
							新增
						</el-button>
					</el-form-item>

				</el-form>
			</div>
			<div class="table-wrap">
				<el-table :data="pager.lists" >
					<el-table-column prop="merchant_code" label="商户名" width="" :formatter="formatShopNameType" />
					<el-table-column  label="单次签到奖励" width="" :formatter="formatName1"/>
					<el-table-column  label="月累计签到奖励" width="" :formatter="formatName2" />
					<el-table-column label="操作" width="" fixed="right">
						<template #default="{ row }">
							<el-button type="primary" size="small" v-perms="['activity:checkIn:edit']"
								@click="handleEdit(row)">
								编辑
							</el-button>
							<el-button type="danger" size="small" v-perms="['activity:checkIn:del']"
								@click="handleDelete(row.id)">
								删除
							</el-button>
						</template>
					</el-table-column>
				</el-table>

			</div>
			<div class="flex mt-4 justify-end">
				<pagination v-model="pager" @change="getLists" />
			</div>
		</el-card>
		<edit-popup v-if="showEdit" ref="editRef" @success="getLists" @close="showEdit = false" />
	</div>
</template>

<script lang="ts" setup name="admin">
import { reactive, ref, shallowRef, nextTick, toRaw, onMounted } from 'vue'
import EditPopup from "./edit.vue";
import { usePaging } from "@/hooks/usePaging";
import { requestGameManageInfo, activityApi } from "@/api/activity";
import {
	requestGameManageInfo as requestMerchantInfo,
	gameManageApi
} from '@/api/gameManage'
import feedback from "@/utils/feedback";
const fcMerchantLists = ref<responseDataType[gameManageApi.fcMerchantFindPage][]>([])
const showEdit = ref(false);
const editRef = shallowRef<InstanceType<typeof EditPopup>>();
const formData = reactive<requsetDataType[activityApi.queryCheckInList]>({
	// bonus: "",//	
	merchant_code: ""
});
const { pager, getLists } = usePaging({
	fetchFun: (data) => requestGameManageInfo(activityApi.queryCheckInList, data),
	params: formData
})
const handleMerchantChange=()=>{

}

const getFcMerchantLists = async () => {
	const res = await requestMerchantInfo(gameManageApi.fcMerchantFindPage, { current: 1, pageSize: 500 })
	fcMerchantLists.value = res?.data || []
}

const searchForm = reactive({
	merchant_code: '',
})
const formatList = (_row: any, _column: any, cellValue: string) => {
	let str = ''
	if (cellValue) {
		let data = JSON.parse(cellValue)
		data.navList.map((i: any) => {

			str += i.name + ","
		})
		return str.slice(0, -1)
	}

}
const formatShopNameType = (cellValue: any) => {
	const merchant = fcMerchantLists.value.find((item: any) => item.merchant_code == cellValue.merchant_code);
	return merchant ? merchant.merchant_name : cellValue.merchant_code;
}
const formatName1=(row:any)=>{
	const data = JSON.parse(row.bonus)
	const res = data.filter((i:any)=>i.amount>0)
	const daysArray = res.map((item:any) => item.days.toString()).join(",")
	return daysArray
}
const formatName2=(row:any)=>{
	const data = JSON.parse(row.bonus)
	const res = data.filter((i:any)=>i.extraReward>0)
	const daysArray = res.map((item:any) => item.days.toString()).join(",")
	return daysArray
}
const handleEdit = async (row: any) => {
	showEdit.value = true;
	await nextTick();
	editRef.value?.open("edit");
	const rawData = toRaw(row);
	const item = JSON.parse(rawData.bonus)
	const data = {
		id: rawData.id,
		merchant_code:rawData.merchant_code,
		rewards: item.map((i: any) => {
			return {
				...i
			}

		}),
		// content: item.content
	}
	editRef.value?.setFormData(data);
}

const handleAdd = async () => {
	showEdit.value = true;
	await nextTick();
	editRef.value?.open("add");
}

const handleRestParams = async () => {
	formData.merchant_code = "";
	getLists();
}

const handleDelete = async (id: number) => {
	await feedback.confirm("确定要删除？");
	await requestGameManageInfo(activityApi.delCheckIn, { id: String(id) });
	feedback.msgSuccess("删除成功");
	getLists();
}
onMounted(() => {
	getFcMerchantLists();
	getLists();
});
</script>

<style scoped>
.search-wrap {
	margin-bottom: 20px;
}

.table-wrap {
	margin-top: 20px;
}
</style>