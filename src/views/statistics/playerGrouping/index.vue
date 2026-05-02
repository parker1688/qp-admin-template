<template>
    <div class="admin">
        <el-card class="!border-none" shadow="never">
            <el-form class="mb-[-16px]" :model="formData" :inline="true">
                <el-form-item prop="merchant_code" class="w-[280px]">
                    <el-select v-model="formData.merchant_code" placeholder="商户选择">
                        <el-option v-for="item in fcMerchantVenueLists" :key="item.id" :label="item.merchant_name"
                            :value="item.merchant_code" />
                    </el-select>
                </el-form-item>
                <el-form-item class="w-[280px]" label="组名" prop="group_name">
                    <el-input v-model="formData.group_name" placeholder="请输入渠道名称" clearable />
                </el-form-item>
                <el-form-item>
                    <el-button type="primary" @click="handleSeach">搜索</el-button>
                </el-form-item>
                <el-form-item>
                    <el-button type="primary" @click="resetParams">重置</el-button>
                </el-form-item>
                <el-form-item>
                    <el-button type="primary" v-perms="['statistics:playerGrouping:add']" @click="() => handleAdd(0, 0)">添加</el-button>
                </el-form-item>
            </el-form>
        </el-card>
        <el-space class="mt-[20px] ml-[20px]" wrap>
            <el-text class="mx-1">暂无玩家分组记录</el-text>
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
            <el-card class="!border-none" shadow="never">
                <el-table :ref="tableRef" :data="pager.lists" height="auto" @selection-change="handleSelectionChange">
                    <el-table-column label="商户" prop="merchant_code" :formatter="formatShopNameType" width="" />
                    <el-table-column label="组别名称" prop="group_name" width="" />
                    <el-table-column label="分组内用户ID" prop="data" :formatter="parseStr" width="" />
                    <el-table-column label="操作" fixed="right" align="center">
                        <template #default="{ row }">
                            <el-button type="danger" size="small" v-perms="['statistics:playerGrouping:del']" @click="handleDelete(row.id)">
                                删除
                            </el-button>
                            <el-button type="primary" size="small" v-perms="['statistics:playerGrouping:edit']" @click="handleEdit(row)">
                                编辑
                            </el-button>
                        </template>
                    </el-table-column>
                </el-table>
                <div class="flex mt-4 justify-end">
                    <pagination v-model="pager" @change="getLists" />
                </div>
            </el-card>
        </div>
        <edit-popup v-if="showEdit" ref="editRef" @success="getLists" @close="showEdit = false" />
    </div>

</template>

<script lang="ts" setup name="admin">
import * as gameManage from "@/api/gameManage";
import { statisticsApi, requestGameManageInfo } from "@/api/statistics";
import { addExcel } from "@/hooks/excel";
import { usePaging } from "@/hooks/usePaging";
import EditPopup from "./edit.vue";
import feedback from "@/utils/feedback";
const router = useRouter();
const editRef = shallowRef<InstanceType<typeof EditPopup>>();
const showEdit = ref(false);
const fcMerchantVenueLists = ref<responseDataType[gameManage.gameManageApi.fcMerchantFindPage][]>([]);
const dateRange = ref<Date | null>(null);
const selectType = ref(0);
const formData = reactive<requsetDataType[statisticsApi.userGroupFindPage]>({
    merchant_code: "",//	商户code
    group_name: "",//	组名称
});

const { pager, getLists } = usePaging({
    fetchFun: (data) => requestGameManageInfo(statisticsApi.userGroupFindPage, data),
    params: formData,
});

const resetParams = () => {
    formData.merchant_code = "";
    formData.group_name = "";
    getLists();
}
const handleSeach = async () => {
    getLists();
}

const handleDelete = async (id: number) => {
    await feedback.confirm("确定要删除？");
    await requestGameManageInfo(statisticsApi.userGroupDelete, { id: id });
    feedback.msgSuccess("删除成功");
    getLists();
};

const formatShopNameType = (cellValue: any) => {
    const merchant = fcMerchantVenueLists.value.find((item:any) => item.merchant_code == cellValue.merchant_code);
    return merchant ? merchant.merchant_name : '';
}

const parseStr  = (cellValue: any) => {
    return JSON.parse(cellValue.data).join(",");
}

const getFcMerchantVenueLists = async () => {
    await gameManage.requestGameManageInfo(gameManage.gameManageApi.fcMerchantFindPage, {}).then((res) => {
        fcMerchantVenueLists.value = res.data;
    });
}

const handleAdd = async (index: number, row: number) => {
    showEdit.value = true;
    await nextTick();
    editRef.value?.open("add");
}

const handleEdit = async (row: any) => {
    showEdit.value = true;
    await nextTick();
    editRef.value?.open("edit");
    const data = toRaw(row);
    editRef.value?.setFormData(data);
}


const tableRef = ref()
const selectExportArr = ref<any>([])
//选择功能
const handleSelectionChange = (data: any) => {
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
    addExcel(selectExportArr.value, '综合报表', titleArr, 'sheetName')
    tableRef.value.clearSelection()//清除缓存
}

const nameWithKey: Record<string, string> = {

}

onMounted(() => {
    getLists();
    getFcMerchantVenueLists();
});
</script>


<style scoped>
.fixed-card {
    position: sticky;
    top: 20px;
    margin-top: 10px;
    width: 280px;
    z-index: 1000;
    box-shadow: 0 2px 12px 0 rgba(0, 0, 0, 0.1);
    max-height: calc(100vh - 100px);
    overflow-y: auto;
    float: right;
}

.stats-container {
    padding: 12px;
}

.stat-item {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin: 8px 0;
    font-size: 14px;
}

.label {
    color: #606266;
    margin-right: 15px;
}

.value {
    color: #409eff;
    font-weight: 600;
    width: 80px;
    text-align: right;
}
</style>