<template>
    <div class="main">
        <el-card class="!border-none" shadow="never">
            <el-form class="mb-[-16px]" :model="formData" :inline="true">
                <el-form-item class="w-[280px]"  label="字典名称">
                    <el-input  v-model="formData.dicts_name" placeholder="字典名称" clearable />
                </el-form-item>
                <el-form-item class="w-[280px]" label="字典英文标识">
                    <el-input  v-model="formData.dicts_type_code" placeholder="字典英文标识" clearable />
                </el-form-item>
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
                    <el-button type="primary" @click="() => handleAdd(0, {} as any)">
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
                <el-button type="primary" @click="deriveExport">
                    <template #icon>
                        <icon name="el-icon-Plus" />
                    </template>
                    生成EXCEL
                </el-button>
            </el-space>
            <div class="mt-4">
                <el-table ref="tableRef" :data="pager.lists" @selection-change="handleSelectionChange">
                    <el-table-column type="selection" width="55" />
                    <el-table-column label="字典名称" prop="dicts_name" min-width="180" />
                    <el-table-column label="字典类型" min-width="200">
                        <template #default="scope">
                            <el-button type="primary" @click="handleDetails(scope.row.dicts_type_code)" plain>{{
                                scope.row.dicts_type_code }}</el-button>
                        </template>
                    </el-table-column>
                    <el-table-column label="备注" prop="remarks" min-width="400" />
                    <el-table-column label="操作" min-width="200" fixed="right" align="center">
                        <template #default="scope">
                            <el-button size="small" type="warning" @click="handleEdit(scope.$index, scope.row)">
                                修改
                            </el-button>
                            <el-button size="small" type="success" @click="handleDelete(scope.$index, scope.row)">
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

<script lang="ts" setup name="main">
import { requestGameManageInfo, systemManageApi } from "@/api/systemManage";
import { addExcel } from "@/hooks/excel";
import { usePaging } from "@/hooks/usePaging";
import feedback from "@/utils/feedback";
import { useRouter } from "vue-router";
import EditPopup from "./eidt.vue";
const router = useRouter();
const editRef = shallowRef<InstanceType<typeof EditPopup>>();
const showEdit = ref(false);

const formData = reactive<requsetDataType[systemManageApi.dictsFindPage]>({
    dicts_name: "",//字典名称
    dicts_type_code: ""//字典英文标识 code，
});

const handleEdit = async (index: number, row: any) => {
    showEdit.value = true;
    await nextTick();
    editRef.value?.open("edit");
    const rawData = toRaw(row);
    editRef.value?.setFormData(rawData);
}

const { pager, getLists } = usePaging({
    fetchFun: (data) => requestGameManageInfo(systemManageApi.dictsFindPage, data),
    params: formData,
});

const handleSeach = async () => {
    getLists();
}

const handleDetails = async (type: string) => {
    router.push({ path: '/systemManagement/dictTypes', query: { type } });
};

const handleAdd = async (index: number, row: any) => {
    showEdit.value = true;
    await nextTick();
    editRef.value?.open("add");
}

const handleDelete = async (index: number, row: any) => {
    await feedback.confirm("确定要删除？");
    await requestGameManageInfo(systemManageApi.dictsDelete, { id: row.id });
    feedback.msgSuccess("删除成功");
    getLists();
}

const handleRestParams = async () => {
    formData.dicts_name = "";
    formData.dicts_type_code = "";
    getLists();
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
        titleArr.push(nameWithKey[key] || "");
    }
    addExcel(selectExportArr.value, '后台角色管理', titleArr, 'sheetName')
    tableRef.value.clearSelection()//清除缓存
}

const nameWithKey: Record<string, string> = {
    dicts_name: "字典名称",
    dicts_type_code: "字典英文标识",
    remarks: "备注"
}

onMounted(() => {
    getLists();
});

</script>