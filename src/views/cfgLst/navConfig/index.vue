<template>
	<div class="app-container">
		<el-card shadow="never">
			<div class="search-wrap">
				<el-form :inline="true" :model="searchForm">
					<el-form-item label="入口位置">
						<el-input v-model="formData.key" placeholder="请输入" clearable />
					</el-form-item>
					<el-form-item label="入口中文名">
						<el-input v-model="formData.name" placeholder="请输入" clearable />
					</el-form-item>
					<el-form-item>
						<el-button type="primary" @click="getLists">搜索</el-button>
						<el-button type="primary" @click="handleRestParams">重置</el-button>
						<el-button type="primary" @click="handleAdd" v-perms="['cfgLst:navConfig:add']">
							新增
						</el-button>
					</el-form-item>

				</el-form>
			</div>
			<div class="table-wrap">
				<el-table :data="pager.lists">
					<el-table-column prop="key" label="入口位置" min-width="220" />
					<el-table-column prop="name" label="入口中文名" min-width="220" />
					<el-table-column prop="data" label="导航栏" min-width="220" :formatter="formatList" />
					<el-table-column label="操作" min-width="280" fixed="right">
						<template #default="{ row }">
							<el-button type="primary" size="small" v-perms="['cfgLst:navConfig:edit']"
								@click="handleEdit(row)">
								编辑
							</el-button>
							<el-button type="danger" size="small" v-perms="['cfgLst:navConfig:del']"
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
import { requestGameManageInfo, cfgListApi } from "@/api/cfgList";
import feedback from "@/utils/feedback";

const showEdit = ref(false);
const editRef = shallowRef<InstanceType<typeof EditPopup>>();
const formData = reactive<requsetDataType[cfgListApi.queryNavConfig]>({
	key: "",//	
	name: ""
});
const { pager, getLists } = usePaging({
	fetchFun: (data) => requestGameManageInfo(cfgListApi.queryNavConfig, data),
	params: formData
})


const searchForm = reactive({
	key: '',
	name: ''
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
const handleEdit = async (row: any) => {
	showEdit.value = true;
	await nextTick();
	editRef.value?.open("edit");
	const rawData = toRaw(row);
	const item = JSON.parse(rawData.data)
	const data = {
		id:rawData.id,
		name: rawData.name,
		key: rawData.key,
		navItems: item.navList.map((i: any) => {
			return {
				level: i.level,
				name: i.name,
				image: i.image,
				image_path: i.image_path
			}

		}),
		content: item.content
	}
	editRef.value?.setFormData(data);
}

const handleAdd = async () => {
	showEdit.value = true;
	await nextTick();
	editRef.value?.open("add");
}

const handleRestParams = async () => {
	formData.key = "";
	formData.name = "";
	getLists();
}

const handleDelete = async (id: number) => {
	await feedback.confirm("确定要删除？");
	await requestGameManageInfo(cfgListApi.delNavConfig, { id: String(id) });
	feedback.msgSuccess("删除成功");
	getLists();
}
onMounted(() => {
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