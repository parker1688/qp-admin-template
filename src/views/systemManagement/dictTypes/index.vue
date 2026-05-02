<template>
    <div class="main">
        <el-card class="!border-none" shadow="never">
            <el-form class="mb-[-16px]" :model="formData" :inline="true">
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
                <!-- <el-text class="mt-1 mr-4">共有数据记录 {{ pager.count }}条</el-text> -->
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
                <el-table ref="tableRef" :data="pager.lists" size="large" @selection-change="handleSelectionChange">
                    <el-table-column type="selection" width="55" />
                    <el-table-column label="字典类型" prop="dicts_type_code"
                        width="180" />
                    <el-table-column label="字典标签" prop="dicts_tag" width="180" />
                    <el-table-column label="字典值" prop="dicts_value" width="180" />
                    <el-table-column label="排序" prop="" width="180" />
                    <el-table-column label="状态" prop="status" width="180">
                        <template #default="scope">
                            {{ scope.row.status == 1 ? '启用' : '禁用' }}
                        </template>
                    </el-table-column>

                    <el-table-column label="备注" prop="remarks" width="180" />
                    <el-table-column label="操作" width="400" fixed="right">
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
const route = useRoute()
const type = ref(route.query.type)

const formData = reactive<requsetDataType[systemManageApi.dictsDetailFindByAll]>({
    dicts_type_code: ""//字典英文标识 code，
});

const handleEdit = async (index: number, row: any) => {
    showEdit.value = true;
    await nextTick();
    editRef.value?.open("edit", typeof type.value === 'string' ? type.value : '');
    const rawData = toRaw(row);
    editRef.value?.setFormData(rawData);
}

const { pager, getLists } = usePaging({
    fetchFun: (data) => requestGameManageInfo(systemManageApi.dictsDetailFindByAll, data),
    params: formData,
});

const handleAdd = async (index: number, row: any) => {
    showEdit.value = true;
    await nextTick();
    editRef.value?.open("add", typeof type.value === 'string' ? type.value : '');
}

const handleDelete = async (index: number, row: any) => {
    await feedback.confirm("确定要删除？");
    await requestGameManageInfo(systemManageApi.dictsDetailDelete, { id: row.id });
    feedback.msgSuccess("删除成功");
    getLists();
}

const distsType: Record<string, string> = {
    System_Settings: "系统基本功能",
    Cilent_System_Settings: "客户端统一配置",
    status_code: "状态管理",
    menus_show: "显示状态",
    hot: "置顶状态",
    playGameCondition: "老虎机阀值",
    AutoReview: "自动参数"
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
    addExcel(selectExportArr.value, '后台角色管理', titleArr, 'sheetName')
    tableRef.value.clearSelection()//清除缓存
}

const nameWithKey: Record<string, string> = {

}

onMounted(() => {
    formData.dicts_type_code = typeof type.value === 'string' ? type.value : '';
    getLists();
});

</script>