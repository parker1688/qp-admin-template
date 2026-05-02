<template>
    <div class="main">
        <el-card class="!border-none" shadow="never">
            <el-form class="mb-[-16px]" :model="formData" :inline="true">
                <el-form-item label="标识" class="w-[280px]">
                    <el-input v-model="formData.app_key" placeholder="app_key" clearable />
                </el-form-item>
                <el-form-item prop="merchant_code" label="商户" class="w-[280px]">
                    <el-select v-model="formData.merchant_code" placeholder="商户选择" clearable>
                        <el-option v-for="item in fcMerchantList" :key="item.merchant_code" :label="item.merchant_name"
                            :value="item.merchant_code" />
                    </el-select>
                </el-form-item>
                <el-form-item>
                    <el-button type="primary" @click="handleSearch">
                        <template #icon><el-icon><Search /></el-icon></template>
                        搜索
                    </el-button>
                </el-form-item>
                <el-form-item>
                    <el-button type="primary" @click="handleReset">
                        <template #icon><el-icon><RefreshRight /></el-icon></template>
                        重置
                    </el-button>
                </el-form-item>
                <el-form-item>
                    <el-button type="primary" @click="handleAdd" v-perms="['domain:siteLinkManage:add']">
                        <template #icon><icon name="el-icon-Plus" /></template>
                        添加
                    </el-button>
                </el-form-item>
            </el-form>
        </el-card>
        <el-card class="mt-4 !border-none" shadow="never">
            <el-space class="ml-[20px]" wrap>
                <el-text class="mt-1 mr-4">共有数据记录 {{ pager.count }} 条</el-text>
                <el-button type="primary" @click="getLists">
                    <template #icon><el-icon><RefreshRight /></el-icon></template>
                    刷新
                </el-button>
            </el-space>
            <div class="mt-4">
                <el-table :data="pager.lists">
                    <el-table-column label="标识(app_key)" prop="app_key" width="180" />
                    <el-table-column label="描述" prop="content" width="160" />
                    <el-table-column label="链接(app_link)" prop="app_link" show-overflow-tooltip />
                    <el-table-column label="图片地址" prop="img_link" show-overflow-tooltip width="180" />
                    <el-table-column label="下载地址" prop="download_link" show-overflow-tooltip width="180" />
                    <el-table-column label="商户" prop="merchant_code" width="120" />
                    <el-table-column label="操作" width="160" fixed="right">
                        <template #default="{ row }">
                            <el-button size="small" type="primary" v-perms="['domain:siteLinkManage:edit']"
                                @click="handleEdit(row)">编辑</el-button>
                            <el-button size="small" type="danger" v-perms="['domain:siteLinkManage:del']"
                                @click="handleDelete(row)">删除</el-button>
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

<script lang="ts" setup name="siteLinkManage">
import { siteLinkApi, requestSiteLinkInfo } from "@/api/siteLink";
import * as gameManage from "@/api/gameManage";
import { usePaging } from "@/hooks/usePaging";
import feedback from "@/utils/feedback";
import useUserStore from "@/stores/modules/user";
import EditPopup from "./edit.vue";

const editRef = shallowRef<InstanceType<typeof EditPopup>>();
const showEdit = ref(false);
const fcMerchantList = computed(() => (useUserStore() as any).merchantLists);

const formData = reactive({
    app_key: "",
    merchant_code: "",
});

const { pager, getLists } = usePaging({
    fetchFun: (data) => requestSiteLinkInfo(siteLinkApi.fcSiteLinkFindPage, data),
    params: formData,
});

const handleEdit = async (row: any) => {
    showEdit.value = true;
    await nextTick();
    editRef.value?.open("edit", (fcMerchantList.value as any[]) || []);
    editRef.value?.setFormData(toRaw(row));
};

const handleAdd = async () => {
    showEdit.value = true;
    await nextTick();
    editRef.value?.open("add", (fcMerchantList.value as any[]) || []);
};

const handleDelete = async (row: any) => {
    await feedback.confirm("确定要删除该站点链接？");
    await requestSiteLinkInfo(siteLinkApi.fcSiteLinkDelete, { id: row.id });
    feedback.msgSuccess("删除成功");
    getLists();
};

const handleSearch = () => { getLists(); };
const handleReset = () => { formData.app_key = ""; formData.merchant_code = ""; getLists(); };

onMounted(() => { getLists(); });
</script>
