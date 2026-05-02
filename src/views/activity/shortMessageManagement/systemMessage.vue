<template>
    <div class="admin">
        <el-card class="!border-none" shadow="never">
            <el-form ref="formRef" class="mb-[-16px]" :model="formData" :inline="true">
                <el-form-item label="消息类型" prop="type" class="w-[280px]">
                    <el-select v-model="formData.type">
                        <el-option label="全部类型" :value="-1" />
                        <el-option label="首次登录" :value="1" />
                        <el-option label="充值成功" :value="2" />
                        <el-option label="提款失败" :value="3" />
                        <el-option label="提款成功" :value="4" />
                    </el-select>
                </el-form-item>
                <el-form-item label="商户名称" prop="merchant_code" class="w-[280px]">
                    <el-select placeholder="商户选择" v-model="formData.merchant_code">
                        <el-option v-for="item in fcMerchantLists" :key="item.id" :label="item.merchant_name"
                            :value="item.merchant_code" />
                    </el-select>
                </el-form-item>
                <el-form-item>
                    <div class="button-group-spacing">
                        <el-button type="primary" @click="handleSeach">查询</el-button>
                        <el-button type="primary" @click="handleRestParams">重置</el-button>
                        <el-button type="primary" @click="() => handleAdd(0, {} as any)">新增</el-button>
                    </div>
                </el-form-item>
            </el-form>
        </el-card>
        <el-card v-loading="pager.loading" class="mt-4 !border-none" shadow="never">
            <div class="flex">
                <div class="mt-1 mr-4">共有数据记录 {{ pager.count }}条
                    <el-button type="primary" @click="handleRefresh" :loading="isRefreshing">
                        <template #icon>
                            <el-icon>
                                <RefreshRight />
                            </el-icon>
                        </template>
                        刷新
                    </el-button>
                    <el-button v-perms="['activity:shortMessageManagement:down']" type="primary" @click="deriveExport">
                        <template #icon>
                            <icon name="el-icon-Plus" />
                        </template>
                        生成EXCEL
                    </el-button>
                </div>
            </div>
            <div class="mt-4">
                <el-table ref="tableRef" :data="pager.lists"  @selection-change="handleSelectionChange">
                    <el-table-column type="selection" width="55" />
                    <el-table-column label="编号" width="120">
                        <template #default="{ $index }">
                            {{ $index + 1 }}
                        </template>
                    </el-table-column>
                    <el-table-column label="标题" prop="title" width="180" />
                    <el-table-column label="消息内容" prop="content" width="" />
                    <!-- <el-table-column label="用户ID" prop="user_ids" width="180" /> -->
                    <el-table-column label="商户名" prop="merchant_code" :formatter="formatChannelType" width="180" />
                    <el-table-column label="类型" prop="type" :formatter="formatType" width="180" />
                    <el-table-column label="状态" prop="status" width="120">
                        <template #default="{ row }">
                            <el-switch v-model="row.status" class="ml-2" inline-prompt
                                v-perms="['gameManage:gameList:check']"
                                style="--el-switch-on-color: #13ce66; --el-switch-off-color: #ff4949" active-text="开启"
                                inactive-text="关闭" @change="handleSwitchOutChange(row)" :active-value="1"
                                :inactive-value="0" />
                        </template>
                    </el-table-column>
                    <el-table-column label="弹窗显示" prop="is_popup" width="120">
                        <template #default="{ row }">
                            <el-switch v-model="row.is_popup" class="ml-2" inline-prompt
                                v-perms="['gameManage:gameList:check']"
                                style="--el-switch-on-color: #13ce66; --el-switch-off-color: #ff4949" active-text="开启"
                                inactive-text="关闭" @change="handleSwitchOutChange(row)" :active-value="1"
                                :inactive-value="0" />
                        </template>
                    </el-table-column>
                    <el-table-column label="自动保存" prop="is_keep" width="120">
                        <template #default="{ row }">
                            <el-switch v-model="row.is_keep" class="ml-2" inline-prompt
                                v-perms="['gameManage:gameList:check']"
                                style="--el-switch-on-color: #13ce66; --el-switch-off-color: #ff4949" active-text="开启"
                                inactive-text="关闭" @change="handleSwitchOutChange(row)" :active-value="1"
                                :inactive-value="0" />
                        </template>
                    </el-table-column>
                    <el-table-column label="操作" width="200" fixed="right" align="center">
                        <template #default="{ row }">
                            <el-button type="primary" size="small" @click="handleEdit(row)"
                                v-perms="['activity:shortMessageManagement:edit']">
                                编辑
                            </el-button>
                            <el-button type="danger" v-perms="['activity:shortMessageManagement:del']" size="small"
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
import { activityApi, requestGameManageInfo } from "@/api/activity";
import * as gameManage from "@/api/gameManage";
import { addExcel } from "@/hooks/excel";
import { usePaging } from "@/hooks/usePaging";
import cache from "@/utils/cache";
import feedback from "@/utils/feedback";
import EditPopup from "./systemEdit.vue";
const showEdit = ref(false);
const editRef = shallowRef<InstanceType<typeof EditPopup>>();
const isInitialized = ref(false);
const fcMerchantLists = ref<responseDataType[gameManage.gameManageApi.fcMerchantFindPage][]>([])


const formData = reactive<requsetDataType[activityApi.fcSiteMessageSystemFindPage]>({
    type: -1,//	类型（-1 全部；1 首次登录; 2 充值成功; 3 提款失败; 4 提款成功）
    merchant_code: ""//	商户code
});

const { pager, getLists } = usePaging({
    fetchFun: (data) => requestGameManageInfo(activityApi.fcSiteMessageSystemFindPage, data),
    params: formData
});

const getFcMerchantLists = async () => {
    const res = await gameManage.requestGameManageInfo(gameManage.gameManageApi.fcMerchantFindPage, {
        current: 1,
        pageSize: 500
    })
    fcMerchantLists.value = res?.data || []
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
    addExcel(selectExportArr.value, '系统短消息', titleArr, 'sheetName')
    tableRef.value.clearSelection()//清除缓存
}

const nameWithKey: Record<string, string> = {
    id: "组ID",
    merchant_code: "商户code",
    user_ids: "发送玩家ID",
    type: "类型",
    title: "标题",
    content: "内容",
    is_popup: "是否弹窗",
    is_keep: "是否保留",
    create_time: "创建时间",
    update_time: "修改时间",
    status: "状态",
}

const formatChannelType = (_row: any, _column: any, cellValue: string) => {
    return fcMerchantLists.value.find((item: responseDataType[gameManage.gameManageApi.fcMerchantFindPage]) => item.merchant_code === cellValue)?.merchant_name || '未知类型';
}

const formatType = (_row: any, _column: any, cellValue: number) => {
    switch (cellValue) {
        case 1:
            return '首次登录';
        case 2:
            return '充值成功';
        case 3:
            return '提款失败';
        case 4:
            return '提款成功';
    }
}

const handleSeach = async () => {
    getLists();
}

const handleRestParams = async () => {
    formData.type = -1;
    formData.merchant_code = "";
    getLists();
}


const handleAdd = async (_index: number, _row: any) => {
    showEdit.value = true;
    await nextTick();
    editRef.value?.open("add");
}


const handleEdit = async (row: any) => {
    showEdit.value = true;
    await nextTick();
    editRef.value?.open("edit");
    const rawData = toRaw(row);
    editRef.value?.setFormData(rawData);
}

const handleDelete = async (id: number) => {
    await feedback.confirm("确定要删除？");
    await requestGameManageInfo(activityApi.fcSiteMessageSystemDelete, { id: String(id) });
    feedback.msgSuccess("删除成功");
    getLists();
};

const handleSwitchOutChange = async (row: any) => {
    if (!isInitialized.value) return;
    try {
        await requestGameManageInfo(
            activityApi.fcSiteMessageSystemUpdate,
            toRaw(row)
        )
        feedback.msgSuccess("状态更新成功")
        getLists()
    } catch (e) {
        // 失败时回滚状态
        feedback.msgError("状态更新失败")
    }
}

const isRefreshing = ref(false);

const handleRefresh = async () => {
    isRefreshing.value = true;
    try {
        await getLists();
    } finally {
        isRefreshing.value = false;
    }
};


onMounted(() => {
    getFcMerchantLists()
    getLists().then(() => {
        isInitialized.value = true;
    });
});

// 定义组件名称
defineOptions({
    name: "systemMessage"
});
</script>

<style scoped>
.button-group-spacing {
    margin-left: 26px;
    /* 设置间距 */
}
</style>