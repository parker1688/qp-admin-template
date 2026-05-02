<template>
    <div class="main">
        <el-card class="!border-none" shadow="never">
            <el-form class="mb-[-16px]" :model="formData" :inline="true">
                <el-form-item label="名称" class="w-[280px]">
                    <el-input v-model='formData.name' placeholder="名称" clearable />
                </el-form-item>
                <el-form-item  prop="merchant_code" label="商户" class="w-[280px]">
                    <el-select v-model="formData.merchant_code" placeholder="商户选择">
                        <el-option v-for="item in fcMerchantList" :key="item.merchant_code" :label="item.merchant_name"
                            :value="item.merchant_code" />
                    </el-select>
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
                    <el-button type="primary" @click="() => handleAdd()" v-perms="['domain:customerServiceDomains:add']">
                        <template #icon>
                            <icon name="el-icon-Plus" />
                        </template>
                        添加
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
            </el-space>
            <div class="mt-4">
                <el-table ref="tableRef" :data="pager.lists"  @selection-change="">
                    <el-table-column type="selection" width="55" />
                    <el-table-column label="名称" width="" prop="name" />
					<el-table-column label="网址" prop="link" width="">
					    <template #default="{row}">
					          <div class="no-wrap-cell">{{row.link}}</div>
					        </template>
					</el-table-column>
                    <!-- <el-table-column label="网址" width="" prop="link" /> -->
                    <el-table-column label="商户" width="" prop="merchant_name"/>
                    <el-table-column label="开关" width="" prop="status">
                        <template #default="{ row }">
                            <el-switch class="ml-2" inline-prompt v-perms="['domain:customerServiceDomains:check']"
                                style="--el-switch-on-color: #13ce66; --el-switch-off-color: #ff4949" active-text="启用"
                                inactive-text="禁用" :active-value="1" :inactive-value="2" v-model="row.status"
                                @change="handleSwitchChange(row)" />
                        </template>
                    </el-table-column>
                    <el-table-column label="操作" width="180" fixed="right">
                        <template #default="scope">
                            <el-button size="small" type="primary" v-perms="['domain:customerServiceDomains:edit']" @click="handleEdit(scope.$index, scope.row)">
                                编辑
                            </el-button>
                            <el-button size="small" type="danger" v-perms="['domain:customerServiceDomains:del']"  @click="handleDelete(scope.$index, scope.row)">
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
import * as gameManage from "@/api/gameManage";
import { usePaging } from "@/hooks/usePaging";
import feedback from "@/utils/feedback";
import { useRouter } from "vue-router";
import EditPopup from "./edit.vue";
import { domainApi, requestGameManageInfo } from "@/api/domain";
import { USER_KEY } from "@/enums/cacheEnums";
import cache from "@/utils/cache";
import useUserStore from "@/stores/modules/user";
const router = useRouter();
const editRef = shallowRef<InstanceType<typeof EditPopup>>();
const fcMerchantList = computed(() => (useUserStore() as any).merchantLists)

const showEdit = ref(false);
const isInitialized = ref(false);


const formData = reactive<requsetDataType[domainApi.fcCustomerLinkFindPage]>({
    name: "",//	客服
    merchant_code: "",//	商户code
});

const { pager, getLists } = usePaging({
    fetchFun: (data) => requestGameManageInfo(domainApi.fcCustomerLinkFindPage, data),
    params: formData,
});

const handleEdit = async (index: number, row: any) => {
    showEdit.value = true;
    await nextTick();
    editRef.value?.open("edit", fcMerchantList.value);
    const rawData = toRaw(row);
    editRef.value?.setFormData(rawData);
}

const handleAdd = async (index?: number, row?: any) => {
    showEdit.value = true;
    await nextTick();
    editRef.value?.open("add", fcMerchantList.value);
}

const handleDelete = async (index: number, row: any) => {
    await feedback.confirm("确定要删除？");
    await requestGameManageInfo(domainApi.fcCustomerLinkDelete, { id: row.id });
    feedback.msgSuccess("删除成功");
    getLists();
}


const handleSeach = async () => {
    getLists();
}

const handleRestParams = async () => {
    formData.name = "";//	客服
    formData.merchant_code = "";//	商户code
    getLists();
}

const handleSwitchChange = async (row: any) => {
    if (!isInitialized.value) return;
    try {
        await requestGameManageInfo(
            domainApi.fcCustomerLinkUpdate,
            toRaw(row)
        )
        feedback.msgSuccess("状态更新成功")
        getLists()
    } catch (e) {
        // 失败时回滚状态
        row.status = row.status == 1 ? 1 : 2;
        feedback.msgError("状态更新失败")
    }
}



onMounted(async () => {
    getLists().then(() => {
        isInitialized.value = true;
    });

});

</script>