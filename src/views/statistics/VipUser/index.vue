<template>
    <div class="admin">
        <el-card class="!border-none" shadow="never">
            <el-form class="mb-[-16px]" :model="formData" :inline="true" label-width="auto">
                <el-form-item prop='merchant_code' label="商户" class="w-[280px]">
                    <!-- <el-select v-model="formData.merchant_code" placeholder="商户选择" @change="handleMerchantChange">
                        <el-option v-for="item in fcMerchantVenueLists" :key="item.id" :label="item.merchant_name"
                            :value="item.merchant_code" />
                    </el-select> -->
                    <PulldownCheckbox :options="fcMerchantVenueLists" v-model="selcetArr"
                        :keysValueLabel="['merchant_code', 'merchant_code', 'merchant_name']" placeholder="商户选择" />
                </el-form-item>
                <el-form-item>
                    <el-button type="primary" @click="handleSeach">搜索</el-button>
                </el-form-item>
                <!-- <el-form-item>
                    <el-button @click="resetParams">重置</el-button>
                </el-form-item> -->
            </el-form>
        </el-card>
        <el-space class="mt-[20px] ml-[20px]" wrap>
            <el-text class="mx-1">暂无地方第三方游戏记录</el-text>
            <el-button type="primary" @click="getLists">
                <template #icon>
                    <el-icon>
                        <RefreshRight />
                    </el-icon>
                </template>
                刷新
            </el-button>
            <!-- <el-button type="primary" @click="deriveExport" v-perms="['statistics:orderQuery:down']">
                <template #icon>
                    <icon name="el-icon-Plus" />
                </template>
                生成EXCEL
            </el-button> -->
        </el-space>
        <div class="mt-4">
            <el-card class="!border-none" shadow="never">
                <el-table :ref="tableRef" :data="pager.lists" height="auto" @selection-change="handleSelectionChange">
                    <!-- <el-table-column type="selection" width="55" /> -->
                    <el-table-column label="商户名称" prop="merchant_name" width="180" />
                    <el-table-column label="用户数量" prop="user_count" width="120" />
                    <el-table-column label="VIP数量" prop="vip_count" width="120" />
                    <el-table-column v-for="(item, index) in vipLevels" :label="`VIP${index}`" width="180">
                        <template #default="{ row }">
                            <div>{{ row.list[index] }}</div>
                        </template>
                    </el-table-column>
                    <!-- <el-table-column fixed="right" label="操作" width="180px" align="center">
                        <template #default="{ row }">
                            <el-button type="primary" v-perms="['statistics:orderQuery:look']" size="small" @click="handleOpenVideo({
                                id: row.id,//	主键id
                                venue_code: row.venue_code,//	场馆名称
                                table_id: row.table_id,//	牌桌号
                            })">查看</el-button>
                        </template>
                    </el-table-column> -->
                </el-table>
                <div class="flex mt-4 justify-end">
                    <pagination v-model="pager" @change="getLists" />
                </div>
            </el-card>
        </div>
    </div>
</template>

<script lang="ts" setup name="admin">
import * as gameManage from "@/api/gameManage";
import { requestGameManageInfo, statisticsApi } from "@/api/statistics";
import { list } from "@/api/user";
import { USER_KEY } from "@/enums/cacheEnums";
import { addExcel } from "@/hooks/excel";
import { usePaging } from "@/hooks/usePaging";
import useUserStore from "@/stores/modules/user";
import PulldownCheckbox from '@/components/pulldown-checkbox/index.vue'
import { formMetaProps, type CheckboxValueType, type FormInstance } from 'element-plus'

const fcMerchantVenueLists = computed(() => (useUserStore() as any).merchantLists)
const fcVenueLists = ref<responseDataType[gameManage.gameManageApi.fcVenueFindPage][]>([]); // 新增变量
const formData = reactive<requsetDataType[statisticsApi.fcVipReportList]>({
    merchant_code: "",
    merchant_name: "",
});


const vipLevels = ref([0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30])
const selcetArr = ref<CheckboxValueType[]>([])


const { pager, getLists } = usePaging({
    fetchFun: (data) => requestGameManageInfo(statisticsApi.fcVipReportList, data),
    params: formData,
});

const resetParams = () => {
    formData.merchant_code = "";
    formData.merchant_name = "";
    getLists();
}
const handleSeach = async () => {
    formData.merchant_code = selcetArr.value.join(",");
    const selectedMerchantNames = fcMerchantVenueLists.value
        .filter(item => selcetArr.value.includes(item.merchant_code))
        .map(item => item.merchant_name);
    formData.merchant_name = selectedMerchantNames.join(",");
    getLists();
}

const getFcVenueLists = async () => { // 新增函数
    await gameManage.requestGameManageInfo(gameManage.gameManageApi.fcVenueFindPage, { current: 1, pageSize: 100 }).then((res) => {
        fcVenueLists.value = res.data;
    });
}



const tableRef = ref()
const selectExportArr = ref<any>([])
//选择功能
const handleSelectionChange = (data: responseDataType[statisticsApi.fcBetRecordFindPage][]) => {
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
    addExcel(selectExportArr.value, '注单查询', titleArr, 'sheetName')
    tableRef.value.clearSelection()//清除缓存
}

const nameWithKey: Record<string, string> = {
    id: "主键id",
    user_id: "用户id",
    user_name: "用户名",
    account: "账号",
    player_name: "游戏用户名",
    order_sn: "游戏订单号",
    game_code: "游戏code码",
    bet_amount: "投注金额",
    valid_betamount: "有效投注金额",
    net_amount: "输赢金额",
    bet_time: "下注时间",
    settlement_time: "结算时间",
    third_bettime: "三方下注时间",
    third_settlementtime: "三方结算时间",
    game_type: "游戏类型",
    game_name: "游戏名称",
    venue_code: "场馆名称",
    table_id: "牌桌号",
    odds_type: "赔率类型",
    version: "版本",
    create_time: "创建时间",
    create_by: "创建人",
}

onMounted(() => {
    // getLists();
    getFcVenueLists();
});
</script>

<style scoped>
.fixed-card {
    position: sticky;
    top: 20px;
    margin-top: 10px;
    width: 280px;
    z-index: 1000;
    box-shadow: 0 2px 12px 0 rgba(0, 0, 0, 0.1);
    max-height: calc(100vh - 100px);
    overflow-y: auto;
    float: right;
}

.stats-container {
    padding: 12px;
}

.stat-item {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin: 8px 0;
    font-size: 14px;
}

.label {
    color: #606266;
    margin-right: 15px;
}

.value {
    color: #409eff;
    font-weight: 600;
    width: 80px;
    text-align: right;
}
</style>