<template>
    <div class="admin">
        <el-card class="!border-none" shadow="never">
            <el-form ref="formRef" class="mb-[-16px]" :model="formData" :inline="true">
                <el-form-item label="商户名称" class="w-[280px]" prop="merchant_code">
                    <el-select v-model="formData.merchant_code" placeholder="商户选择">
                        <el-option v-for="item in fcMerchantLists" :key="item.merchant_code" :label="item.merchant_name"
                            :value="item.merchant_code" />
                    </el-select>
                </el-form-item>
                <el-form-item label="网址" class="w-[280px]" prop="link">
                    <el-input v-model='formData.link' placeholder="请输入网址" clearable />
                </el-form-item>
                <el-form-item label="别名" prop="alias" class="w-[280px]">
                    <el-input v-model='formData.alias' placeholder="请输入别名" clearable />
                </el-form-item>
                <el-form-item>
                    <div class="button-group-spacing">
                        <el-button type="primary" @click="handleSeach">查询</el-button>
                        <el-button type="primary" @click="handleRestParams">重置</el-button>
                        <el-button type="primary" @click="() => handleAdd(0, {})"
                            v-perms="['domain:CSPortalDomains:add']">添加</el-button>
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
                <el-table ref="tableRef" :data="pager.lists"  @selection-change="">
                    <el-table-column label="商户名" width="" prop="merchant_code" :formatter="formatShopNameType" />
                    <el-table-column label="网址" width="" prop="link" />
                    <el-table-column label="别名" width="" prop="alias" />
                    <el-table-column label="操作" width="" fixed="right">
                        <template #default="{ row }">
                            <el-button type="primary" size="small" v-perms="['domain:CSPortalDomains:edit']"
                                @click="handleEdit(row)">
                                编辑
                            </el-button>
                            <el-button type="danger" size="small" v-perms="['domain:CSPortalDomains:del']"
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
import EditPopup from "./edit.vue";
import { usePaging } from "@/hooks/usePaging";
import feedback from "@/utils/feedback";
import { toRaw } from 'vue';
import * as gameManage from "@/api/gameManage";
import { domainApi, requestGameManageInfo } from "@/api/domain";
import { formatter } from "element-plus";
import { USER_KEY } from "@/enums/cacheEnums";
import cache from "@/utils/cache";
import useUserStore from "@/stores/modules/user";
const dateRange = ref<[Date | null, Date | null]>([null, null]);
const showEdit = ref(false);
const editRef = shallowRef<InstanceType<typeof EditPopup>>();
const fcMerchantLists = computed(() => (useUserStore() as any).merchantLists)
const isInitialized = ref(false);

const formData = reactive<requsetDataType[domainApi.fcMerchantLinkFindPage]>({
    alias: "",//	别名
    merchant_code: "",//	商户code
    link: "",//	网址
});

const { pager, getLists } = usePaging({
    fetchFun: (data) => requestGameManageInfo(domainApi.fcMerchantLinkFindPage, data),
    params: formData
});


const formatShopNameType = (cellValue: any) => {
    const merchant = fcMerchantLists.value.find((item: any) => item.merchant_code == cellValue.merchant_code);
    return merchant ? merchant.merchant_name : '';
}

const handleAdd = async (_index: number, _row: any) => {
    showEdit.value = true;
    await nextTick();
    editRef.value?.open("add", fcMerchantLists.value);
}

const handleEdit = async (row: any) => {
    showEdit.value = true;
    await nextTick();
    editRef.value?.open("edit", fcMerchantLists.value);
    const data = toRaw(row);
    editRef.value?.setFormData(data);
}

const handleSeach = async () => {
    getLists();
}

const handleRestParams = async () => {
    formData.alias = "";
    formData.merchant_code = "";
    formData.link = "";
    getLists();
}

const handleDelete = async (id: number) => {
    await feedback.confirm("确定要删除？");
    await requestGameManageInfo(domainApi.fcMerchantLinkDelete, { id: String(id) });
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
