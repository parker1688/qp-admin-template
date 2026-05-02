<template>
    <div class="main">
        <el-card class="!border-none" shadow="never">
            <el-form class="mb-[-16px]" :model="formData" :inline="true">
                <el-form-item prop="merchant_name" class="w-[280px]" label="商户选择">
                    <el-select placeholder="商户选择" v-model="formData.merchant_code">
                        <el-option v-for="item in fcMerchantLists" :key="item.id" :label="item.merchant_name"
                            :value="item.merchant_code" />
                    </el-select>
                </el-form-item>
                <el-form-item prop="channel_code" class="w-[280px]" label="支付渠道">
                    <el-select v-model="formData.channel_code" placeholder="请输入支付渠道名称">
                        <el-option v-for="option in payChannelSumLists" :key="option.channel_code"
                            :label="option.channel_name" :value="option.channel_code" />
                    </el-select>
                </el-form-item>
                <el-form-item class="w-[280px]" label="ID">
                    <el-input v-model="formData.pay_id" placeholder="请输入产品ID" clearable />
                </el-form-item>
                <el-form-item label="状态" prop="status" class="w-[280px]">
                    <el-select v-model.number="formData.status">
                        <el-option label="正常" :value="1" />
                        <el-option label="禁用" :value="2" />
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
                    <el-button type="primary" @click="() => handleAdd(0, 0)" v-perms="['payment:merchantManagement:add']">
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
            </el-space>
            <div class="mt-4">
                <el-table ref="tableRef" :data="pager.lists" >
                    <el-table-column label="商户名" prop="merchant_name"  width="120"
                        align="center" />
                    <el-table-column label="商户code" prop="merchant_code" width="120" align="center" />
                    <el-table-column label="支付渠道名称" prop="channel_name" width="180" />
                    <el-table-column label="支付渠道code" prop="channel_code" width="180" />
                    <el-table-column label="支付通道名称" prop="payment_name" width="180" />
                    <el-table-column label="支付通道code" prop="payment_code" width="180" />
                    <el-table-column label="支付通道别名" prop="pay_alias_name" width="180" />
                    <el-table-column label="产品ID" prop="pay_id" width="180" />
                    <el-table-column label="最小VIP等级" prop="min_level" width="100" />
                    <el-table-column label="最大VIP等级" prop="max_level" width="100" />
                    <el-table-column label="最小金额" prop="min_amount" width="100" />
                    <el-table-column label="最大金额" prop="max_amount" width="100" />
                    <el-table-column label="固定金额" prop="amount_range" width="200" >
						 <template #default="{ row }">
							 <div class="no-wrap-cell">{{row.amount_range}}</div>
						 </template>
					</el-table-column>
                    <el-table-column label="优惠比例" prop="bonus_rate" width="100" />
                    <el-table-column label="排序号" prop="sort" sortable :sort-method="sortStatus" width="100" />
                    <el-table-column label="每日最大充值金额" width="180" />
                    <el-table-column label="备注" prop="remark" width="180" />
                    <el-table-column label="状态" prop="status" width="100">
                        <template #default="{ row }">
                            <el-switch class="ml-2" inline-prompt v-perms="['payment:merchantManagement:check']"
                                style="--el-switch-on-color: #13ce66; --el-switch-off-color: #ff4949" active-text="启用"
                                inactive-text="禁用" :active-value="1" :inactive-value="2" v-model="row.status"
                                @change="handleSwitchChange(row)" />
                        </template>
                    </el-table-column>
                    <el-table-column label="操作" width="180" fixed="right" align="center">
                        <template #default="scope">
                            <el-button size="small" v-perms="['payment:merchantManagement:edit']" type="primary"
                                @click="handleEdit(scope.$index, scope.row)">
                                编辑
                            </el-button>
                            <el-button size="small" v-perms="['payment:merchantManagement:del']" type="danger"
                                @click="handleDelete(scope.$index, scope.row)">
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
import { paymentManageApi, requestGameManageInfo } from "@/api/payment";
import { usePaging } from "@/hooks/usePaging";
import feedback from "@/utils/feedback";
import { useRouter } from "vue-router";
import EditPopup from "./edit.vue";
import { USER_KEY } from "@/enums/cacheEnums";
import cache from "@/utils/cache";
import useUserStore from "@/stores/modules/user";
const router = useRouter();
const editRef = shallowRef<InstanceType<typeof EditPopup>>();
const showEdit = ref(false);
const isInitialized = ref(false);
const selectIndex = ref(0);
const merchant_name = ref("");
const payChannelSumLists = ref<responseDataType[paymentManageApi.fcPayChannelSumFindPage][]>([]);
const paymentSumLists = ref<responseDataType[paymentManageApi.fcPaymentSumFindPage][]>([]);
const fcMerchantLists = computed(() => (useUserStore() as any).merchantLists)

const formData = reactive<requsetDataType[paymentManageApi.fcPaymentFindPage]>({
    channel_code: "",//	支付渠道code
    payment_code: "",//	支付通道code
    merchant_code: "",//	商户code
    status: undefined,//	状态 1:正常 2:禁止
    pay_id: ""
});

const { pager, getLists } = usePaging({
    fetchFun: (data) => requestGameManageInfo(paymentManageApi.fcPaymentFindPage, data),
    params: formData,
});

const sortStatus = (a: any, b: any) => {
    return b.sort - a.sort;
}

const formatGameType = (cellValue: any) => {
    const merchant = fcMerchantLists.value.find((item:any) => item.merchant_code == cellValue.merchant_code);
    return merchant ? merchant.merchant_name : '';
}

const handleAdd = async (index: number, row: number) => {
    showEdit.value = true;
    await nextTick();
    editRef.value?.open("add", toRaw(payChannelSumLists.value), toRaw(paymentSumLists.value), toRaw(fcMerchantLists.value));
}

const handleEdit = async (index: number, row: any) => {
    showEdit.value = true;
    await nextTick();
    editRef.value?.open("edit", toRaw(payChannelSumLists.value), toRaw(paymentSumLists.value), toRaw(fcMerchantLists.value));
    const rawData = toRaw(row);
    editRef.value?.setFormData(rawData);
}

const handleDelete = async (index: number, row: any) => {
    await feedback.confirm("确定要删除？");
    await requestGameManageInfo(paymentManageApi.fcPaymentDelete, { id: row.id });
    feedback.msgSuccess("删除成功");
    getLists();
}


const handleSeach = async () => {
    getLists();
}

const handleRestParams = async () => {
    formData.channel_code = '';
    formData.payment_code = "";
    formData.merchant_code = "";
    formData.status = 0;
    getLists();
}

const handleSwitchChange = async (row: any) => {
    if (!isInitialized.value) return;
    try {
        await requestGameManageInfo(
            paymentManageApi.fcPaymentUpdate,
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
    try {
        await requestGameManageInfo(
            paymentManageApi.fcPayChannelSumFindPage,
            { current: 1, pageSize: 100 }
        ).then((res) => {
            payChannelSumLists.value = res.data;
        })

        await requestGameManageInfo(
            paymentManageApi.fcPaymentSumFindPage,
            { current: 1, pageSize: 100 }
        ).then((res) => {
            paymentSumLists.value = res.data;
        });
    } catch (error) {
        console.error('获取数据失败:', error);
    }

});

</script>