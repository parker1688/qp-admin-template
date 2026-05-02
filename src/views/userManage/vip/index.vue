<template>
    <div class="admin">
        <el-card v-loading="" class="mt-4 !border-none" shadow="never">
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
                    <el-button v-perms="['userManage:vip:down']" type="primary" @click="deriveExport">
                        <template #icon>
                            <icon name="el-icon-Plus" />
                        </template>
                        生成EXCEL
                    </el-button>
                    <el-button type="primary" @click="() => handleAdd(0, {} as any)" v-perms="['userManage:vip:add']">
                        新增
                    </el-button>
                </div>
            </div>
            <div class="mt-4">
                <el-table ref="tableRef" :data="pager.lists" size="large" @selection-change="handleSelectionChange">
                    <el-table-column type="selection" width="55" />
                    <el-table-column label="vip等级" prop="vip_name" min-width="120" />
                    <el-table-column label="vip层级" prop="level" min-width="120" />
                    <el-table-column label="晋级打码数量" prop="min_bet_amount" min-width="120" />
                    <el-table-column label="晋级奖励（元）" prop="upgrade_gift" min-width="150" />
                    <el-table-column label="周俸禄（元）" prop="weekly_gift" min-width="120" />
                    <el-table-column label="月俸禄（元）" prop="monthly_gift" min-width="120" />
                    <el-table-column label="操作" min-width="200" fixed="right" align="center">
                        <template #default="{ row }">
                            <el-button type="primary" size="small" v-perms="['userManage:vip:edit']"
                                @click="handleEdit(row)">
                                编辑
                            </el-button>
                            <el-button type="danger" size="small" v-perms="['userManage:vip:del']"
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
import { list, detail } from "@/api/user";
import EditPopup from "./edit.vue";
import { usePaging } from "@/hooks/usePaging";
import feedback from "@/utils/feedback";
import { useRouter } from "vue-router";
import { toRaw } from 'vue';
import { addExcel } from "@/hooks/excel";
import { formatter } from "element-plus";
import { userManageApi, requestGameManageInfo } from "@/api/userManage";

const showEdit = ref(false);
const editRef = shallowRef<InstanceType<typeof EditPopup>>();
const formData = reactive<requsetDataType[userManageApi.fcVipFindPage]>({
});

const { pager, getLists } = usePaging({
    fetchFun: (data) => requestGameManageInfo(userManageApi.fcVipFindPage, data),
    params: formData
});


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
    addExcel(selectExportArr.value, 'vip', titleArr, 'sheetName')
    tableRef.value.clearSelection()//清除缓存
}

const nameWithKey: Record<string, string> = {
    id: "工单编号",
    vip_name: "vip名称",
    level: "vip等级",
    min_bet_amount: "晋级打码流水",
    upgrade_gift: "升级礼金",
    weekly_gift: "周俸禄",
    monthly_gift: "月俸禄",
    yearly_gift: "年俸禄",
    create_by: "创建人",
    update_by: "修改人",
    create_time: "创建时间",
    update_time: "修改时间",
    merchant_code: "商户code",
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

const handleSeach = async () => {
}

const handleRestParams = async () => {
}

const handleDelete = async (id: number) => {
    await feedback.confirm("确定要删除？");
    await requestGameManageInfo(userManageApi.fcVipDelete, { id: String(id) });
    feedback.msgSuccess("删除成功");
    getLists();
};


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
    getLists();
});
</script>
