<template>
    <div class="admin">
        <el-card class="!border-none" shadow="never">
            <el-form ref="formRef" class="mb-[-16px]" :model="formData" :inline="true">
                <!-- <el-form-item label="商户名" prop="merchant_code" class="w-[280px]">
                    <el-select v-model="formData.merchant_code" placeholder="商户选择">
                        <el-option v-for="item in fcMerchantLists" :key="item.id" :label="item.merchant_name"
                            :value="item.merchant_code" />
                    </el-select>
                </el-form-item> -->
                <el-form-item prop="flag" class="w-[280px]" label="交易类型名称">
                    <el-input v-model='formData.bonus_type' placeholder='交易类型名称' clearable />
                </el-form-item>
                <el-form-item>
                    <div class="button-group-spacing">
                        <el-button type="primary" @click="handleSeach">查询</el-button>
                        <el-button type="primary" @click="handleRestParams">重置</el-button>
                    </div>
                </el-form-item>
            </el-form>
        </el-card>
        <el-card v-loading="" class="mt-4 !border-none" shadow="never">
            <div class="mt-4">
                <el-table ref="tableRef" :data="pager.lists" :default-sort="{ prop: 'id', order: 'descending' }"
                     @selection-change="handleSelectionChange">
                    <el-table-column label="序号" width="" prop="id" sortable :sort-method="sortStatus" />
                    <!-- <el-table-column label="商户名" width="180" prop="merchant_code" :formatter="formatShopNameType" /> -->
                    <el-table-column label="交易类型名称" width="" prop="title" />
                    <el-table-column label="交易类型ID" width="" prop="bonus_type" />
                    <el-table-column label="福利倍数" width="" prop="flow_multiple" />
                    <el-table-column label="操作" width="" align="center">
                        <template #default="{ row }">
                            <el-button type="primary" v-perms="['activity:benefit:edit']" size="small"
                                @click="handleEdit(row)">
                                编辑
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
import { toRaw } from 'vue';
import { requestGameManageInfo, activityApi } from "@/api/activity";
const showEdit = ref(false);
const editRef = shallowRef<InstanceType<typeof EditPopup>>();

const formData = reactive({
    bonus_type: "",//	交易类型标志, cj1 - 6: 彩金活动1 - 6，cz1 - 6: 充值活动1 - 6
    merchant_code: "",//	商户code
});

const { pager, getLists } = usePaging({
    fetchFun: (data) => requestGameManageInfo(activityApi.fcWelfareManageFindPage, data),
    params: formData
});

const handleEdit = async (row: any) => {
    showEdit.value = true;
    await nextTick();
    editRef.value?.open("edit", toRaw(pager.lists));
    const data = toRaw(row);
    editRef.value?.setFormData(data);
}

const handleSeach = async () => {
    getLists();
}

const sortStatus = (a: any, b: any) => {
    return +b.id - +a.id;
}
const handleRestParams = async () => {
    formData.bonus_type = "";
    formData.merchant_code = "";
    getLists();
}

const handleSelectionChange = (_data: any) => {
    // 预留勾选回调，当前页面暂未使用批量操作。
}

onMounted(() => {
    getLists();
});
</script>
