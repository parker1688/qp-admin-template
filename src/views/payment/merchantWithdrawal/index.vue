<template>
    <div class="main">
        <el-card class="!border-none" shadow="never">
            <el-form class="mb-[-16px]" :model="formData" :inline="true">
                <el-form-item label="商户名称" class="w-[280px]">
                    <el-select  v-model="formData.merchant_code" placeholder="商户名称">
                        <el-option v-for="option in arrayData" :key="option.merchant_code" :label="option.merchant_name"
                            :value="option.merchant_code" />
                    </el-select>
                </el-form-item>
                <el-form-item  label="支付类型" class="w-[280px]">
                    <el-select  v-model="formData.channel_type">
                        <el-option label="全部" :value="0" />
                        <el-option label="微信" :value="1" />
                        <el-option label="银行卡" :value="2" />
                        <el-option label="支付宝" :value="3" />
                        <el-option label="钱包" :value="4" />
                        <el-option label="数字人民币" :value="5" />
                        <el-option label="数字货币" :value="6" />
                    </el-select>
                </el-form-item>
                <el-form-item  label="渠道名称" class="w-[280px]">
                    <el-select  v-model="formData.channel_code" placeholder="渠道名称">
                        <el-option v-for="option in channelList" :key="option.channel_code" :label="option.channel_name"
                            :value="option.channel_code" />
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
                    <el-button type="primary" @click="() => handleAdd(0, 0)"  v-perms="['payment:merchantWithdrawal:add']">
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
                <el-button type="primary" @click="deriveExport" v-perms="['payment:merchantWithdrawal:down']">
                    <template #icon>
                        <icon name="el-icon-Plus" />
                    </template>
                    生成EXCEL
                </el-button>
            </el-space>
            <div class="mt-4">
                <el-table ref="tableRef" :data="pager.lists"  @selection-change="handleSelectionChange">
                    <el-table-column type="selection" width="55" />
                    <el-table-column label="商户名" prop="merchant_name"  width="180" />
                    <el-table-column label="支付类型" prop="channel_type" width="180" :formatter="formatChannelType" />
                    <el-table-column label="支付渠道名称" prop="channel_name" width="180" />
                    <el-table-column label="支付渠道code" prop="channel_code" width="180" />
                    <el-table-column label="排序号" prop="sort" sortable :sort-method="sortStatus" width="180" />
                    <el-table-column label="最小VIP等级" prop="min_level" width="180" />
                    <el-table-column label="最大VIP等级" prop="max_level" width="180" />
                    <el-table-column label="最小金额" prop="min_amount" width="180" />
                    <el-table-column label="最大金额" prop="max_amount" width="180" />
                    <el-table-column label="推荐" prop="hot" width="180">
                        <template #default="{ row }">
                            <el-switch class="ml-2" inline-prompt v-perms="['payment:merchantWithdrawal:check']"
                                style="--el-switch-on-color: #13ce66; --el-switch-off-color: #ff4949" active-text="启用"
                                inactive-text="禁用" :active-value="1" :inactive-value="0" v-model="row.hot"
                                @change="handleSwitchChange(row, 0)" />
                        </template>
                    </el-table-column>
                    <el-table-column label="状态" prop="status" width="180">
                        <template #default="{ row }">
                            <el-switch class="ml-2" inline-prompt v-perms="['payment:merchantWithdrawal:check']"
                                style="--el-switch-on-color: #13ce66; --el-switch-off-color: #ff4949" active-text="启用"
                                inactive-text="禁用" :active-value="1" :inactive-value="2" v-model="row.status"
                                @change="handleSwitchChange(row, 1)" />
                        </template>
                    </el-table-column>
                    <el-table-column label="操作" width="200" fixed="right" align="center">
                        <template #default="scope">
                            <el-button size="small" v-perms="['payment:merchantWithdrawal:edit']" type="primary" @click="handleEdit(scope.$index, scope.row)">
                                编辑
                            </el-button>
                            <el-button size="small" v-perms="['payment:merchantWithdrawal:del']" type="danger" @click="handleDelete(scope.$index, scope.row)">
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
import { addExcel } from "@/hooks/excel";
import { usePaging } from "@/hooks/usePaging";
import feedback from "@/utils/feedback";
import { useRouter } from "vue-router";
import EditPopup from "./edit.vue";
import cache from "@/utils/cache";
import { USER_KEY } from "@/enums/cacheEnums";
import useUserStore from "@/stores/modules/user";
const router = useRouter();
const editRef = shallowRef<InstanceType<typeof EditPopup>>();
const arrayData = computed(() => (useUserStore() as any).merchantLists)
const channelList = ref<responseDataType[paymentManageApi.fcPayChannelSumFindPage][]>([]);
const showEdit = ref(false);
const isInitialized = ref(false);

const formData = reactive<requsetDataType[paymentManageApi.fcPayChannelFindPage]>({
    channel_code: "",//	支付渠道code
    channel_type: undefined,//	支付渠道类型 1:微信 2:银行卡 3:支付宝 4:钱包 5:数字人民币 6: 数字货币
    merchant_code: "",//	包网商户code
});

const { pager, getLists } = usePaging({
    fetchFun: (data) => requestGameManageInfo(paymentManageApi.fcPayChannelFindPage, data),
    params: formData,
});

const sortStatus = (a: any, b: any) => {
    return b.sort - a.sort;
}

const handleEdit = async (index: number, row: any) => {
    showEdit.value = true;
    await nextTick();
    editRef.value?.open("edit", arrayData.value, channelList.value);
    const rawData = toRaw(row);
    const strategy = JSON.parse(rawData?.strategy)
    editRef.value?.setFormData({...rawData,strategy});
}

const handleAdd = async (index: number, row: number) => {
    showEdit.value = true;
    await nextTick();
    editRef.value?.open("add", arrayData.value, channelList.value);
}

const handleDelete = async (index: number, row: any) => {
    await feedback.confirm("确定要删除？");
    await requestGameManageInfo(paymentManageApi.fcPayChannelDelete, { id: row.id });
    feedback.msgSuccess("删除成功");
    getLists();
}

const formatChannelType = (_row: any, _column: any, cellValue: number) => {
    switch (cellValue) {
        case 1:
            return '微信';
        case 2:
            return '银行卡';
        case 3:
            return '支付宝';
        case 4:
            return '钱包';
        case 5:
            return '数字人民币';
        case 6:
            return '数字货币';
        default:
            return '未知支付类型';
    }
}

const formatShopNameType = (cellValue: any) => {
    const merchant = arrayData.value.find((item:any) => item.merchant_code == cellValue.merchant_code);
    return merchant ? merchant.merchant_name : '';
}

const tableRef = ref()
const selectExportArr = ref<any>([])
//选择功能
const handleSelectionChange = (data: responseDataType[paymentManageApi.fcPayChannelFindPage][]) => {
    selectExportArr.value = data;
}

const handleSeach = async () => {
    getLists();
}

const handleRestParams = async () => {
    formData.channel_code = '';
    formData.channel_type = undefined;
    formData.merchant_code = "";
    getLists();
}

const handleSwitchChange = async (row: any, type: number) => {
    if (!isInitialized.value) return;
    try {
        await requestGameManageInfo(
            paymentManageApi.fcPayChannelUpdate,
            toRaw(row)
        )
        feedback.msgSuccess("状态更新成功")
        getLists()
    } catch (e) {
        // 失败时回滚状态
        if (type == 1) {
            row.status = row.status == 1 ? 1 : 2;
        } else {
            row.hot = row.status == 1 ? 0 : 1;
        }
        feedback.msgError("状态更新失败")
    }
}

//批量导出xlsx
const deriveExport = async () => {
    const titleArr: string[] = [];
    if (selectExportArr.value.length <= 0) return;
    for (const key of Object.keys(selectExportArr.value[0])) {
        console.log(key)
        titleArr.push(nameWithKey[key] || "");
    }
    addExcel(selectExportArr.value, '支付渠道', titleArr, 'sheetName')
    tableRef.value.clearSelection()//清除缓存
}

const nameWithKey: Record<string, string> = {
    id: "id",
    channel_name: "支付渠道名称",
    channel_code: "支付渠道code",
    channel_type: "支付渠道类型",// 1:微信 2:银行卡 3:支付宝 4:钱包 5:数字人民币 6: 数字货币
    status: "状态",// 1:正常 2: 禁止
    sort: "排序",
    icon: "图标",
    min_amount: "最小金额",
    max_amount: "最大金额",
    min_level: "最低VIP等级",
    max_level: "最高VIP等级",
    hot: "推荐显示", //1 显示 0 不显示
    input_amount_display: "输入金额是否显示",// 1 显示 0 不显示
    input_name_display: "输入存款姓名是否显示",// 1 显示 0 不显示
    input_virtual_pay_address: "输入虚拟币地址是否显示",// 1 显示 0 不显示
    input_virtual_pay_show: "虚拟本地币选择显示",// 1 显示 0 不显示
    amount_range: "固定金额"
}

onMounted(async () => {
    getLists().then(() => {
        isInitialized.value = true;
    });
    try {
        await requestGameManageInfo(paymentManageApi.fcPayChannelSumFindPage, { current: 1, pageSize: 100 }).then((res) => {
            channelList.value = res.data;
        });
    } catch (error) {
        console.error('获取数据失败:', error);
    }
});

</script>