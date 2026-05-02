<template>
    <div class="main">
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
                <el-table :data="pager.lists" ref="tableRef" size="large" @selection-change="">
                    <el-table-column type="selection" width="55" />
                    <el-table-column label="持卡人" prop="account_holder" />
                    <el-table-column label="开户行" prop="account_bank_type"  />
                    <el-table-column label="开户网点" prop="bank_address"  />
                    <el-table-column label="银行卡号" prop="account_number"  />
                    <el-table-column label="操作" align="center" fixed="right">
                        <template #default="{ row }">
                            <el-button type="danger" size="small" v-perms="['finance:withdrawalMessage:del']" @click="handleDelete(row.id)">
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
import { useRouter } from "vue-router";
import feedback from "@/utils/feedback";
import { usePaging } from "@/hooks/usePaging";
import { financeApi, requestGameManageInfo } from "@/api/finance";
const router = useRouter();
const showEdit = ref(false);
const selectIndex = ref(0);

const formData = reactive<requsetDataType[financeApi.fcUserWithdrawBankBindFindPage]>({
    user_id: ""//	用户id
});


const { pager, getLists } = usePaging({
    fetchFun: (data) => requestGameManageInfo(financeApi.fcUserWithdrawBankBindFindPage, data),
    params: formData,
});


const handleDelete = async (id: number) => {
    await feedback.confirm("确定要删除？");
    await requestGameManageInfo(financeApi.fcUserWithdrawBankBindDelete, { id: String(id) });
    feedback.msgSuccess("删除成功");
    getLists();
};


// 必须显式暴露方法
const search = (userId: string) => {
    formData.user_id = userId;
    getLists();
}

const tableRef = ref()
const selectExportArr = ref<any>([])

const handleRestParams = async () => {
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

onMounted(async () => {
    // getLists();
});

defineOptions({
    name: "bank"
});


defineExpose({
    search
})
</script>