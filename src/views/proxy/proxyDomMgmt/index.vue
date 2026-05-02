<template>
    <div class="admin">
        <el-card class="!border-none" shadow="never">
            <el-form ref="formRef" class="mb-[-16px]" :model="formData" :inline="true">
                <el-form-item class="w-[280px]" label="商户选择">
                    <el-select placeholder="商户选择" v-model="formData.merchant_code">
                        <el-option v-for="item in fcMerchantLists" :key="item.merchant_code" :label="item.merchant_name"
                            :value="item.merchant_code" />
                    </el-select>
                </el-form-item>
                <el-form-item label="类型" prop="type" class="w-[280px]">
                    <el-select v-model="formData.type" placeholder="类型">
                        <el-option label="官网" :value="1" />
                        <el-option label="推广" :value="2" />
                    </el-select>
                </el-form-item>
                <el-form-item label="推广ID" prop="invite_code" class="w-[280px]">
                    <el-input v-model="formData.invite_code" placeholder="请输入推广ID" />
                </el-form-item>
                <el-form-item label="域名短码" prop="short_link" class="w-[280px]">
                    <el-input v-model="formData.short_link" placeholder="请输入域名" />
                </el-form-item>
                <el-form-item>
                    <div class="button-group-spacing">
                        <el-button type="primary" @click="handleSeach">查询</el-button>
                        <el-button type="primary" @click="handleRestParams">重置</el-button>
                        <el-button type="primary" @click="() => handleAdd()"
                            v-perms="['proxy:proxyDomMgmt:add']">新增代理域名</el-button>
                    </div>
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
                </div>
            </div>
            <div class="mt-4">
                <el-table ref="tableRef" :data="pager.lists" @selection-change="handleSelectionChange">
                    <el-table-column label="推广ID" min-width="180" prop="invite_code" :formatter="formatCode" />
                    <el-table-column label="ID类型" min-width="180" prop="type" :formatter="formatType" />
                    <el-table-column label="商户名" min-width="180" prop="merchant_name" />
                    <el-table-column label="推广专属域名" min-width="180" prop="domain" />
                    <el-table-column label="域名短码" min-width="180" prop="short_link" />
                    <el-table-column label="跳转后域名" min-width="180" prop="jump_link" />
                    <el-table-column label="状态" min-width="180" prop="status">
                        <template #default="{ row }">
                            <el-switch class="ml-2" inline-prompt v-perms="['proxy:proxyDomMgmt:check']"
                                style="--el-switch-on-color: #13ce66; --el-switch-off-color: #ff4949" active-text="启用"
                                inactive-text="禁用" :active-value="1" :inactive-value="2" v-model="row.status"
                                @change="handleSwitchState(row)" />
                        </template>
                    </el-table-column>
                    <el-table-column label="操作" min-width="180" fixed="right">
                        <template #default="scope">
                            <el-button size="small" type="primary" v-perms="['proxy:proxyDomMgmt:edit']"
                                @click="handleEdit(scope.row)">
                                编辑
                            </el-button>
                            <el-button size="small" type="danger" v-perms="['proxy:proxyDomMgmt:del']"
                                @click="handleDelete(scope.row.id)">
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
import { addExcel } from "@/hooks/excel";
import { requestGameManageInfo, proxyApi } from "@/api/proxy";
import useUserStore from "@/stores/modules/user";
const showEdit = ref(false);
const editRef = shallowRef<InstanceType<typeof EditPopup>>();
const isInitialized = ref(false);
const fcMerchantLists = computed(() => (useUserStore() as any).merchantLists)

const formData = reactive<requsetDataType[proxyApi.fcAgentDomainFindPage]>({
    merchant_code: "",//	包网商户code
    status: undefined,//	状态 1:开启 2: 关闭
    invite_code: undefined,//	推广码
    short_link: "",//	域名
    type: undefined,//	类型 
});


const { pager, getLists } = usePaging({
    fetchFun: (data) => requestGameManageInfo(proxyApi.fcAgentDomainFindPage, data),
    params: formData
});

const handleAdd = async (_index?: number, _row?: any) => {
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

const formatType = (cellValue: any) => {
    switch (cellValue.type) {
        case 1:
            return "官网";
        case 2:
            return "推广";
        default:
            return "未知";
    }
}
const formatCode = (cellValue: any) => {
    return cellValue.invite_code ? cellValue.invite_code : cellValue.agent_id;
}


const handleSwitchState = async (row: any) => {
    if (!isInitialized.value) return;
    try {
        isInitialized.value = false;
        await requestGameManageInfo(proxyApi.fcAgentDomainUpdate, toRaw(row)).then(() => {
            feedback.msgSuccess("状态更新成功")
            getLists().then(() => {
                isInitialized.value = true;
            });
        })
    } catch (e) {
        // 失败时回滚状态
        row.status = row.status == 1 ? 1 : 2;
        feedback.msgError("状态更新失败")
    }
}

const handleSeach = async () => {
    getLists();
}

const handleRestParams = async () => {
    formData.merchant_code = "";
    formData.status = undefined;
    formData.invite_code = undefined;
    formData.short_link = "";
    getLists();
}

const handleDelete = async (id: number) => {
    await feedback.confirm("确定要删除？");
    await requestGameManageInfo(proxyApi.fcAgentDomainDelete, { id: String(id) });
    feedback.msgSuccess("删除成功");
    getLists();
};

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
    addExcel(selectExportArr.value, '后台角色管理', titleArr, 'sheetName')
    tableRef.value.clearSelection()//清除缓存
}

const nameWithKey: Record<string, string> = {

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
    getLists().then(() => {
        isInitialized.value = true;
    });
});
</script>
