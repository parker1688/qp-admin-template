<template>
    <div class="main">
        <el-card class="!border-none" shadow="never">
            <el-form class="mb-[-16px]" :model="formData" :inline="true">
                <el-form-item class="w-[280px]" label="支付类型">
                    <el-select  v-model="formData.channel_type">
                        <el-option label="全部" :value="0" />
                        <el-option label="微信" :value="1" />
                        <el-option label="银行卡" :value="2" />
                        <el-option label="支付宝" :value="3" />
                        <el-option label="钱包" :value="4" />
                        <el-option label="数字人民币" :value="5" />
                        <el-option label="数字货币" :value="6" />
                    </el-select>
                </el-form-item>
                <el-form-item  class="w-[280px]" label="渠道名称">
                    <el-input  v-model="formData.channel_name" placeholder="请输入渠道名称" clearable />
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
                    <el-button type="primary" @click="() => handleAdd()" v-perms="['payment:channel:add']">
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
                <el-button type="primary" @click="deriveExport" v-perms="['payment:channel:down']">
                    <template #icon>
                        <icon name="el-icon-Plus" />
                    </template>
                    生成EXCEL
                </el-button>
            </el-space>
            <div class="mt-4">
                <el-table ref="tableRef" :data="pager.lists" @selection-change="handleSelectionChange">
                    <el-table-column type="selection" width="55" />
                    <el-table-column label="支付类型" prop="channel_type" width="180" :formatter="formatChannelType" />
                    <el-table-column label="支付渠道名称" prop="channel_name" min-width="180" />
                    <el-table-column label="支付渠道码" prop="channel_code" min-width="180" />
                    <el-table-column label="排序号" prop="sort" sortable :sort-method="sortStatus" min-width="100"  />
                    <el-table-column label="最小VIP等级" prop="min_level" width="180" />
                    <el-table-column label="最大VIP等级" prop="max_level" width="180" />
                    <el-table-column label="最小值" prop="min_amount" width="180" />
                    <el-table-column label="最大值" prop="max_amount" width="180" />
                    <el-table-column label="推荐" prop="hot" width="180">
                        <template #default="{ row }">
                            <el-switch class="ml-2" inline-prompt v-perms="['payment:channel:check']"
                                style="--el-switch-on-color: #13ce66; --el-switch-off-color: #ff4949" active-text="启用"
                                inactive-text="禁用" :active-value="1" :inactive-value="0"
                                @change="handleSwitchChange(row)" v-model="row.hot" />
                        </template>
                    </el-table-column>
                    <el-table-column label="状态" prop="status" width="180">
                        <template #default="{ row }">
                            <el-switch class="ml-2" inline-prompt v-perms="['payment:channel:check']"
                                style="--el-switch-on-color: #13ce66; --el-switch-off-color: #ff4949" active-text="启用"
                                inactive-text="禁用" :active-value="1" :inactive-value="2" v-model="row.status"
                                @change="handleSwitchChange(row)" />
                        </template>
                    </el-table-column>
                    <el-table-column label="操作" width="200" fixed="right" align="center">
                        <template #default="scope">
                            <el-button size="small" type="primary" v-perms="['payment:channel:edit']" @click="handleEdit(scope.$index, scope.row)">
                                编辑
                            </el-button>
                            <el-button size="small" type="danger" v-perms="['payment:channel:del']" @click="handleDelete(scope.$index, scope.row)">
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

import { paymentManageApi, requestGameManageInfo } from "@/api/payment";
import { addExcel } from "@/hooks/excel";
import { usePaging } from "@/hooks/usePaging";
import feedback from "@/utils/feedback";
import { useRouter } from "vue-router";
import EditPopup from "./edit.vue";
const router = useRouter();
const editRef = shallowRef<InstanceType<typeof EditPopup>>();
const showEdit = ref(false);
const isInitialized = ref(false);

const formData = reactive<requsetDataType[paymentManageApi.fcPayChannelSumFindPage]>({
    channel_name: '',
    channel_type: undefined,
    status: undefined,
});

const { pager, getLists } = usePaging({
    fetchFun: (data) => requestGameManageInfo(paymentManageApi.fcPayChannelSumFindPage, data),
    params: formData,
});

const sortStatus = (a: any, b: any) => {
    return b.sort - a.sort;
}

const handleEdit = async (index: number, row: any) => {
    showEdit.value = true;
    await nextTick();
    editRef.value?.open("edit");
    const rawData = toRaw(row);
    editRef.value?.setFormData(rawData);
}

const handleAdd = async (index?: number, row?: any) => {
    showEdit.value = true;
    await nextTick();
    editRef.value?.open("add");
}

const handleDelete = async (index: number, row: any) => {
    await feedback.confirm("确定要删除？");
    await requestGameManageInfo(paymentManageApi.fcPayChannelSumDelete, { id: row.id });
    feedback.msgSuccess("删除成功");
    getLists();
}

const formatChannelType = (_row: any, _column: any, cellValue: number) => {
    switch (cellValue) {
        case 1:
            return '微信';
        case 2:
            return '银行卡';
        case 3:
            return '支付宝';
        case 4:
            return '钱包';
        case 5:
            return '数字人民币';
        case 6:
            return '数字货币';
        default:
            return '未知支付类型';
    }
}

const tableRef = ref()
const selectExportArr = ref<any>([])
//选择功能
const handleSelectionChange = (data: responseDataType[paymentManageApi.fcPayChannelSumFindPage][]) => {
    selectExportArr.value = data;
}

const handleSeach = async () => {
    getLists();
}

const handleRestParams = async () => {
    formData.channel_name = '';
    formData.channel_type = undefined;
    formData.status = undefined,
        getLists();
}

const handleSwitchChange = async (row: any) => {
    if (!isInitialized.value) return;
    try {
        await requestGameManageInfo(
            paymentManageApi.fcPayChannelSumUpdate,
            toRaw(row)
        )
        feedback.msgSuccess("状态更新成功")
        getLists()
    } catch (e) {
        feedback.msgError("状态更新失败")
    }
}

//批量导出xlsx
const deriveExport = async () => {
    const titleArr: string[] = [];
    if (selectExportArr.value.length <= 0) return;
    for (const key of Object.keys(selectExportArr.value[0])) {
        console.log(key)
        titleArr.push(nameWithKey[key] || "");
    }
    addExcel(selectExportArr.value, '支付渠道', titleArr, 'sheetName')
    tableRef.value.clearSelection()//清除缓存
}

const nameWithKey: Record<string, string> = {
    id: "id",
    channel_name: "支付渠道名称",
    channel_code: "支付渠道code",
    channel_type: "支付渠道类型",
    status: "状态",
    sort: "排序",
    icon: "图标",
    min_amount: "最小金额",
    max_amount: "最大金额",
    amount_range: "固定金额框",
}

onMounted(() => {
    getLists().then(() => {
        isInitialized.value = true;
    });
});

</script>