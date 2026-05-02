<template>
    <div class="admin">
        <el-card class="!border-none" shadow="never">
            <el-form ref="formRef" class="mb-[-16px]" :model="formData" :inline="true">
                <!-- <el-form-item label="类型标识" prop="notify_flag" class="w-[320px]">
                    <el-select  v-model="formData.notify_flag">
                        <el-option label="充值成功" value="depositSuccess" />
                        <el-option label="提现成功" value="WithdrawSuccess" />
                        <el-option label="提现失败" value="WithdrawFail" />
                    </el-select>
                </el-form-item> -->
                <el-form-item label="邮件标题" prop="title" class="w-[320px]">
                    <el-input v-model="formData.title" placeholder="请输入邮件标题" />
                </el-form-item>
                <el-form-item>
                    <el-button type="primary" @click="handleSeach">查询</el-button>
                    <el-button type="primary" @click="handleRestParams">重置</el-button>
                    <el-button type="primary" @click="() => handleAdd(0, {} as any)"
                        v-perms="['activity:shortMessageManagement:add']">添加</el-button>
                </el-form-item>
            </el-form>
        </el-card>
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
                    <el-button v-perms="['activity:shortMessageManagement:down']" type="primary" @click="deriveExport">
                        <template #icon>
                            <icon name="el-icon-Plus" />
                        </template>
                        生成EXCEL
                    </el-button>
                </div>
            </div>
            <div class="mt-4">
                <el-table ref="tableRef" :data="pager.lists" size="large" @selection-change="handleSelectionChange">
                    <el-table-column type="selection" width="55" />
                    <!-- <el-table-column label="编号" width="120">
                        <template #default="{ $index }">
                            {{ $index + 1 }}
                        </template>
                    </el-table-column> -->
                    <el-table-column label="模板标题" width="180" prop="title" />
                    <el-table-column label="模板内容" width="580" prop="content"  align="center"/>
                    <!-- <el-table-column label="类型" width="180" prop="notify_flag" :formatter="formatType" /> -->
                    <el-table-column label="操作" width="240" fixed="right" align="center">
                        <template #default="{ row }">
                            <el-button type="primary" size="small" @click="handleEdit(row)"
                                v-perms="['activity:shortMessageManagement:edit']">
                                编辑
                            </el-button>
                            <el-button type="danger" size="small" @click="handleDelete(row.id)"
                                v-perms="['activity:shortMessageManagement:del']">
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
import EditPopup from "./edit.vue";
import { usePaging } from "@/hooks/usePaging";
import feedback from "@/utils/feedback";
import { toRaw } from 'vue';
import { requestGameManageInfo, activityApi } from "@/api/activity";
import { addExcel } from "@/hooks/excel";
import { formatter } from "element-plus";
const showEdit = ref(false);
const editRef = shallowRef<InstanceType<typeof EditPopup>>();


const formData = reactive<requsetDataType[activityApi.mailTemplateFindPage]>({
    title: "",//	标题
});

const { pager, getLists } = usePaging({
    fetchFun: (data) => requestGameManageInfo(activityApi.mailTemplateFindPage, data),
    params: formData,
});


const formatType = (_row: any, _column: any, cellValue: string) => {
    switch (cellValue) {
        case "depositSuccess":
            return '充值成功';
        case "WithdrawSuccess":
            return '提现成功';
        case "WithdrawFail":
            return '提现失败';
    }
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
    addExcel(selectExportArr.value, '系统模板', titleArr, 'sheetName')
    tableRef.value.clearSelection()//清除缓存
}

const nameWithKey: Record<string, string> = {
    id: "id",
    title: "模板标题",
    content: "模板内容",
}

const handleAdd = async (_index: number, _row: any) => {
    showEdit.value = true;
    await nextTick();
    editRef.value?.open("add");
}

const handleSeach = async () => {
    getLists();
}

const handleRestParams = async () => {
    formData.title = "";
    getLists();
}

const handleDelete = async (id: number) => {
    await feedback.confirm("确定要删除？");
    await requestGameManageInfo(activityApi.mailTemplateDelete, { id: String(id) });
    feedback.msgSuccess("删除成功");
    getLists();
};

const handleEdit = async (row: any) => {
    showEdit.value = true;
    await nextTick();
    editRef.value?.open("edit");
    const rawData = toRaw(row);
    editRef.value?.setFormData(rawData);
}

onMounted(() => {
    getLists();
});

const isRefreshing = ref(false);

const handleRefresh = async () => {
    isRefreshing.value = true;
    try {
        await getLists();
    } finally {
        isRefreshing.value = false;
    }
};


// 定义组件名称
defineOptions({
    name: "MessageTemplate"
});
</script>