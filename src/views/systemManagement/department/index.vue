<template>
    <div class="main">
        <el-card class="!border-none" shadow="never">
            <el-form class="mb-[-16px]" :model="formData" :inline="true">
                <el-form-item class="w-[280px]" label="启停" prop="status">
                    <el-select v-model="formData.status">
                        <el-option label="启用" :value="1" />
                        <el-option label="停用" :value="0" />
                    </el-select>
                </el-form-item>
                <!-- <el-form-item label='商户名' class="w-[280px]">
                    <el-select placeholder="商馆选择" v-model="formData.merchant_code">
                        <el-option v-for="item in fcMerchantLists" :key="item.merchant_code" :label="item.merchant_name"
                            :value="item.merchant_code" />
                    </el-select>
                </el-form-item> -->
                <el-form-item>
                    <el-button type="primary" @click="handleSeach">
                        <template #icon>
                            <el-icon>
                                <Search />
                            </el-icon>
                        </template>
                        搜索
                    </el-button>
                </el-form-item>
                <el-form-item>
                    <el-button type="primary" @click="handleRestParams">
                        <template #icon>
                            <el-icon>
                                <RefreshRight />
                            </el-icon>
                        </template>
                        重置
                    </el-button>
                </el-form-item>
                <el-form-item>
                    <el-button type="primary" @click="() => handleAdd()" v-perms="['systemManagement:department:add']">
                        <template #icon>
                            <icon name="el-icon-Plus" />
                        </template>
                        新增
                    </el-button>
                </el-form-item>
            </el-form>
        </el-card>
        <el-card class="mt-4 !border-none" shadow="never">
            <el-space class="ml-[20px]" wrap>
                <el-text class="mt-1 mr-4">共有数据记录 {{ pager.count }}条</el-text>
                <el-button type="primary" @click="getLists">
                    <template #icon>
                        <el-icon>
                            <RefreshRight />
                        </el-icon>
                    </template>
                    刷新
                </el-button>
                <!-- <el-button type="primary" @click="deriveExport">
                    <template #icon>
                        <icon name="el-icon-Plus" />
                    </template>
                    生成EXCEL
                </el-button> -->
            </el-space>
            <div class="mt-4">
                <el-table :data="pager.lists"  @selection-change="handleSelectionChange">
                    <el-table-column type="selection" width="55" />
                    <el-table-column label="部门名称" prop="department_name" min-width="180" />
                    <el-table-column label="上级部门id" prop="parent_id" min-width="180" />
                    <el-table-column label="备注" prop="remarks" min-width="180" />
                    <el-table-column label="排序" prop="sort" sortable :sort-method="sortStatus" min-width="180" />
                    <el-table-column label="状态" prop="status" min-width="180">
                        <template #default="{ row }">
                            <span :style="{ color: row.status == 1 ? 'green' : 'red' }">
                                {{ row.status ? '启用' : '停用' }}
                            </span>
                        </template>
                    </el-table-column>
                    <el-table-column label="操作" min-width="300" fixed="right" align="center">
                        <template #default="scope">
                            <el-button size="small" type="warning" @click="handleEdit(scope.$index, scope.row)" v-perms="['systemManagement:department:edit']">
                                修改
                            </el-button>
                            <el-button size="small" type="success" @click="handleDelete(scope.$index, scope.row)" v-perms="['systemManagement:department:del']">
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
import { requestGameManageInfo, systemManageApi } from "@/api/systemManage";
import { addExcel } from "@/hooks/excel";
import { usePaging } from "@/hooks/usePaging";
import feedback from "@/utils/feedback";
import { useRouter } from "vue-router";
import EditPopup from "./eidt.vue";
import useUserStore from "@/stores/modules/user";
const fcMerchantLists = computed(() => (useUserStore() as any).merchantLists)
const router = useRouter();
const editRef = shallowRef<InstanceType<typeof EditPopup>>();
const showEdit = ref(false);

const formData = reactive<requsetDataType[systemManageApi.departmentFindPage]>({
    status: undefined,
    merchant_code:""
});


const handleEdit = async (index: number, row: any) => {
    showEdit.value = true;
    await nextTick();
    editRef.value?.open("edit");
    const rawData = toRaw(row);
    editRef.value?.setFormData(rawData);
}

const { pager, getLists } = usePaging({
    fetchFun: (data) => requestGameManageInfo(systemManageApi.departmentFindPage, data),
    params: formData,
});

const handleSeach = async () => {
    getLists();
}

const handleAdd = async (index?: number, row?: any) => {
    showEdit.value = true;
    await nextTick();
    editRef.value?.open("add");
}

const handleDelete = async (index: number, row: any) => {
    await feedback.confirm("确定要删除？");
    await requestGameManageInfo(systemManageApi.departmentDelete, { id: row.id });
    feedback.msgSuccess("删除成功");
    getLists();
}

const handleRestParams = async () => {
    formData.status = undefined;
    formData.merchant_code = "";
    getLists();
}

const sortStatus = (a: any, b: any) => {
    return b.sort - a.sort;
}

const tableRef = ref()
const selectExportArr = ref<any>([])
//选择功能
const handleSelectionChange = (data: responseDataType[systemManageApi.adminUserFindPage][]) => {
    selectExportArr.value = data;
}

//批量导出xlsx
const deriveExport = async () => {
    const titleArr: string[] = [];
    if (selectExportArr.value.length <= 0) return;
    for (const key of Object.keys(selectExportArr.value[0])) {
        console.log(key)
        titleArr.push(nameWithKey[key] || "");
    }
    addExcel(selectExportArr.value, '后台部门管理', titleArr, 'sheetName')
    tableRef.value.clearSelection()//清除缓存
}

const nameWithKey: Record<string, string> = {
    id: "ID",
    department_name: "部门名称",
    parent_id: "上级部门id",
    remarks: "备注",
    sort: "菜单排序",
    status: "状态 1 启用 0: 停用"
}

onMounted(() => {
    getLists();
});

</script>
